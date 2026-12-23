import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, X } from 'lucide-react';

const TOKEN_RE = /^([^A-Za-z\u2019'\u2018-]*)([A-Za-z\u2019'\u2018-]+)([^A-Za-z\u2019'\u2018-]*)$/;

const IRREGULAR_STEMS = {
  lost: 'lose', paid: 'pay', bought: 'buy', brought: 'bring', caught: 'catch',
  taught: 'teach', thought: 'think', found: 'find', left: 'leave', felt: 'feel',
  kept: 'keep', wrote: 'write', spoken: 'speak', taken: 'take', gave: 'give',
  made: 'make', went: 'go', came: 'come', saw: 'see', ate: 'eat', began: 'begin',
  won: 'win', forgot: 'forget', chose: 'choose',
};

function findVocabEntry(vocabMap, core) {
  const lower = core.toLowerCase();
  const candidates = [lower, lower.replace(/[\u2019']s$/, '')];
  if (IRREGULAR_STEMS[lower]) candidates.push(IRREGULAR_STEMS[lower]);
  if (lower.endsWith('ies')) candidates.push(`${lower.slice(0, -3)}y`);
  if (lower.endsWith('es')) candidates.push(lower.slice(0, -2));
  if (lower.endsWith('s') && !lower.endsWith('ss')) candidates.push(lower.slice(0, -1));
  if (lower.endsWith('ed')) candidates.push(lower.slice(0, -2), lower.slice(0, -1));
  if (lower.endsWith('ing')) candidates.push(lower.slice(0, -3), `${lower.slice(0, -3)}e`);
  for (const candidate of candidates) {
    const entry = vocabMap.get(candidate);
    if (entry) return entry;
  }
  // Dictionary headwords (industry, opportunity, injure) vs derived/inflected
  // passage forms (industries, opportunities, injury): require a 5+ char stem.
  for (const [word, entry] of vocabMap) {
    if (word.length >= 5 && lower.startsWith(word.slice(0, Math.max(5, word.length - 2)))) return entry;
  }
  return null;
}

export default function ReadingPassage({ passage, vocab }) {
  const { t } = useTranslation('reading');
  const [active, setActive] = useState(null);

  const vocabMap = useMemo(() => {
    const map = new Map();
    (Array.isArray(vocab) ? vocab : []).forEach((entry) => {
      map.set(String(entry.word).toLowerCase(), entry);
    });
    return map;
  }, [vocab]);

  const paragraphs = useMemo(
    () => String(passage || '').split(/\n+/).map((p) => p.trim()).filter(Boolean),
    [passage],
  );

  return (
    <div className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card sm:p-6">
      {paragraphs.length === 0 ? (
        <p className="text-sm text-ink/50">{t('passageEmpty')}</p>
      ) : (
        <div className="space-y-3.5">
          {paragraphs.map((paragraph, pi) => (
            <p key={pi} className="text-[15px] leading-7 text-ink/85 sm:text-base sm:leading-8">
              {paragraph.split(/(\s+)/).map((token, ti) => {
                if (!token || /^\s+$/.test(token)) return token;
                const match = token.match(TOKEN_RE);
                if (!match) return token;
                const [, before, core, after] = match;
                const entry = findVocabEntry(vocabMap, core);
                if (!entry) return token;
                return (
                  <span key={`${pi}-${ti}`}>
                    {before}
                    <button
                      type="button"
                      onClick={() => setActive(entry)}
                      className="rounded bg-brand-50 px-0.5 font-medium text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-2 hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
                      aria-label={t('vocabWordAria', { word: entry.word })}
                    >
                      {core}
                    </button>
                    {after}
                  </span>
                );
              })}
            </p>
          ))}
        </div>
      )}

      {active && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl border border-brand-200 bg-brand-50 p-3.5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-brand-800">
                {active.word} <span className="font-medium text-brand-700/70">- {active.translation_uz}</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink/70">{active.definition_en}</p>
              <p className="mt-1 text-xs italic text-ink/55">{active.example}</p>
            </div>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="shrink-0 rounded-lg p-1 text-brand-700 hover:bg-brand-100"
              aria-label={t('closeVocab')}
            >
              <X size={14} aria-hidden />
            </button>
          </div>
        </div>
      )}

      {Array.isArray(vocab) && vocab.length > 0 && (
        <details className="group mt-4 border-t border-ink/[0.06] pt-3">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 text-xs font-bold text-ink/60 hover:text-brand-700">
            <BookOpen size={13} aria-hidden /> {t('vocabToggle', { n: vocab.length })}
          </summary>
          <ul className="mt-3 space-y-2">
            {vocab.map((entry) => (
              <li key={entry.id} className="rounded-xl border border-ink/[0.06] px-3 py-2">
                <button
                  type="button"
                  onClick={() => setActive(entry)}
                  className="block w-full text-left"
                >
                  <span className="text-sm font-bold text-ink">{entry.word}</span>
                  <span className="ml-2 text-xs font-semibold text-brand-700">{entry.translation_uz}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-ink/55">{entry.definition_en}</span>
                  <span className="mt-0.5 block text-xs italic text-ink/45">{entry.example}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
