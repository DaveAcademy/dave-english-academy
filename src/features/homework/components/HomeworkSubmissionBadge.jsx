// HomeworkSubmissionBadge.jsx
// Unified submission status badge - replaces the confusing valid/invalid/legacy states.
import { useTranslation } from 'react-i18next';
import { CheckCircle2, AlertCircle, Clock, FileText, Image as ImageIcon } from 'lucide-react';

export default function HomeworkSubmissionBadge({
  hasSubmission,
  isValidSubmission,
  isLegacyOnly,
  fileCount,
  graded,
  score,
  feedback,
  submittedAt,
  onViewFiles,
  onViewSubmission,
  onRemoveFile,
}) {
  const { t } = useTranslation(['homework', 'portal']);

  if (!hasSubmission) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-2.5 py-1 font-semibold text-ink/40 ring-1 ring-ink/10">
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> {t('portal:mpNotSubmitted')}
      </span>
    );
  }

  if (graded) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 font-semibold ring-1 ring-brand-100">
        <svg className="h-3.5 w-3.5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 11a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> {t('portal:mpValidSubmission')}
      </span>
    );
  }

  const submittedAtDate = submittedAt ? new Date(submittedAt).toLocaleDateString() : null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ring-1 ${isValidSubmission ? 'bg-emerald-50 text-emerald-700 ring-emerald-100' : 'bg-amber-50 text-amber-700 ring-amber-200'}`}>
        {fileCount > 0 ? (
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" /></svg>
        ) : (
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a2 2 0 01-2-2V6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H7zM9 14l2 2 4-4m5.612-1.56a2 2 0 011.414-1.412L17.5 10" /></svg>
        )}
      </span>
      {submittedAtDate && (
        <span className="text-ink/40">{t('portal:mpSubmittedOn', { date: submittedAtDate })}</span>
      )}
      <span className="font-medium text-amber-700">{t('portal:mpJourneyReceived')}</span>
    </div>
  );
}