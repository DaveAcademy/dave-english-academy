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
// Mobile UX: fit-width default scale, larger tap targets, page counter
// prominently shown, open-in-new-tab + download always available.
//
// pdf.js is imported lazily (dynamic import) so the ~1MB library only loads
// the first time a PDF is actually opened, keeping the main bundle lean.
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle, ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Loader2,
  ZoomIn, ZoomOut, X,
} from 'lucide-react';
import { getAttachmentBlob } from '../lib/db';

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
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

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
    (async () => {
      try {
        setLoading(true);
        setLoadError(null);
        const pdfjs = await getPdfjs();
        const blob = await getAttachmentBlob(path);
        setFileUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
        const buffer = await blob.arrayBuffer();
        const loaded = await pdfjs.getDocument({ data: buffer }).promise;
        if (cancelled) {
          loaded.destroy();
          return;
        }
        loadedDoc = loaded;
        setDoc(loaded);
        setNumPages(loaded.numPages);

        // Fit the first page to the container width (respects mobile), then
        // resume at the remembered page.
        const p1 = await loaded.getPage(1);
        const v1 = p1.getViewport({ scale: 1 });
        const width = containerRef.current?.clientWidth || (isMobile ? 360 : 700);
        // On mobile, default to fit-width for readability
        const initialScale = isMobile ? Math.max(0.7, (width - 16) / v1.width) : Math.max(0.5, (width - 16) / v1.width);
        setScale(initialScale);
        const start = Math.min(Math.max(1, Number(initialPage) || 1), loaded.numPages);
        setPageNum(start);
      } catch (e) {
        // Was a bare catch with no logging - a failure here (network blip,
        // or pdf.js/canvas running out of memory on a low-RAM device) was
        // fully silent, indistinguishable from any other cause. Logging the
        // real error is the only change needed to actually debug the next
        // "student can't open the PDF" report instead of guessing.
        console.error('[PdfViewer] failed to load PDF', path, e);
        if (!cancelled) setLoadError(t('pdfLoadError'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
      if (loadedDoc) loadedDoc.destroy();
      setFileUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, [path]); // initialPage is only read at open time, not a dependency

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
                {/* Page counter - prominent */}
                <span className="flex items-center gap-1.5 text-sm font-semibold text-ink hidden sm:inline-flex">
                  <span className="bg-brand-50 px-2 py-0.5 rounded text-brand-700">{pageNum}</span>
                  <span className="text-ink/40">/ {doc.numPages}</span>
                </span>
                
                <button type="button" onClick={() => goTo(pageNum - 1)} disabled={pageNum <= 1}
                  className="flex items-center gap-0.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-ink/60 hover:bg-ink/5 disabled:opacity-40" aria-label={t('pdfPreviousPage')}>
                  <ChevronLeft size={18} />
                  <span className="hidden sm:inline">{t('pdfPreviousPage')}</span>
                </button>
                <span className="flex items-center gap-1 text-sm font-medium text-ink/60 sm:hidden">
                  <span className="bg-brand-50 px-2 py-0.5 rounded text-brand-700">{pageNum}</span>
                  <span className="text-ink/40">/ {doc.numPages}</span>
                </span>
                <button type="button" onClick={() => goTo(pageNum + 1)} disabled={pageNum >= doc.numPages}
                  className="flex items-center gap-0.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-ink/60 hover:bg-ink/5 disabled:opacity-40" aria-label={t('pdfNextPage')}>
                  <span className="hidden sm:inline">{t('pdfNextPage')}</span>
                  <ChevronRight size={18} />
                </button>
                <span className="mx-1 h-6 w-px bg-ink/10" />
                <button type="button" onClick={() => setScale((s) => Math.max(0.5, +(s - 0.25).toFixed(2)))}
                  className="rounded-lg p-2 text-ink/60 hover:bg-ink/5" aria-label={t('pdfZoomOut')}>
                  <ZoomOut size={18} />
                </button>
                <span className="w-14 text-center text-sm font-semibold text-ink/60">{Math.round(scale * 100)}%</span>
                <button type="button" onClick={() => setScale((s) => Math.min(4, +(s + 0.25).toFixed(2)))}
                  className="rounded-lg p-2 text-ink/60 hover:bg-ink/5" aria-label={t('pdfZoomIn')}>
                  <ZoomIn size={18} />
                </button>
                {fileUrl && (
                  <>
                    <span className="mx-1 h-6 w-px bg-ink/10" />
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg p-2 text-ink/60 hover:bg-ink/5 hover:text-ink"
                      aria-label={t('pdfOpenInNewTab')}
                      title={t('pdfOpenInNewTab')}
                    >
                      <ExternalLink size={18} />
                    </a>
                    <a
                      href={fileUrl}
                      download={fileName || 'lesson.pdf'}
                      className="rounded-lg p-2 text-ink/60 hover:bg-ink/5 hover:text-ink"
                      aria-label={t('pdfDownload')}
                      title={t('pdfDownload')}
                    >
                      <Download size={18} />
                    </a>
                  </>
                )}
              </>
            )}
            <button type="button" onClick={close}
              className="ml-1 flex-shrink-0 rounded-lg p-2 text-ink/60 hover:bg-ink/5 hover:text-ink" aria-label={t('pdfClose')}>
              <X size={20} />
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
            <div className="flex h-full items-center justify-center gap-2 p-6 text-center text-sm font-semibold text-inactive">
              <AlertTriangle size={16} /> {loadError}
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
