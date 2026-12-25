// ImportModal.jsx

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { parseRosterText } from '../../utils/roster';

export default function ImportModal({ onClose, onImport }) {
  const { t } = useTranslation(['students', 'common']);
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [importing, setImporting] = useState(false);

  const handleImportClick = async () => {
    const rows = parseRosterText(text);
    if (rows.length === 0) {
      setResult({ added: 0, skipped: 0, error: true });
      return;
    }
    setImporting(true);
    try {
      const outcome = await onImport(rows);
      setResult(outcome);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="ap-overlay fixed inset-0 z-30 flex items-end justify-center bg-ink/40 sm:items-center sm:p-4">
      <div className="ap-modal max-h-[88vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:max-w-lg sm:rounded-2xl">
        <div className="ap-modal-head ap-head-flush mb-3 flex items-center justify-between border-b-0 px-0 py-0">
          <h2 className="font-display text-lg font-bold text-ink">{t('impTitle')}</h2>
          <button onClick={onClose} aria-label={t('common:close')} className="ap-modal-close rounded-md p-1 text-ink/40 hover:bg-ink/5">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-2 text-xs text-ink/60">
          {t('impFormatBefore')} <span className="font-mono">Name| English name| Level| Payment day</span> {t('impFormatAfter')}
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder={'Shahribonu| Mira| C| 16\nDilyora| Jessica| C| 20'}
          className="ap-input w-full rounded-lg border border-ink/15 bg-white px-3 py-2 font-mono text-xs shadow-sm"
        />

        {result && !result.error && (
          <p className="mt-3 rounded-lg bg-active/10 px-3 py-2 text-sm text-active">
            {t('impAdded', { count: result.added })}
            {result.skipped > 0 ? t('impSkipped', { count: result.skipped }) : ''}{t('impAddedRest')}
          </p>
        )}
        {result && result.error && (
          <p className="mt-3 rounded-lg bg-inactive/10 px-3 py-2 text-sm text-inactive">
            {t('impError')}
          </p>
        )}

        <div className="ap-modal-foot ap-foot-flush mt-4 flex gap-2 border-t-0 bg-transparent px-0 py-0">
          <button onClick={onClose} className="ap-btn ap-btn-ghost flex-1 rounded-lg border border-ink/15 py-2.5 text-sm font-semibold text-ink/60">
            {result ? t('common:done') : t('common:cancel')}
          </button>
          {!result && (
            <button
              onClick={handleImportClick}
              disabled={importing || !text.trim()}
              className="ap-btn ap-btn-primary flex-1 rounded-lg bg-brand-600 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              {importing ? t('impImporting') : t('impImport')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
