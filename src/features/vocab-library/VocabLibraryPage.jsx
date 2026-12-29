// VocabLibraryPage.jsx — Phase 1.15: gated student learning experience.
// Topics → Subtopics → Vocabulary list → Learning view → Study session.
//
// GATED: dev builds with VITE_VOCAB_LIBRARY_PREVIEW=true only (see App.jsx).
// Content: PROPOSED batch datasets via content.json — never in production.
//
// Learning model (Workstreams B/E/F/G):
// - Transparent learning order: CEFR band → everyday-topic progression →
//   pedagogical sequence (content.json learningOrder).
// - Recall-first: meaning hidden until the student taps "Show meaning".
// - Self-graded recall: Again (lapsed, re-study now) / Got it (interval grows).
// - Persistent per-device progress (localStorage) — never uploaded.
// - Search across English and Uzbek.
// - Learning only: no quizzes, no challenges, no gamification — recall
//   practice is self-graded, progress is honest, nothing competitive.

import { useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, Volume2, Search, GraduationCap } from 'lucide-react';
import { topics, findTopic, findSubtopic, entriesFor, findEntry, neighbours, allEntries, CONTENT_REVISION, CONTENT_STATUS, typeCounts, entriesForType, TYPE_GROUPS, LEVELS, filterByLevel } from './content';
import { newRecord, grade, isDue, buildSessionQueue, summarize, appendRetry } from './progress';
import { loadProgress, saveProgress, hydrateProgress, pushProgress } from './progressStore';
import PracticePage from './PracticePage';
import { supabase } from '../../lib/supabaseClient';
import { speak, showSpeechFallback } from '../dictionary/components/shared';

function Pill({ children, tone = 'slate' }) {
  const tones = { slate: 'bg-ink/5 text-ink/60', brand: 'bg-brand-50 text-brand-700', amber: 'bg-amber-50 text-amber-700' };
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tones[tone]}`}>{children}</span>;
}

function AudioButton({ english }) {
  return (
    <button type="button" onClick={() => { if (!speak(english)) showSpeechFallback(); }} aria-label={`Pronounce: ${english}`}
      className="ml-auto flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 hover:bg-brand-100">
      <Volume2 size={15} />
    </button>
  );
}

function EntryCard({ entry, onOpen }) {
  return (
    <button type="button" onClick={() => onOpen(entry.id)}
      className="w-full rounded-xl border border-ink/[0.06] bg-white p-3 text-left shadow-card transition-colors hover:bg-brand-50/50 sm:p-4">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="break-words font-display text-base font-bold text-ink">{entry.english}</span>
        <Pill tone="brand">{entry.pos}</Pill>
        <Pill>{entry.cefr}</Pill>
        <span className="ml-auto text-xs font-semibold text-brand-700">{entry.uzbek}</span>
      </div>
      <p className="mt-1 break-words text-xs text-ink/50">{entry.example_en}</p>
    </button>
  );
}

function LevelChips({ level, setLevel }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by level">
      {LEVELS.map((l) => (
        <button key={l.key} type="button" onClick={() => setLevel(l.key)}
          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${level === l.key ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-ink/60 ring-1 ring-ink/10 hover:bg-brand-50'}`}>
          {l.en}
        </button>
      ))}
    </div>
  );
}

function EntryDetail({ entry, onBack, onOpen }) {
  const { prev, next } = neighbours(entry);
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="space-y-3">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-ink">
        <ChevronLeft size={14} /> Back to vocabulary list
      </button>
      <div className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card sm:p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h2 className="break-words font-display text-2xl font-bold text-ink">{entry.english}</h2>
          <Pill tone="brand">{entry.pos}</Pill>
          <Pill>{entry.cefr}</Pill>
          <AudioButton english={entry.english} />
        </div>
        {entry.example_en && <p className="mt-2 break-words text-sm text-ink">{entry.example_en}</p>}
        {revealed ? (
          <>
            <p className="mt-3 break-words text-xl font-semibold text-brand-700" lang="uz">{entry.uzbek}</p>
            {entry.senses.length > 0 && (
              <div className="mt-3 space-y-1" aria-label="Additional meanings">
                <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">Other meanings</p>
                {entry.senses.map((s, i) => (
                  <p key={i} className="break-words text-sm text-ink/60" lang="uz">
                    <span className="mr-1.5 inline-block rounded-full bg-ink/5 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-ink/50">{s.pos}</span>
                    {s.text}
                  </p>
                ))}
              </div>
            )}
            <div className="mt-4 border-t border-ink/5 pt-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-ink/40">Example</p>
              <p className="mt-1 break-words text-sm text-ink">{entry.example_en}</p>
              <p className="mt-0.5 break-words text-sm text-ink/60" lang="uz">{entry.example_uz}</p>
            </div>
            {entry.note && <div className="mt-3 rounded-xl bg-paper p-3"><p className="break-words text-xs leading-relaxed text-ink/60" lang="uz">{entry.note}</p></div>}
          </>
        ) : (
          <button type="button" onClick={() => setRevealed(true)}
            className="mt-3 w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700">
            Show meaning
          </button>
        )}
      </div>
      {(prev || next) && (
        <div className="flex items-center justify-between gap-2">
          {prev ? <button type="button" onClick={() => { setRevealed(false); onOpen(prev.id); }} className="min-w-0 flex-1 truncate rounded-xl border border-ink/[0.06] bg-white px-3 py-2.5 text-left text-xs font-semibold text-ink/60 shadow-card hover:bg-brand-50/50">← {prev.english}</button> : <span className="flex-1" />}
          {next ? <button type="button" onClick={() => { setRevealed(false); onOpen(next.id); }} className="min-w-0 flex-1 truncate rounded-xl border border-ink/[0.06] bg-white px-3 py-2.5 text-right text-xs font-semibold text-ink/60 shadow-card hover:bg-brand-50/50">{next.english} →</button> : <span className="flex-1" />}
        </div>
      )}
    </div>
  );
}

// ---------- Study session: recall-first cards with self-graded feedback ----------
function StudySession({ queue: initialQueue, records, onGrade, onExit }) {
  const [queue, setQueue] = useState(initialQueue);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState({ correct: 0, again: 0 });
  if (queue.length === 0) {
    return (
      <div className="space-y-4 text-center">
        <div className="rounded-2xl border border-ink/[0.06] bg-white p-6 shadow-card">
          <GraduationCap size={32} className="mx-auto text-brand-600" />
          <h2 className="mt-2 font-display text-xl font-bold text-ink">All caught up!</h2>
          <p className="mt-1 text-sm text-ink/60">No words are due right now. Explore a topic to learn something new.</p>
        </div>
        <button type="button" onClick={onExit} className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">Back to the library</button>
      </div>
    );
  }
  if (idx >= queue.length) {
    const retried = queue.filter((q) => q.kind === 'retry').length;
    return (
      <div className="space-y-4 text-center">
        <div className="rounded-2xl border border-ink/[0.06] bg-white p-6 shadow-card">
          <GraduationCap size={32} className="mx-auto text-brand-600" />
          <h2 className="mt-2 font-display text-xl font-bold text-ink">Session complete</h2>
          <p className="mt-1 text-sm text-ink/60">{results.correct} remembered · {results.again} practiced again</p>
          {retried > 0 && <p className="text-xs text-ink/50">{retried} difficult word{retried === 1 ? '' : 's'} re-tested this session.</p>}
          <p className="mt-1 text-xs text-ink/50">Your progress has been saved on this device.</p>
        </div>
        <button type="button" onClick={onExit} className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
          Back to the library
        </button>
      </div>
    );
  }
  const item = queue[idx];
  const entry = item.entry;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-semibold text-ink/50">
        <span>{idx + 1} / {queue.length}</span>
        <span>{item.kind === 'review' ? 'Review' : 'New word'}</span>
        <button type="button" onClick={onExit} className="text-ink/40 hover:text-ink">End session</button>
      </div>
      <div className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card sm:p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h2 className="break-words font-display text-2xl font-bold text-ink">{entry.english}</h2>
          <Pill tone="brand">{entry.pos}</Pill>
          <AudioButton english={entry.english} />
        </div>
        <p className="mt-2 text-xs text-ink/50">Recall the Uzbek meaning, then check yourself.</p>
        {revealed ? (
          <>
            <p className="mt-3 break-words text-xl font-semibold text-brand-700" lang="uz">{entry.uzbek}</p>
            {entry.example_en && <p className="mt-2 break-words text-sm text-ink">{entry.example_en}</p>}
            {entry.example_uz && <p className="mt-0.5 break-words text-sm text-ink/60" lang="uz">{entry.example_uz}</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => { onGrade(entry, 'wrong'); setQueue((q) => appendRetry(q, entry.id)); setResults((r) => ({ ...r, again: r.again + 1 })); setIdx(idx + 1); setRevealed(false); }}
                className="rounded-xl bg-amber-50 py-3 text-sm font-semibold text-amber-700 ring-1 ring-amber-200 hover:bg-amber-100">
                Practice again
              </button>
              <button type="button" onClick={() => { onGrade(entry, 'correct'); setResults((r) => ({ ...r, correct: r.correct + 1 })); setIdx(idx + 1); setRevealed(false); }}
                className="rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
                I remembered
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-ink/40">"Practice again" shows this word again soon · "I remembered" schedules the next review</p>
          </>
        ) : (
          <button type="button" onClick={() => setRevealed(true)}
            className="mt-3 w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
            Show meaning
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Search: EN + UZ, exact/prefix/substring ranking ----------
function searchEntries(entries, query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const scored = [];
  for (const e of entries) {
    const en = e.english.toLowerCase(); const uz = e.uzbek.toLowerCase();
    let score = -1;
    if (en === q) score = 0;
    else if (en.startsWith(q)) score = 1;
    else if (uz.startsWith(q) || uz.includes(q)) score = 2;
    else if (en.includes(q)) score = 3;
    if (score >= 0) scored.push({ e, score });
  }
  return scored.sort((a, b) => a.score - b.score || a.e.english.localeCompare(b.e.english)).slice(0, 20).map((s) => s.e);
}

function SearchView({ onOpen }) {
  const [q, setQ] = useState('');
  const results = searchEntries(allEntries, q);
  return (
    <div className="space-y-3">
      <button type="button" onClick={() => history.back()} className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-ink">
        <ChevronLeft size={14} /> Back
      </button>
      <input
        type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search English or Oʻzbekcha…"
        aria-label="Search vocabulary"
        className="w-full rounded-xl border border-ink/[0.06] bg-white px-4 py-3 text-sm text-ink shadow-card outline-none focus:border-brand-400"
      />
      {q && results.length === 0 && <p className="p-4 text-sm text-ink/50">No matches for "{q}".</p>}
      <div className="space-y-2">
        {results.map((e) => <EntryCard key={e.id} entry={e} onOpen={(id) => onOpen(e.topic, e.subtopic, id)} />)}
      </div>
    </div>
  );
}

export default function VocabLibraryPage() {
  const [records, setRecords] = useState(() => loadProgress());
  const [view, setView] = useState({ level: 'home' });
  const [level, setLevel] = useState('all');
  const summary = summarize(records);

  // Hydrate from the student's durable database progress (merged with this
  // device's cache) so progress follows the student across devices/logins.
  useEffect(() => {
    let alive = true;
    hydrateProgress(supabase).then((merged) => { if (alive) setRecords(merged); });
    return () => { alive = false; };
  }, []);

  const applyGrade = (entry, g) => {
    const updated = grade(records[entry.id] || newRecord(), g);
    const next = { ...records, [entry.id]: updated };
    setRecords(next);
    saveProgress(next);            // instant device cache
    pushProgress(supabase, entry.id, updated); // durable per-student storage
  };

  // Session over ALL entries (learning order decides which words appear).
  const startSession = () => setView({ level: 'session', queue: buildSessionQueue(allEntries, records, 10) });

  if (view.level === 'practice') {
    return <PracticePage onExit={() => setView({ level: 'home' })} />;
  }
  if (view.level === 'session') {
    return <StudySession queue={view.queue} records={records} onGrade={applyGrade} onExit={() => setView({ level: 'home' })} />;
  }
  if (view.level === 'search') {
    return <SearchView onOpen={(topic, subtopic, id) => setView({ level: 'entry', topic, subtopic, id })} />;
  }
  if (view.level === 'entry') {
    const entry = findEntry(view.id);
    if (!entry) return <p className="p-4 text-sm text-ink/50">Entry not found.</p>;
    const back = view.back || { level: 'subtopic', topic: view.topic, subtopic: view.subtopic };
    return <EntryDetail entry={entry} onBack={() => setView(back)} onOpen={(id) => setView({ ...view, id })} />;
  }
  if (view.level === 'subtopic') {
    const topic = findTopic(view.topic);
    const sub = findSubtopic(view.topic, view.subtopic);
    const list = filterByLevel(entriesFor(view.topic, view.subtopic), level);
    return (
      <div className="space-y-3">
        <button type="button" onClick={() => setView({ level: 'topic', slug: view.topic })} className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-ink">
          <ChevronLeft size={14} /> {topic.name_en}
        </button>
        <div>
          <h1 className="font-display text-xl font-bold capitalize text-ink">{sub.name}</h1>
          <p className="text-xs font-semibold text-brand-700" lang="uz">{sub.name_uz}</p>
          <p className="text-xs text-ink/50">{list.length} vocabulary entries</p>
        </div>
        <LevelChips level={level} setLevel={setLevel} />
        <div className="space-y-2">
          {list.map((e) => <EntryCard key={e.id} entry={e} onOpen={(id) => setView({ level: 'entry', topic: view.topic, subtopic: view.subtopic, id })} />)}
        </div>
      </div>
    );
  }
  if (view.level === 'type') {
    const g = TYPE_GROUPS.find((x) => x.key === view.key);
    const list = filterByLevel(entriesForType(view.key), level);
    return (
      <div className="space-y-3">
        <button type="button" onClick={() => setView({ level: 'types' })} className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-ink">
          <ChevronLeft size={14} /> Word types
        </button>
        <div>
          <h1 className="font-display text-xl font-bold capitalize text-ink">{g.en}</h1>
          <p className="text-xs font-semibold text-brand-700" lang="uz">{g.uz}</p>
          <p className="text-xs text-ink/50">{list.length} vocabulary entries</p>
        </div>
        <LevelChips level={level} setLevel={setLevel} />
        <div className="space-y-2">
          {list.map((e) => <EntryCard key={e.id} entry={e} onOpen={(id) => setView({ level: 'entry', key: view.key, back: { level: 'type', key: view.key }, id })} />)}
        </div>
      </div>
    );
  }
  if (view.level === 'types') {
    const counts = typeCounts();
    return (
      <div className="space-y-3">
        <button type="button" onClick={() => setView({ level: 'home' })} className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-ink">
          <ChevronLeft size={14} /> All topics
        </button>
        <div>
          <h1 className="font-display text-xl font-bold text-ink">Word types</h1>
          <p className="text-xs font-semibold text-brand-700" lang="uz">Soʻz turlari</p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {counts.map((g) => (
            <button key={g.key} type="button" onClick={() => setView({ level: 'type', key: g.key })}
              className="rounded-2xl border border-ink/[0.06] bg-white p-4 text-left shadow-card transition-colors hover:bg-brand-50/50">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-base font-bold text-ink">{g.en}</p>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">{g.count}</span>
              </div>
              <p className="mt-0.5 text-xs font-semibold text-brand-700" lang="uz">{g.uz}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }
  if (view.level === 'topic') {
    const topic = findTopic(view.slug);
    return (
      <div className="space-y-3">
        <button type="button" onClick={() => setView({ level: 'home' })} className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-ink">
          <ChevronLeft size={14} /> All topics
        </button>
        <div>
          <h1 className="font-display text-xl font-bold text-ink">{topic.name_en}</h1>
          <p className="text-xs font-semibold text-brand-700" lang="uz">{topic.name_uz}</p>
          <p className="mt-1 text-xs text-ink/50">{topic.description}</p>
          <p className="text-xs text-ink/50" lang="uz">{topic.description_uz}</p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {topic.subtopics.map((s) => (
            <button key={s.slug} type="button" onClick={() => setView({ level: 'subtopic', topic: view.slug, subtopic: s.slug })}
              className="rounded-xl border border-ink/[0.06] bg-white p-3 text-left shadow-card hover:bg-brand-50/50">
              <p className="font-semibold capitalize text-ink">{s.name}</p>
              <p className="mt-0.5 text-xs font-semibold text-brand-700" lang="uz">{s.name_uz}</p>
              <p className="mt-0.5 text-xs text-ink/50">{s.entryCount} entries</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ---------- home: progress, study entry, search, topics ----------
  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-xl font-bold text-ink">Vocabulary</h1>
        <p className="mt-0.5 text-xs text-ink/50">Learn English by topic · {CONTENT_STATUS.toLowerCase()} · {CONTENT_REVISION}</p>
      </div>

      <div className="rounded-2xl border border-ink/[0.06] bg-white p-4 shadow-card">
        <div className="flex items-center gap-2">
          <GraduationCap size={18} className="text-brand-600" />
          <p className="font-display text-base font-bold text-ink">Today's study session</p>
        </div>
        <p className="mt-1 text-xs text-ink/50">
          {summary.due > 0 ? `${summary.due} word${summary.due === 1 ? '' : 's'} ready for review` : 'Learn new words in a recommended order'}
        </p>
        <button type="button" onClick={startSession}
          className="mt-3 w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
          Start studying
        </button>
        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {[['Learning', summary.learning + summary.new], ['Review', summary.review], ['Mastered', summary.mastered], ['Due', summary.due]].map(([l, v]) => (
            <div key={l} className="rounded-lg bg-ink/[0.03] py-2">
              <p className="font-display text-base font-bold text-ink">{v}</p>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/40">{l}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-ink/40">Progress is saved on this device only.</p>
      </div>

      <button type="button" onClick={() => setView({ level: 'search' })}
        className="flex w-full items-center gap-2 rounded-xl border border-ink/[0.06] bg-white px-4 py-3 text-left text-sm text-ink/50 shadow-card hover:bg-brand-50/50">
        <Search size={16} /> Search English or Oʻzbekcha…
      </button>

      <div className="flex gap-2" role="group" aria-label="Browse mode">
        <button type="button" className="flex-1 rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white shadow-sm">
          <BookOpen size={15} className="mr-1.5 inline" /> Topics
        </button>
        <button type="button" onClick={() => setView({ level: 'types' })}
          className="flex-1 rounded-xl bg-white py-2.5 text-sm font-semibold text-ink/70 ring-1 ring-ink/10 hover:bg-brand-50">
            <GraduationCap size={15} className="mr-1.5 inline" /> Word types
          </button>
          <button type="button" onClick={() => setView({ level: 'practice' })}
            className="flex-1 rounded-xl bg-white py-2.5 text-sm font-semibold text-ink/70 ring-1 ring-ink/10 hover:bg-brand-50">
            <GraduationCap size={15} className="mr-1.5 inline" /> Practice
          </button>
        </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {topics.map((t) => (
          <button key={t.slug} type="button" onClick={() => setView({ level: 'topic', slug: t.slug })}
            className="rounded-2xl border border-ink/[0.06] bg-white p-4 text-left shadow-card transition-colors hover:bg-brand-50/50">
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-brand-600" />
              <p className="font-display text-base font-bold text-ink">{t.name_en}</p>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-brand-700" lang="uz">{t.name_uz}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/50">{t.description}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/50" lang="uz">{t.description_uz}</p>
            <div className="mt-2 flex gap-3 text-[11px] font-semibold text-ink/40">
              <span>{t.subtopicCount} subtopics</span>
              <span>{t.entryCount} entries</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
