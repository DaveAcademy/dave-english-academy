import { useTranslation } from 'react-i18next';

export default function QuestionInput({ question, value, onChange, disabled }) {
  const { t } = useTranslation('reading');
  const answer = value && typeof value === 'object' ? value : {};

  if (question.q_type === 'multiple_choice') {
    const options = Array.isArray(question.options) ? question.options : [];
    return (
      <fieldset disabled={disabled} className="space-y-2">
        <legend className="sr-only">{question.prompt}</legend>
        {options.map((option, index) => {
          const checked = answer.selected_index === index;
          return (
            <label
              key={index}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-sm transition-colors ${
                checked
                  ? 'border-brand-300 bg-brand-50 text-ink'
                  : 'border-ink/[0.08] bg-white text-ink/75 hover:border-brand-200 hover:bg-brand-50/40'
              } ${disabled ? 'cursor-not-allowed opacity-70' : ''}`}
            >
              <input
                type="radio"
                name={`reading-q-${question.id}`}
                className="mt-0.5 h-4 w-4 accent-brand-600"
                checked={checked}
                disabled={disabled}
                onChange={() => onChange({ selected_index: index })}
              />
              <span className="leading-relaxed">{option}</span>
            </label>
          );
        })}
      </fieldset>
    );
  }

  if (question.q_type === 'true_false') {
    return (
      <div className="flex gap-2" role="group" aria-label={question.prompt}>
        {[true, false].map((bool) => {
          const checked = answer.value === bool;
          return (
            <button
              key={String(bool)}
              type="button"
              disabled={disabled}
              aria-pressed={checked}
              onClick={() => onChange({ value: bool })}
              className={`min-h-[44px] flex-1 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors ${
                checked
                  ? 'border-brand-300 bg-brand-600 text-white'
                  : 'border-ink/[0.08] bg-white text-ink/70 hover:border-brand-200'
              } ${disabled ? 'cursor-not-allowed opacity-70' : ''}`}
            >
              {bool ? t('trueLabel') : t('falseLabel')}
            </button>
          );
        })}
      </div>
    );
  }

  if (question.q_type === 'matching') {
    const options = question.options || {};
    const left = Array.isArray(options.left) ? options.left : [];
    const right = Array.isArray(options.right) ? options.right : [];
    const pairs = answer.pairs && typeof answer.pairs === 'object' ? answer.pairs : {};
    return (
      <div className="space-y-2.5">
        {left.map((label, index) => {
          const key = String(index);
          return (
            <div key={key} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:items-center">
              <p className="text-sm font-semibold text-ink/80">
                <span className="mr-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded bg-ink/[0.06] px-1 text-[11px] font-bold text-ink/50">
                  {index + 1}
                </span>
                {label}
              </p>
              <select
                disabled={disabled}
                value={pairs[key] ?? ''}
                onChange={(e) => {
                  const next = { ...pairs };
                  if (e.target.value === '') delete next[key];
                  else next[key] = e.target.value;
                  onChange({ pairs: next });
                }}
                className="min-h-[44px] w-full rounded-xl border border-ink/[0.12] bg-white px-3 py-2 text-sm text-ink focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200 disabled:opacity-70"
                aria-label={`${label} - ${t('matchChoose')}`}
              >
                <option value="">{t('matchChoose')}</option>
                {right.map((text, ri) => (
                  <option key={ri} value={String(ri)}>
                    {text}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    );
  }

  const isShort = question.q_type === 'short_answer';
  return (
    <input
      type="text"
      disabled={disabled}
      value={typeof answer.value === 'string' ? answer.value : ''}
      onChange={(e) => onChange({ value: e.target.value })}
      placeholder={t(isShort ? 'shortPlaceholder' : 'fillPlaceholder')}
      className="min-h-[46px] w-full rounded-xl border border-ink/[0.12] bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200 disabled:opacity-70"
    />
  );
}
