// PracticePage.jsx — Phase 4.0 Stage 3: active practice across four modes.
// Modes (approved): Meaning Recall (typed EN→UZ), Listening (audio→EN),
// Fill in the Blank (masked example), Sentence Building (production).
// Persistence: practiceStore (device cache + vocabulary_practice table).
// Honest offline handling: failed DB writes show a device-only notice.
// No gamification. Mobile-first single-column cards.

import { useEffect, useState } from 'react';
import { ChevronLeft, Volume2, Check, SkipForward } from 'lucide-react';
import { allEntries, LEVELS } from './content';
import { generateMeaningRecall, generateListening, generateFillBlank, generateSentenceBuilding, validateSentence, checkMeaningRecall, checkListening, checkFillBlank, rngFor } from './exercises';
import { hydratePractice, recordPractice } from './practiceStore';
import { buildSession, sessionSummary } from './practiceSession';
import { supabase } from '../../lib/supabaseClient';
import { speak, showSpeechFallback } from '../dictionary/components/shared';

const MODES = [
  { key: 'meaning-recall', en: 'Meaning Recall', uz: 'Ma\u02BBnonni eslash', desc: 'See the English word — type its Uzbek meaning.' },
  { key: 'listening', en: 'Listening', uz: 'Tinglash', desc: 'Listen to the word — type what you hear.' },
  { key: 'fill-blank', en: 'Fill in the Blank', uz: 'Bo\u02BBsh joy', desc: 'Complete the example sentence with the word.' },
  { key: 'sentence-building', en: 'Sentence Building', uz: 'Gap tuzish', desc: 'Write your own sentence using the word.' },
];
const SESSION_SIZE = 10;

function Pill({ children, tone = 'slate' }) {
  const tones = { slate: 'bg-ink/5 text-ink/60', green: 'bg-emerald-50 text-emerald-700', amber: 'bg-amber-50 text-amber-700', red: 'bg-red-50 text-red-600' };
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tones[tone]}`}>{children}</span>;
}

function modeAccuracy(stats, modeKey) {
  let attempts = 0, correct = 0;
  for (const [k, rec] of Object.entries(stats || {})) {
    if (k.split('::')[1] !== modeKey) continue;
    attempts += rec.attempts || 0;
    correct += rec.correct || 0;
  }
  return attempts === 0 ? null : Math.round((correct / attempts) * 100);
}

export default function PracticePage({ onExit }) {
  const [stats, setStats] = useState(null);
  const [screen, setScreen] = useState('pick'); // pick | run | done
  const [level, setLevel] = useState('all');
  const [queue, setQueue] = useState([]);
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState([]);
  const [deviceOnly, setDeviceOnly] = useState(false);
  const [activeMode, setActiveMode] = useState('all');

  useEffect(() => {
    let alive = true;
    hydratePractice(supabase).then(data => { if (alive) setStats(data); });
    return () => { alive = false; };
  }, []);

  const startSession = (modeKey) => {
    const session = buildSession(stats || {}, allEntries, level, SESSION_SIZE, 'p' + Date.now());
    const filtered = modeKey === 'all' ? session : session.filter(x => x.mode === modeKey);
    const finalQueue = filtered.length > 0 ? filtered : session; // never start an empty session
    setResults([]);
    setDeviceOnly(false);
    setActiveMode(modeKey);
    setQueue(finalQueue);
    setIdx(0);
    setScreen('run');
  };

  const gradeAndRecord = (passed) => {
    const item = queue[idx];
    setResults(prev => [...prev, { mode: item.mode, pass: passed, skipped: false }]);
    recordPractice(supabase, item.entry.id, item.mode, passed).then(r => { if (!r.persisted) setDeviceOnly(true); });
  };
  const advance = () => setIdx(i => i + 1);
  const skip = () => { gradeAndRecord(false); advance(); };

  if (screen === 'pick') {
    return (
      <div className="space-y-4">
        <div>
          <h1 className="font-display text-xl font-bold text-ink">Practice</h1>
          <p className="mt-0.5 text-xs text-ink/50">Active practice — recognition, recall and production. {SESSION_SIZE} exercises per session.</p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by level">
          {LEVELS.map(l => (
            <button key={l.key} type="button" onClick={() => setLevel(l.key)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${level === l.key ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-ink/60 ring-1 ring-ink/10 hover:bg-brand-50'}`}>
              {l.en}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {MODES.map(m => {
            const acc = modeAccuracy(stats, m.key);
            return (
              <button key={m.key} type="button" onClick={() => startSession(m.key)}
                className="rounded-2xl border border-ink/[0.06] bg-white p-4 text-left shadow-card transition-colors hover:bg-brand-50/50">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-base font-bold text-ink">{m.en}</p>
                  <Pill tone={acc === null ? 'slate' : acc >= 70 ? 'green' : acc >= 40 ? 'amber' : 'red'}>
                    {acc === null ? 'new' : `${acc}%`}
                  </Pill>
                </div>
                <p className="mt-0.5 text-xs font-semibold text-brand-700" lang="uz">{m.uz}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink/50">{m.desc}</p>
              </button>
            );
          })}
        </div>

        <button type="button" onClick={() => startSession('all')}
          className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
          Mixed session — all modes
        </button>

        <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-ink">
          <ChevronLeft size={14} /> Back to Vocabulary
        </button>
      </div>
    );
  }

  if (screen === 'done') {
    const summary = sessionSummary(results);
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-ink/[0.06] bg-white p-6 text-center shadow-card">
          <p className="font-display text-xl font-bold text-ink">Session complete</p>
          <p className="mt-1 text-sm text-ink/60">{summary.correct} correct · {summary.skipped} skipped · {summary.total} total</p>
          <div className="mt-4 space-y-1.5 text-left">
            {Object.entries(summary.byMode).map(([mode, s]) => (
              <div key={mode} className="flex items-center justify-between rounded-lg bg-ink/[0.03] px-3 py-2">
                <span className="text-xs font-semibold text-ink/70">{MODES.find(m => m.key === mode)?.en || mode}</span>
                <span className="text-xs font-semibold text-ink/50">{s.correct}/{s.attempts}{s.skipped ? ` · ${s.skipped} skipped` : ''}</span>
              </div>
            ))}
          </div>
          {deviceOnly && (
            <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-700">
              Some results were saved on this device only (offline) — they will sync on your next visit.
            </p>
          )}
          <button type="button" onClick={() => setScreen('pick')}
            className="mt-4 w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
            Practice again
          </button>
          <button type="button" onClick={onExit}
            className="mt-2 w-full rounded-xl bg-white py-3 text-sm font-semibold text-ink/70 ring-1 ring-ink/10 hover:bg-brand-50">
            Back to Vocabulary
          </button>
        </div>
      </div>
    );
  }

  // ---------- session runner ----------
  const item = queue[idx];
  if (!item) { setScreen('done'); return null; }

  // generate the exercise for this item (deterministic per entry+mode —
  // plain computation, NOT a hook: this runs after early returns)
  const pool = allEntries;
  let exercise = null;
  switch (item.mode) {
    case 'meaning-recall': exercise = generateMeaningRecall(item.entry, level, pool); break;
    case 'listening': exercise = generateListening(item.entry, level, pool, rngFor(item.entry.id, 'listening')); break;
    case 'fill-blank': exercise = generateFillBlank(item.entry, level, pool, rngFor(item.entry.id, 'fill-blank')); break;
    case 'sentence-building': exercise = generateSentenceBuilding(item.entry, level); break;
    default: exercise = generateMeaningRecall(item.entry, level, pool);
  }

  if (!exercise) {
    // graceful substitution (fill-blank coverage rule) — build the fallback inline
    return (
      <div className="space-y-3">
        <ProgressBar idx={idx} total={queue.length} />
        <p className="p-4 text-sm text-ink/50">This word has no blank-able example — skipped.</p>
        <button type="button" onClick={skip} className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white">
          Continue
        </button>
      </div>
    );
  }

  return (
    <ExerciseRunner
      key={exercise.mode + ':' + exercise.entryId + ':' + idx}
      exercise={exercise} item={item} idx={idx} total={queue.length}
      onGraded={gradeAndRecord} onAdvance={advance} onSkip={skip} onExit={() => setScreen('pick')}
    />
  );
}

function ProgressBar({ idx, total }) {
  return (
    <div className="flex items-center justify-between text-xs font-semibold text-ink/50">
      <span>{idx + 1} / {total}</span>
      <div className="mx-3 h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${((idx) / total) * 100}%` }} />
      </div>
      <span>{total - idx} left</span>
    </div>
  );
}

function Feedback({ pass, answerUz, answerEn, explain }) {
  return pass ? (
    <div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-100">Correct!</div>
  ) : (
    <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 ring-1 ring-red-100">
      <p className="font-semibold">Not quite.</p>
      {answerUz && <p className="mt-0.5" lang="uz">{answerUz}</p>}
      {answerEn && <p className="mt-0.5 font-semibold">{answerEn}</p>}
      {explain && <p className="mt-1 text-xs opacity-80">{explain}</p>}
    </div>
  );
}

function ExerciseRunner({ exercise, idx, total, onGraded, onAdvance, onSkip }) {
  const [given, setGiven] = useState('');
  const [graded, setGraded] = useState(null); // { pass, reason } | null
  const [played, setPlayed] = useState(false);
  const canTTS = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const grade = () => {
    const reject = exercise.reject ? new Set(exercise.reject) : null;
    let pass = false;
    if (exercise.mode === 'meaning-recall') pass = checkMeaningRecall(exercise, given, reject).pass;
    else if (exercise.mode === 'listening') pass = checkListening(exercise, given, reject).pass;
    else if (exercise.mode === 'fill-blank') pass = checkFillBlank(exercise, given, reject).pass;
    else if (exercise.mode === 'sentence-building') pass = validateSentence({ english: exercise.prompt.word, example_en: exercise.prompt.modelExample }, given, exercise.level).pass;
    setGraded({ pass });
    onGraded(pass);
  };

  const playWord = () => {
    if (!canTTS) return;
    const ok = speak(exercise.prompt.playText || exercise.prompt.word || '');
    if (!ok) showSpeechFallback();
  };

  useEffect(() => {
    // Listening: auto-play once when the exercise appears
    if (exercise.mode === 'listening' && canTTS) {
      playWord();
      setPlayed(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const inputCls = 'w-full rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none focus:border-brand-400';

  return (
    <div className="space-y-3">
      <ProgressBar idx={idx} total={total} />

      <div className="rounded-2xl border border-ink/[0.06] bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone="brand">{exercise.mode.replace('-', ' ')}</Pill>
          <Pill>{exercise.level}</Pill>
        </div>

        {/* prompt per mode */}
        {exercise.mode === 'meaning-recall' && (
          <div className="mt-3">
            <p className="font-display text-2xl font-bold text-ink">{exercise.prompt}</p>
            {exercise.hintLevel && <p className="mt-1 text-xs text-ink/50">Starts with "{exercise.hintLevel}"</p>}
          </div>
        )}
        {exercise.mode === 'listening' && (
          <div className="mt-3 flex items-center gap-3">
            <button type="button" onClick={() => { playWord(); setPlayed(true); }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 hover:bg-brand-100" aria-label="Play the word">
              <Volume2 size={26} />
            </button>
            {!canTTS && (
              <p className="text-xs text-amber-700">Audio is unavailable on this device — memorise the word, then type it.</p>
            )}
            {!played && canTTS && <p className="text-xs text-ink/40">Press play to hear the word again.</p>}
          </div>
        )}
        {exercise.mode === 'fill-blank' && (
          <p className="mt-3 font-display text-lg font-semibold text-ink">{exercise.prompt}</p>
        )}
        {exercise.mode === 'sentence-building' && (
          <div className="mt-3">
            <p className="font-display text-2xl font-bold text-ink">{exercise.prompt.word}</p>
            <p className="mt-1 text-sm font-semibold text-brand-700" lang="uz">{exercise.prompt.uzbekHint}</p>
            <p className="mt-2 text-xs text-ink/50">Write your own English sentence using this word (at least {exercise.minWords} words — not a copy).</p>
          </div>
        )}

        {/* answering UI — hidden after grading */}
        {!graded && (
          <div className="mt-4 space-y-2">
            {exercise.choices.length > 0 ? (
              <div className="grid gap-2">
                {exercise.choices.map(c => (
                  <button key={c} type="button" onClick={() => { setGiven(c); grade(c); }}
                    className="min-h-[48px] rounded-xl border border-ink/10 bg-white px-4 py-3 text-left text-sm font-semibold text-ink transition-colors hover:border-brand-300 hover:bg-brand-50">
                    {c}
                  </button>
                ))}
              </div>
            ) : exercise.mode === 'sentence-building' ? (
              <textarea value={given} onChange={e => setGiven(e.target.value)} rows={3}
                className={inputCls} placeholder="Write your sentence in English…" aria-label="Your sentence" />
            ) : (
              <input type="text" value={given} onChange={e => setGiven(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && given.trim()) grade(); }}
                className={inputCls} placeholder="Type your answer…" aria-label="Your answer" />
            )}
            {exercise.choices.length === 0 && (
              <div className="flex gap-2">
                <button type="button" onClick={grade} disabled={!given.trim()}
                  className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-700 disabled:opacity-40">
                  <Check size={15} /> Check
                </button>
                <button type="button" onClick={onSkip}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink/60 ring-1 ring-ink/10 hover:bg-brand-50">
                  <SkipForward size={14} /> Skip
                </button>
              </div>
            )}
            {exercise.choices.length > 0 && (
              <button type="button" onClick={onSkip}
                className="w-full rounded-xl bg-white py-2 text-xs font-semibold text-ink/40 hover:text-ink/60">
                Skip this word
              </button>
            )}
          </div>
        )}

        {/* feedback after grading */}
        {graded && (
          <div className="mt-4 space-y-3">
            <Feedback
              pass={graded.pass}
              answerUz={exercise.mode === 'meaning-recall' ? exercise.answer : null}
              answerEn={exercise.mode !== 'meaning-recall' ? exercise.answer : null}
              explain={exercise.explain}
            />
            {exercise.mode === 'sentence-building' && (
              <div className="rounded-xl bg-paper p-3">
                <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">Model sentence</p>
                <p className="mt-0.5 text-sm text-ink">{exercise.prompt.modelExample}</p>
                <p className="mt-0.5 text-xs text-ink/60" lang="uz">{exercise.prompt.modelUz}</p>
              </div>
            )}
            <button type="button" onClick={onAdvance}
              className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
              {idx + 1 >= total ? 'Finish' : 'Next word'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
