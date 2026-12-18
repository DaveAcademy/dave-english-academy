// ConfirmDialog.jsx

import { useTranslation } from 'react-i18next';

export default function ConfirmDialog({ title, message, confirmLabel, busy, onConfirm, onCancel }) {
  const { t } = useTranslation('common');
  return (
    <div className="ap-overlay ap-overlay-center fixed inset-0 z-30 flex items-center justify-center bg-ink/40 p-4">
      <div className="ap-modal ap-modal-sm w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">{message}</p>
        <div className="ap-modal-foot ap-foot-flush mt-6 flex justify-end gap-2 border-t-0 bg-transparent px-0 py-0">
          <button
            onClick={onCancel}
            disabled={busy}
            className="ap-btn ap-btn-ghost rounded-lg px-4 py-2 text-sm font-semibold text-ink/60 hover:bg-ink/5 disabled:opacity-60"
          >
            {t('cancel')}
          </button>
          <button
            onClick={onConfirm}
            disabled={busy}
            className="ap-btn ap-btn-danger rounded-lg bg-inactive px-4 py-2 text-sm font-semibold text-white hover:bg-inactive/90 disabled:opacity-60"
          >
            {busy ? `${confirmLabel || t('delete')}...` : confirmLabel || t('delete')}
          </button>
        </div>
      </div>
    </div>
  );
}
