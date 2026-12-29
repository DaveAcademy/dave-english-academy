// MyCertificates.jsx

import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Award, Download, Printer, MessageSquare } from 'lucide-react';
import { useAcademy } from '../../lib/AcademyDataContext';
import { downloadCertificatePdf, printCertificatePdf, pickCertificateTemplate } from '../../utils/pdf';
import { getAttachmentUrl } from '../../lib/db';

export default function MyCertificates() {
  const { t } = useTranslation('portal');
  const { students, certificates, certificateTemplates } = useAcademy();
  const me = students[0];

  // See Certificates.jsx's resolveTemplate() - same per-type resolution
  // (migration 0026), duplicated here rather than shared since each page
  // already had its own near-identical copy before that redesign too.
  const resolveTemplate = async (title) => {
    const row = pickCertificateTemplate(certificateTemplates, title);
    return {
      templateImageUrl: row?.file_url ? await getAttachmentUrl(row.file_url) : null,
      showTitleOverlay: row?.show_title_overlay ?? true,
    };
  };

  const handleDownload = async (c) => {
    const { templateImageUrl, showTitleOverlay } = await resolveTemplate(c.title);
    await downloadCertificatePdf({
      studentName: me?.real_name || 'Student',
      title: c.title,
      issuedDate: c.issued_date,
      templateImageUrl,
      showTitleOverlay,
    });
  };

  const handlePrint = async (c) => {
    const { templateImageUrl, showTitleOverlay } = await resolveTemplate(c.title);
    await printCertificatePdf({
      studentName: me?.real_name || 'Student',
      title: c.title,
      issuedDate: c.issued_date,
      templateImageUrl,
      showTitleOverlay,
    });
  };

  return (
    <div>
      <header className="mb-6">
        <h1 className="font-display text-2xl font-bold text-ink">{t('myCertificatesTitle')}</h1>
        <p className="mt-1 text-sm text-ink/50">{t('certificatesSubtitle')}</p>
      </header>

      {certificates.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-card">
          <p className="font-display text-lg font-semibold text-ink">{t('noCertificatesYet')}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {certificates.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-3 shadow-card">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                <Award size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ink">{c.title}</p>
                <p className="text-xs text-ink/50">{t('issuedOn', { date: c.issued_date })}</p>
              </div>
              <div className="flex w-full flex-wrap items-center gap-1.5 sm:w-auto sm:flex-shrink-0">
                <button
                  onClick={() => handleDownload(c)}
                  className="flex items-center gap-1.5 rounded-lg border border-brand-500 px-3 py-2 text-xs font-semibold text-brand-500 hover:bg-brand-50"
                >
                  <Download size={14} /> PDF
                </button>
                <button
                  onClick={() => handlePrint(c)}
                  className="flex items-center gap-1.5 rounded-lg border border-ink/10 px-3 py-2 text-xs font-semibold text-ink/60 hover:bg-ink/5"
                >
                  <Printer size={14} /> {t('print')}
                </button>
                <Link
                  to={`/chat?type=certificate&id=${c.id}`}
                  className="rounded-md p-2 text-ink/40 hover:bg-ink/5"
                  aria-label={t('discussCertificateAria')}
                >
                  <MessageSquare size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
