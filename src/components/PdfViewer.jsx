// PdfViewer.jsx
// In-app PDF viewer for Lesson Hub V2, rendered with pdf.js (not an iframe)
// so the app can see and remember the current page. Downloads the file
// bytes as a Blob (same storage RLS gate as before - can_read_lesson_pdf),
// parses it with pdf.js, and draws each page to a canvas.
//
// Compared to the old <iframe> viewer this adds: a real loading indicator,
// page navigation + jump-to-page, zoom, a page progress bar, and an
// onPageChange callback so the parent can persist last_page per student
// (student_lesson_progress). The parent passes initialPage to resume where
// the student left off.
//
// pdf.js is imported lazily (dynamic import) so the ~1MB library only loads
// the first time a PDF is actually opened, keeping the main bundle lean.
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle, ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Loader2,
  RotateCcw, ZoomIn, ZoomOut, X,
} from 'lucide-react';
import { getAttachmentBlobWithSignal } from '../lib/db';
import { withRetry } from '../lib/retry';

// A stalled Storage download previously left the viewer spinning forever
// (supabase-js's download() can neither be timed out nor cancelled). Each
// attempt is now bounded by this timeout; up to 3 attempts total (initial +
// 2 automatic retries) with a short backoff between them.
const PDF_DOWNLOAD_TIMEOUT_MS = 15000;
const PDF_DOWNLOAD_ATTEMPTS = 3;

// Static import is fine for the worker URL - it's just a string asset path,
// tiny. The library itself comes from the dynamic import in loadDoc().
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

let pdfjsPromise = null;
function getPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then((mod) => {
      mod.GlobalWorkerOptions.workerSrc = workerUrl;
      return mod;
    });
  }
  return pdfjsPromise;
}

export default function PdfViewer({ path, fileName, initialPage = 1, onPageChange, onClose }) {
  const { t } = useTranslation('lessons');
  const [doc, setDoc] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.25);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const renderTaskRef = useRef(null);
  // Object URL of the loaded blob - powers "open in new tab" and "download"
  // in the toolbar. Revoked when the viewer unmounts or the path changes.
  const [fileUrl, setFileUrl] = useState(null);
  // Manual Retry (error state): bumps a nonce to re-run the load effect
  // without remounting the viewer or re-fetching anything else.
  const [loadNonce, setLoadNonce] = useState(0);
  // In-flight download cancellation: the AbortController (and its timeout
  // timer) for the current attempt, so a stalled request is actually cut
  // off instead of hanging, and unmount/retry always cleans up.
  const abortRef = useRef(null);
  const timerRef = useRef(null);

  // --- Load the document once, resume at initialPage ---------------------
  useEffect(() => {
    let cancelled = false;
    // pdf.js requires an explicit destroy() to free a document's worker and
    // internal caches - letting the JS wrapper get garbage-collected does
    // NOT terminate the worker thread. The parent unmounts PdfViewer
    // entirely on close ({viewPdf && <PdfViewer .../>}), so without this
    // every close+reopen leaked another worker: the first open worked fine,
    // the second (now competing with the still-alive first worker for
    // memory) could fail outright on a constrained device. Tracked in a
    // local var (not the `doc` state) so cleanup can destroy it even if the
    // component unmounts while getDocument() is still in flight.
    let loadedDoc = null;

    // One bounded download attempt: AbortController cuts off a stalled
    // request at the timeout; cleanup on unmount/retry aborts immediately.
    const fetchBlobWithTimeout = async () => {
      const controller = new AbortController();
      abortRef.current = controller;
      const timer = setTimeout(() => controller.abort(), PDF_DOWNLOAD_TIMEOUT_MS);
      timerRef.current = timer;
      try {
        return await getAttachmentBlobWithSignal(path, controller.signal);
      } catch (err) {
        if (controller.signal.aborted && !cancelled) {
          const timeoutErr = new Error('PDF download timed out');
          timeoutErr.code = 'pdf_timeout';
          throw timeoutErr;
        }
        throw err;
      } finally {
        clearTimeout(timer);
        if (timerRef.current === timer) timerRef.current = null;
        if (abortRef.current === controller) abortRef.current = null;
      }
    };

    (async () => {
      try {
        setLoading(true);
        setLoadError(null);
        const pdfjs = await getPdfjs();
        const blob = await withRetry(fetchBlobWithTimeout, {
          attempts: PDF_DOWNLOAD_ATTEMPTS,
          baseDelayMs: 1000,
          shouldRetry: (err) => {
            if (cancelled) return false;
            if (typeof err?.status === 'number') return err.status === 429 || err.status >= 500;
            return true; // timeouts and network-level failures
          },
          onRetry: (err, attempt) => {
            console.warn(`[PdfViewer] download attempt ${attempt} failed, retrying:`, err?.message || err);
          },
        });
        setFileUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
        const buffer = await blob.arrayBuffer();
        // pdf.js v6: PDFDocumentProxy no longer has destroy() - the loading
        // task owns cleanup (terminates the worker). Track the TASK so the
        // close/unmount path can actually free it; destroying the proxy
        // threw "o.destroy is not a function" on every close, which React
        // routed to the route error boundary ("Something went wrong").
        const loadingTask = pdfjs.getDocument({ data: buffer });
        const loaded = await loadingTask.promise;
        if (cancelled) {
          loadingTask.destroy();
          return;
        }
        loadedDoc = loadingTask;
        setDoc(loaded);
        setNumPages(loaded.numPages);

        // Fit the first page to the container width (respects mobile), then
        // resume at the remembered page.
        const p1 = await loaded.getPage(1);
        const v1 = p1.getViewport({ scale: 1 });
        const width = containerRef.current?.clientWidth || 700;
        setScale(Math.max(0.5, (width - 16) / v1.width));
        const start = Math.min(Math.max(1, Number(initialPage) || 1), loaded.numPages);
        setPageNum(start);
      } catch (e) {
        // Logged with the real cause (network blip, timeout after all
        // retries, or pdf.js/canvas running out of memory on a low-RAM
        // device) - silent failures here made "student can't open the PDF"
        // reports impossible to debug.
        console.error('[PdfViewer] failed to load PDF', path, e);
        if (!cancelled) setLoadError(t('pdfLoadError'));
      } finally {
        // The loading indicator always terminates - success, failure, or
        // unmount - it can never spin indefinitely.
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }
      // loadedDoc holds the PDFDocumentLoadingTask (pdf.js v6 API). destroy()
      // returns a promise; swallow its rejection so cleanup never escalates
      // to the route error boundary again.
      if (loadedDoc) {
        try {
          const p = loadedDoc.destroy();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch { /* worker already torn down */ }
      }
      setFileUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, [path, loadNonce]); // loadNonce = manual Retry; initialPage only read at open time

  // --- Render the current page ------------------------------------------
  useEffect(() => {
    if (!doc || !canvasRef.current) return;
    let cancelled = false;
    (async () => {
      try {
        const page = await doc.getPage(pageNum);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        // Uncapped devicePixelRatio (2-3x on most phones today) multiplies
        // canvas.width/height quadratically - on a low-RAM Android device
        // this can allocate a bitmap large enough to crash the WebView mid-
        // render, which looked identical to "the PDF won't open" from the
        // outside with nothing logged. Capping at 2x keeps pages sharp on
        // real devices while bounding worst-case memory use.
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const task = page.render({ canvasContext: ctx, viewport });
        renderTaskRef.current = task;
        await task.promise;
      } catch (e) {
        if (e?.name === 'RenderingCancelledException' || cancelled) return;
        // Non-critical - a failed page render shouldn't kill the viewer, but
        // still worth seeing in the console instead of failing silently.
        console.error('[PdfViewer] failed to render page', pageNum, e);
      }
    })();
    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
    };
  }, [doc, pageNum, scale]);

  // --- Tell the parent which page we're on ------------------------------
  const reportPage = useCallback(() => {
    if (doc && onPageChange) onPageChange(pageNum);
  }, [doc, onPageChange, pageNum]);
  useEffect(() => { reportPage(); }, [reportPage]);

  const goTo = (n) => {
    if (!doc) return;
    setPageNum(Math.min(Math.max(1, n), doc.numPages));
  };

  const close = () => { onClose?.(); };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/60 p-2 sm:p-4" onClick={close}>
      <div
        className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 px-3 py-2 sm:px-4">
          <span className="flex min-w-0 items-center gap-2 text-sm font-semibold text-ink">
            <FileText size={16} className="flex-shrink-0 text-brand-500" />
            <span className="truncate">{fileName || t('hubPdfTitle')}</span>
          </span>

          <div className="flex items-center gap-1">
            {doc && (
              <>
                <button type="button" onClick={() => goTo(pageNum - 1)} disabled={pageNum <= 1}
                  className="flex items-center gap-0.5 rounded-lg px-2 py-1 text-xs font-semibold text-ink/60 hover:bg-ink/5 disabled:opacity-40" aria-label={t('pdfPreviousPage')}>
                  <ChevronLeft size={15} />
                </button>
                <span className="flex items-center gap-1 text-xs font-medium text-ink/60">
                  <input
                    type="number"
                    min={1}
                    max={doc.numPages}
                    value={pageNum}
                    onChange={(e) => goTo(Number(e.target.value))}
                    className="w-12 rounded border border-ink/15 px-1 py-0.5 text-center text-xs font-semibold text-ink"
                    aria-label={t('pdfPageNumber')}
                  />
                  <span>/ {doc.numPages}</span>
                </span>
                <button type="button" onClick={() => goTo(pageNum + 1)} disabled={pageNum >= doc.numPages}
                  className="flex items-center gap-0.5 rounded-lg px-2 py-1 text-xs font-semibold text-ink/60 hover:bg-ink/5 disabled:opacity-40" aria-label={t('pdfNextPage')}>
                  <ChevronRight size={15} />
                </button>
                <span className="mx-1 h-5 w-px bg-ink/10" />
                <button type="button" onClick={() => setScale((s) => Math.max(0.5, +(s - 0.25).toFixed(2)))}
                  className="rounded-lg p-1.5 text-ink/60 hover:bg-ink/5" aria-label={t('pdfZoomOut')}>
                  <ZoomOut size={15} />
                </button>
                <span className="w-10 text-center text-xs font-semibold text-ink/60">{Math.round(scale * 100)}%</span>
                <button type="button" onClick={() => setScale((s) => Math.min(4, +(s + 0.25).toFixed(2)))}
                  className="rounded-lg p-1.5 text-ink/60 hover:bg-ink/5" aria-label={t('pdfZoomIn')}>
                  <ZoomIn size={15} />
                </button>
                {fileUrl && (
                  <>
                    <span className="mx-1 h-5 w-px bg-ink/10" />
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-1.5 text-ink/60 hover:bg-ink/5 hover:text-ink"
                      aria-label={t('pdfOpenInNewTab')}
                      title={t('pdfOpenInNewTab')}
                    >
                      <ExternalLink size={15} />
                    </a>
                    <a
                      href={fileUrl}
                      download={fileName || 'lesson.pdf'}
                      className="rounded-lg p-1.5 text-ink/60 hover:bg-ink/5 hover:text-ink"
                      aria-label={t('pdfDownload')}
                      title={t('pdfDownload')}
                    >
                      <Download size={15} />
                    </a>
                  </>
                )}
              </>
            )}
            <button type="button" onClick={close}
              className="ml-1 flex-shrink-0 rounded-lg p-1.5 text-ink/60 hover:bg-ink/5 hover:text-ink" aria-label={t('pdfClose')}>
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Page progress (thin bar under the toolbar) */}
        {doc && (
          <div className="h-0.5 w-full bg-ink/5">
            <div
              className="h-full bg-brand-500 transition-[width] duration-200"
              style={{ width: `${Math.round((pageNum / doc.numPages) * 100)}%` }}
            />
          </div>
        )}

        {/* Body */}
        <div ref={containerRef} className="relative flex-1 overflow-auto bg-ink/10">
          {loadError ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
              <p className="flex items-center gap-2 text-sm font-semibold text-inactive">
                <AlertTriangle size={16} /> {loadError}
              </p>
              <button
                type="button"
                onClick={() => setLoadNonce((n) => n + 1)}
                className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
              >
                <RotateCcw size={13} /> {t('pdfRetry')}
              </button>
            </div>
          ) : !doc ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-sm text-ink/50">
              <Loader2 size={28} className="animate-spin text-brand-500" />
              <span>{t('pdfLoading')}</span>
            </div>
          ) : (
            <div className="flex min-h-full min-w-fit items-start justify-center p-2 sm:p-4">
              <canvas ref={canvasRef} className="rounded shadow-lg" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
