import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, ClipboardCheck, Languages, BookMarked, Gamepad2,
  GraduationCap, TrendingUp, Award, Trophy, PawPrint, ArrowLeft, Sun, Moon, Globe,
  Lock, Star, CheckCircle2, Flame, ChevronRight, Search, RotateCcw, Send, CalendarClock, Target
} from 'lucide-react';
import { useTheme } from '../../lib/useTheme';
import { usePublicLang } from '../../lib/publicI18n';
import { demoStudent, demoLessons, demoHomework, demoVocab, demoDict, demoGames, demoTests, demoProgress, demoAchievements, demoRanking, demoPets } from './demoData';
import Panel from './ref/Panel';
import StatCard from './ref/StatCard';
import SectionLabel from './ref/SectionLabel';
import DashboardHero from './ref/DashboardHero';

const sections = [
  { id: 'dashboard', icon: LayoutDashboard, key: 'demo_dashboard' },
  { id: 'lessons', icon: BookOpen, key: 'demo_lessons' },
  { id: 'homework', icon: ClipboardCheck, key: 'demo_homework' },
  { id: 'vocab', icon: Languages, key: 'demo_vocab' },
  { id: 'dictionary', icon: BookMarked, key: 'demo_dict' },
  { id: 'games', icon: Gamepad2, key: 'demo_games' },
  { id: 'tests', icon: GraduationCap, key: 'demo_tests' },
  { id: 'progress', icon: TrendingUp, key: 'demo_progress' },
  { id: 'achievements', icon: Award, key: 'demo_achievements' },
  { id: 'ranking', icon: Trophy, key: 'demo_ranking' },
  { id: 'pets', icon: PawPrint, key: 'demo_pets' },
];

function DemoBadge({ t }) {
  return (
    <div className="demo-badge mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-2.5 text-xs">
      <span className="inline-flex items-center gap-1.5 font-semibold"><Lock className="h-3.5 w-3.5" />{t('explore_badge')}</span>
    </div>
  );
}
function Card({ children, className = '' }) {
  return <div className={`rounded-xl border border-ink/[0.06] bg-white p-4 shadow-card sm:p-5 ${className}`}>{children}</div>;
}
function Notice({ children }) { return <div className="mt-3 rounded-xl border border-ink/[0.08] bg-paper/70 px-3 py-2.5 text-xs text-ink/55">{children}</div>; }
function StatusPill({ tone = 'neutral', children }) {
  const tones = {
    good: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
    watch: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
    attention: 'bg-rose-500/10 text-rose-700 border-rose-500/20',
    neutral: 'bg-brand-500/10 text-brand-600 border-brand-500/20',
  };
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold ${tones[tone] || tones.neutral}`}>{children}</span>;
}

function DashboardView({ t, go }) {
  const mastery = [
    { label: 'Vocabulary', value: 82, tone: 'good', note: 'On track' },
    { label: 'Grammar', value: 68, tone: 'watch', note: 'Practice more' },
    { label: 'Speaking', value: 74, tone: 'good', note: 'Good progress' },
  ];
  return (
    <div className="space-y-6">
      <DashboardHero
        name={demoStudent.name.split(' ')[0]}
        summary="Your learning progress is looking great this week. Keep the momentum going."
        level={demoStudent.level}
        right={<span className="inline-flex items-center rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-700">Demo preview</span>}
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Points" value={demoStudent.points.toLocaleString()} icon={Star} tone="brand" hint="Fictional demo total" />
        <StatCard label="Ranking" value={`#${demoStudent.rank}`} icon={Trophy} tone="warning" hint="Sample class position" />
        <StatCard label="Attendance" value={`${demoStudent.attendance}%`} icon={CheckCircle2} tone="success" hint="This month" />
        <StatCard label="Learning streak" value={`${demoStudent.streak} days`} icon={Flame} tone="info" hint="Keep it going" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Next step" icon={Target} action={<StatusPill tone="good">On track</StatusPill>}>
          <p className="font-display text-lg font-semibold text-ink">Keep your momentum going</p>
          <p className="mt-1 text-sm text-ink/60">Youâ€™re doing well. Complete todayâ€™s vocabulary practice and review one grammar lesson.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => go('vocab')} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Practice vocabulary <ChevronRight className="h-4 w-4" /></button>
            <button onClick={() => go('lessons')} className="inline-flex items-center gap-2 rounded-lg border border-ink/10 px-4 py-2.5 text-sm font-medium text-ink/70 hover:bg-ink/[0.03]">View lessons</button>
          </div>
        </Panel>

        <Panel title="Upcoming lesson" icon={CalendarClock} action={<StatusPill tone="neutral">Today</StatusPill>}>
          <div className="rounded-xl border border-ink/[0.06] bg-paper/60 p-4">
            <p className="text-sm font-semibold text-ink">{demoLessons[0].title}</p>
            <p className="mt-1 text-xs text-ink/50">{demoLessons[0].date} Â· {demoLessons[0].time} Â· {demoLessons[0].topic}</p>
            <button onClick={() => go('lessons')} className="mt-3 text-sm font-medium text-brand-600 hover:text-brand-700">Open lessons â†’</button>
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Lesson mastery" icon={TrendingUp} action={<span className="text-xs text-ink/40">Demo overview</span>}>
          <div className="space-y-4">
            {mastery.map((m) => (
              <div key={m.label}>
                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-ink">{m.label}</span>
                  <div className="flex items-center gap-2"><span className="text-ink/50">{m.value}%</span><StatusPill tone={m.tone}>{m.note}</StatusPill></div>
                </div>
                <div className="h-2 rounded-full bg-ink/[0.06]"><div className="h-2 rounded-full bg-brand-500" style={{ width: `${m.value}%` }} /></div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Weekly progress" icon={TrendingUp}>
          <div className="flex h-36 items-end gap-2">{demoProgress.weekly.map((h, i) => <div key={i} className="flex-1 rounded-t-md bg-brand-500" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }} />)}</div>
          <div className="mt-2 flex justify-between text-[10px] text-ink/40"><span>Mon</span><span>Sun</span></div>
        </Panel>
      </div>

      <div>
        <SectionLabel>Quick explore</SectionLabel>
        <Panel title="Explore demo sections" icon={LayoutDashboard}>
          <div className="flex flex-wrap gap-2">
            {[['lessons','Lessons'],['homework','Homework'],['vocab','Vocabulary'],['games','Game'],['tests','Quiz'],['pets','Pets']].map(([id,label]) => (
              <button key={id} onClick={() => go(id)} className="rounded-lg border border-ink/10 bg-paper/50 px-3.5 py-2 text-xs font-medium text-ink/70 hover:border-brand-500/30 hover:bg-brand-50">{label}</button>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function LessonsView() {
  const [sel, setSel] = useState(demoLessons[0]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h3 className="font-display text-base font-semibold text-ink">My Lessons</h3>
        <div className="mt-4 space-y-3">
          {demoLessons.map((l) => (
            <button key={l.id} onClick={() => setSel(l)} className={`w-full rounded-xl border p-4 text-left ${sel.id===l.id ? 'border-brand-500/40 bg-brand-500/10' : 'border-ink/[0.08] bg-paper/50'}`}>
              <div className="flex items-start justify-between gap-2"><div><p className="text-sm font-medium text-ink">{l.title}</p><p className="text-xs text-ink/55">{l.topic} Â· {l.date} Â· {l.time}</p></div><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${l.status === 'completed' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-brand-500/10 text-brand-600'}`}>{l.status}</span></div>
            </button>
          ))}
        </div>
      </Card>
      <Card>
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Lesson preview</p>
        <h3 className="mt-2 font-display text-lg font-semibold text-ink">{sel.title}</h3>
        <p className="mt-1 text-sm text-ink/55">{sel.topic} Â· {sel.date} Â· {sel.time}</p>
        <div className="mt-4 space-y-2">
          {['Warm-up discussion', 'Key vocabulary & examples', 'Guided practice', 'Mini speaking task'].map((item, i) => (
            <div key={item} className="flex items-center gap-3 rounded-lg border border-ink/[0.08] bg-paper/50 px-3 py-2 text-sm text-ink/55"><span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-500/10 text-[10px] font-semibold text-brand-600">{i+1}</span>{item}</div>
          ))}
        </div>
        <Notice>This is a sample lesson preview. Real lesson materials are available to enrolled students.</Notice>
      </Card>
    </div>
  );
}

function HomeworkView() {
  const [items, setItems] = useState(demoHomework);
  const [selected, setSelected] = useState(demoHomework[0]);
  const [draft, setDraft] = useState('');
  const [msg, setMsg] = useState('');
  const submitDemo = () => {
    setItems((prev) => prev.map((h) => h.id === selected.id ? { ...h, status: 'submitted', draft } : h));
    setSelected((s) => ({ ...s, status: 'submitted', draft }));
    setMsg('Demo submission saved locally (not sent to the academy).');
    setTimeout(() => setMsg(''), 2500);
  };
  const badge = (s) => s === 'checked' ? 'bg-emerald-500/10 text-emerald-700' : s === 'submitted' ? 'bg-sky-500/10 text-sky-700' : 'bg-amber-500/10 text-amber-700';
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h3 className="font-display text-base font-semibold text-ink">My Homework</h3>
        <div className="mt-4 space-y-3">
          {items.map((h) => (
            <button key={h.id} onClick={() => { setSelected(h); setDraft(h.draft || ''); setMsg(''); }} className={`w-full rounded-xl border p-4 text-left ${selected.id===h.id ? 'border-brand-500/40 bg-brand-500/10' : 'border-ink/[0.08] bg-paper/50'}`}>
              <div className="flex items-start justify-between gap-2"><div><p className="text-sm font-medium text-ink">{h.title}</p><p className="text-xs text-ink/55">{h.subject} Â· Due {h.due}</p></div><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${badge(h.status)}`}>{h.status}{h.score ? ` Â· ${h.score}` : ''}</span></div>
            </button>
          ))}
        </div>
      </Card>
      <Card>
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Homework preview</p>
        <h3 className="mt-2 font-display text-lg font-semibold text-ink">{selected.title}</h3>
        <p className="mt-1 text-sm text-ink/55">{selected.subject} Â· Due {selected.due}</p>
        <div className="mt-4 rounded-xl border border-ink/[0.08] bg-paper/50 p-4 text-sm text-ink/55">
          {selected.id === 1 && 'Complete workbook exercises on page 42â€“43. Focus on present perfect forms.'}
          {selected.id === 2 && 'Write 5â€“7 sentences about your city. Use at least 3 new vocabulary words.'}
          {selected.id === 3 && 'Learn 10 new words and use each one in a sentence.'}
        </div>
        {selected.status === 'pending' ? (
          <div className="mt-4">
            <label className="text-xs font-medium text-ink/55">Demo answer (local only)</label>
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={4} className="mt-1 w-full rounded-xl border border-ink/[0.08] bg-paper/60 p-3 text-sm text-ink outline-none focus:border-brand-500" placeholder="Type a sample answer..." />
            <button onClick={submitDemo} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"><Send className="h-4 w-4" />Simulate submit</button>
          </div>
        ) : (
          <Notice>{selected.status === 'checked' ? `Checked by teacher (sample). Score: ${selected.score}.` : 'Demo submission saved locally. Real submissions are available to enrolled students.'}</Notice>
        )}
        {msg && <p className="mt-3 text-xs text-emerald-600">{msg}</p>}
      </Card>
    </div>
  );
}

function VocabView() {
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);
  const [known, setKnown] = useState({});
  const card = demoVocab[index];
  const mark = (v) => { setKnown((p) => ({ ...p, [card.word]: v })); setShow(false); setIndex((i) => (i + 1) % demoVocab.length); };
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <div className="flex items-center justify-between"><h3 className="font-display text-base font-semibold text-ink">Vocabulary practice</h3><span className="text-xs text-ink/55">{index+1}/{demoVocab.length}</span></div>
        <div className="mt-4 rounded-2xl border border-ink/[0.08] bg-paper/60 p-6 text-center min-h-[180px] flex flex-col justify-center">
          <p className="font-display text-2xl font-bold text-ink">{card.word}</p>
          {show ? (
            <>
              <p className="mt-3 text-sm text-ink/55">{card.meaning}</p>
              <p className="mt-2 text-xs italic text-ink/55">â€œ{card.example}â€</p>
            </>
          ) : <p className="mt-3 text-sm text-ink/55">Try to recall the meaning, then reveal it.</p>}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => setShow((v) => !v)} className="rounded-lg border border-ink/[0.08] px-4 py-2 text-sm font-medium text-ink">{show ? 'Hide' : 'Reveal meaning'}</button>
          <button onClick={() => mark(true)} className="rounded-lg bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-700">I knew it</button>
          <button onClick={() => mark(false)} className="rounded-lg bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-700">Study again</button>
        </div>
        <Notice>Demo flashcards â€” progress is local only and not saved to any account.</Notice>
      </Card>
      <Card>
        <h3 className="font-display text-base font-semibold text-ink">Word list</h3>
        <div className="mt-4 space-y-3">
          {demoVocab.map((v) => (
            <div key={v.word} className="rounded-xl border border-ink/[0.08] bg-paper/50 p-3">
              <div className="flex items-center justify-between gap-2"><p className="font-display text-sm font-semibold text-ink">{v.word}</p><span className={`text-[10px] font-semibold ${known[v.word] === true ? 'text-emerald-600' : known[v.word] === false ? 'text-amber-600' : v.mastered ? 'text-emerald-600' : 'text-ink/55'}`}>{known[v.word] === true ? 'Practiced' : known[v.word] === false ? 'Review' : v.mastered ? 'Mastered' : 'Learning'}</span></div>
              <p className="mt-1 text-xs text-ink/55">{v.meaning}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function DictView() {
  const [q, setQ] = useState('');
  const list = demoDict.filter((d) => d.word.toLowerCase().includes(q.toLowerCase()) || d.meaning.toLowerCase().includes(q.toLowerCase()));
  return (
    <Card>
      <h3 className="font-display text-base font-semibold text-ink">Dictionary</h3>
      <p className="mt-1 text-xs text-ink/55">Search the sample dictionary (fictional demo data).</p>
      <div className="mt-4 relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/55" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: curious, effort, practice..." className="w-full rounded-xl border border-ink/[0.08] bg-paper/60 py-2.5 pl-9 pr-3 text-sm text-ink outline-none focus:border-brand-500" />
      </div>
      <div className="mt-4 space-y-3">
        {list.map((d) => (
          <div key={d.word} className="rounded-xl border border-ink/[0.08] bg-paper/50 p-4">
            <div className="flex items-baseline gap-2"><p className="font-display text-sm font-semibold text-ink">{d.word}</p><span className="text-xs text-brand-600">{d.pos}</span></div>
            <p className="mt-1 text-sm text-ink/55">{d.meaning}</p>
            <p className="mt-1 text-xs italic text-ink/55">â€œ{d.example}â€</p>
          </div>
        ))}
        {list.length === 0 && <p className="text-sm text-ink/55">No demo result. This preview searches only sample words.</p>}
      </div>
    </Card>
  );
}

const quizQuestions = [
  { q: 'Choose the correct sentence.', options: ['She go to school every day.', 'She goes to school every day.', 'She going to school every day.'], a: 1 },
  { q: 'â€œAchieveâ€ meansâ€¦', options: ['to forget something', 'to succeed in doing something', 'to buy something'], a: 1 },
  { q: 'I have ___ this movie before.', options: ['see', 'saw', 'seen'], a: 2 },
];

function GamesView() {
  const pairs = useMemo(() => ([{ word: 'achieve', meaning: 'succeed' }, { word: 'curious', meaning: 'wanting to know' }, { word: 'improve', meaning: 'get better' }]), []);
  const [pick, setPick] = useState(null);
  const [matched, setMatched] = useState([]);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');
  const meanings = useMemo(() => ['wanting to know', 'get better', 'succeed'], []);
  const chooseWord = (w) => { setPick(w); setMsg('Now choose the meaning.'); };
  const chooseMeaning = (m) => {
    if (!pick) return;
    const pair = pairs.find((p) => p.word === pick);
    if (pair && pair.meaning === m) { setMatched((x) => [...x, pick]); setScore((s) => s + 10); setMsg('Correct!'); }
    else setMsg('Not quite â€” try again.');
    setPick(null);
  };
  const reset = () => { setPick(null); setMatched([]); setScore(0); setMsg(''); };
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <div className="flex items-center justify-between gap-3"><div><h3 className="font-display text-base font-semibold text-ink">Word Match (playable demo)</h3><p className="text-xs text-ink/55">Match the word to its meaning.</p></div><div className="rounded-lg bg-brand-500/10 px-3 py-1 text-sm font-semibold text-brand-600">{score} pts</div></div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="space-y-2">{pairs.map((p) => (
            <button key={p.word} disabled={matched.includes(p.word)} onClick={() => chooseWord(p.word)} className={`w-full rounded-xl border px-3 py-3 text-sm font-medium ${matched.includes(p.word) ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700' : pick===p.word ? 'border-brand-500/40 bg-brand-500/10 text-brand-600' : 'border-ink/[0.08] text-ink'}`}>{p.word}</button>
          ))}</div>
          <div className="space-y-2">{meanings.map((m) => (
            <button key={m} onClick={() => chooseMeaning(m)} className="w-full rounded-xl border border-ink/[0.08] bg-paper/50 px-3 py-3 text-sm text-ink/55 hover:border-brand-500/30">{m}</button>
          ))}</div>
        </div>
        <div className="mt-4 flex items-center gap-3"><button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-ink/[0.08] px-3 py-2 text-xs font-medium text-ink/55"><RotateCcw className="h-3.5 w-3.5" />Reset</button><span className="text-xs text-ink/55">{msg || (matched.length===pairs.length ? 'All matched! Demo complete.' : 'Select a word, then its meaning.')}</span></div>
      </Card>
      <Card>
        <h3 className="font-display text-base font-semibold text-ink">Other learning games</h3>
        <div className="mt-4 space-y-3">{demoGames.slice(1).map((g) => (
          <div key={g.name} className="rounded-xl border border-ink/[0.08] bg-paper/50 p-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${g.color}`}>{g.tag}</span><p className="mt-2 text-sm font-semibold text-ink">{g.name}</p><p className="text-xs text-ink/55">{g.desc}</p><p className="mt-2 text-[11px] text-brand-600">Available in the full platform for enrolled students.</p></div>
        ))}</div>
      </Card>
    </div>
  );
}

function TestsView() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const submit = () => {
    let correct = 0;
    quizQuestions.forEach((q, i) => { if (answers[i] === q.a) correct++; });
    setResult({ correct, total: quizQuestions.length });
  };
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h3 className="font-display text-base font-semibold text-ink">Sample assessment (interactive demo)</h3>
        <div className="mt-4 space-y-4">
          {quizQuestions.map((q, qi) => (
            <div key={qi} className="rounded-xl border border-ink/[0.08] bg-paper/50 p-4">
              <p className="text-sm font-medium text-ink">{qi+1}. {q.q}</p>
              <div className="mt-3 space-y-2">
                {q.options.map((opt, oi) => (
                  <label key={oi} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${answers[qi]===oi ? 'border-brand-500/40 bg-brand-500/10 text-ink' : 'border-ink/[0.08] text-ink/55'}`}>
                    <input type="radio" name={`q${qi}`} checked={answers[qi]===oi} onChange={() => setAnswers((p) => ({ ...p, [qi]: oi }))} />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button onClick={submit} className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">Check result (demo)</button>
          <button onClick={() => { setAnswers({}); setResult(null); }} className="text-sm text-ink/55 hover:text-ink">Reset</button>
        </div>
        {result && <Notice>Demo result: {result.correct}/{result.total} correct. Real tests are taken inside the student platform.</Notice>}
      </Card>
      <Card>
        <h3 className="font-display text-base font-semibold text-ink">Online Tests</h3>
        <div className="mt-4 space-y-3">{demoTests.map((test) => (
          <div key={test.title} className="flex flex-col gap-2 rounded-xl border border-ink/[0.08] bg-paper/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-sm font-medium text-ink">{test.title}</p><p className="text-xs text-ink/55">{test.questions} questions Â· {test.duration}</p></div>
            {test.score ? <span className="text-sm font-semibold text-emerald-600">{test.score}</span> : <span className="rounded-full bg-brand-500/10 px-2.5 py-1 text-[10px] font-semibold text-brand-600">Available in platform</span>}
          </div>
        ))}</div>
      </Card>
    </div>
  );
}

function ProgressView() {
  const [view, setView] = useState('skills');
  return (
    <div className="space-y-4">
      <div className="flex gap-2"><button onClick={() => setView('skills')} className={`rounded-lg px-3 py-2 text-sm font-medium ${view==='skills' ? 'bg-brand-500/12 text-brand-600' : 'border border-ink/[0.08] text-ink/55'}`}>Skills</button><button onClick={() => setView('months')} className={`rounded-lg px-3 py-2 text-sm font-medium ${view==='months' ? 'bg-brand-500/12 text-brand-600' : 'border border-ink/[0.08] text-ink/55'}`}>Monthly points</button></div>
      {view === 'skills' ? (
        <Card><h3 className="font-display text-base font-semibold text-ink">Skill progress</h3><div className="mt-4 space-y-4">{demoProgress.skills.map((s) => (<div key={s.label}><div className="mb-1.5 flex justify-between text-sm"><span className="text-ink">{s.label}</span><span className="text-ink/55">{s.value}%</span></div><div className="h-2 rounded-full bg-[color:var(--pub-border)]"><div className="h-2 rounded-full bg-brand-500" style={{ width: `${s.value}%` }} /></div></div>))}</div><Notice>Sample progress visualization. Real progress is calculated from actual student activity.</Notice></Card>
      ) : (
        <Card><h3 className="font-display text-base font-semibold text-ink">Monthly points</h3><div className="mt-4 flex h-40 items-end gap-4">{demoProgress.months.map((m) => (<div key={m.month} className="flex flex-1 flex-col items-center gap-2"><span className="text-xs text-ink/55">{m.points}</span><div className="w-full rounded-t-lg bg-brand-500/70" style={{ height: `${(m.points / 700) * 100}%` }} /><span className="text-xs text-ink/55">{m.month}</span></div>))}</div></Card>
      )}
    </div>
  );
}

function AchievementsView() {
  const [selected, setSelected] = useState(demoAchievements[0]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h3 className="font-display text-base font-semibold text-ink">Achievements</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">{demoAchievements.map((a) => (
          <button key={a.title} onClick={() => setSelected(a)} className={`rounded-xl border p-4 text-left ${selected.title===a.title ? 'border-brand-500/40 bg-brand-500/10' : 'border-ink/[0.08] bg-paper/50'} ${!a.earned ? 'opacity-75' : ''}`}>
            <div className="flex items-start justify-between gap-2"><span className="text-2xl">{a.icon}</span>{a.earned ? <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">Earned</span> : <span className="rounded-full bg-[color:var(--pub-border)] px-2 py-0.5 text-[10px] font-semibold text-ink/55">Locked</span>}</div>
            <p className="mt-2 font-display text-sm font-semibold text-ink">{a.title}</p>
          </button>
        ))}</div>
      </Card>
      <Card>
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Achievement detail</p>
        <div className="mt-4 text-4xl">{selected.icon}</div>
        <h3 className="mt-3 font-display text-xl font-semibold text-ink">{selected.title}</h3>
        <p className="mt-2 text-sm text-ink/55">{selected.desc}</p>
        <p className="mt-4 text-sm font-medium text-ink">{selected.earned ? 'Status: earned in this demo profile.' : 'Status: locked in this demo profile â€” a goal to work toward.'}</p>
        <Notice>Fictional achievements for demonstration only.</Notice>
      </Card>
    </div>
  );
}

function RankingView() {
  const [view, setView] = useState('all');
  const rows = view === 'top' ? demoRanking.slice(0,3) : demoRanking;
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-display text-base font-semibold text-ink">My Ranking</h3><p className="mt-1 text-xs text-ink/55">Sample leaderboard â€” fictional data.</p></div>
        <div className="flex gap-2"><button onClick={() => setView('all')} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${view==='all'?'bg-brand-500/12 text-brand-600':'border border-ink/[0.08] text-ink/55'}`}>All</button><button onClick={() => setView('top')} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${view==='top'?'bg-brand-500/12 text-brand-600':'border border-ink/[0.08] text-ink/55'}`}>Top 3</button></div>
      </div>
      <div className="mt-4 space-y-2">{rows.map((r) => (
        <div key={r.rank} className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${r.me ? 'border-brand-500/40 bg-brand-500/10' : 'border-ink/[0.08] bg-paper/50'}`}>
          <div className="flex items-center gap-3"><span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${r.rank <= 3 ? 'bg-amber-500/15 text-amber-700' : 'bg-[color:var(--pub-border)] text-ink/55'}`}>#{r.rank}</span><div><p className="text-sm font-medium text-ink">{r.name}</p><p className="text-xs text-ink/55">Group {r.group}</p></div></div>
          <p className="font-display text-sm font-semibold text-ink">{r.points.toLocaleString()} pts</p>
        </div>
      ))}</div>
      <Notice>Rankings motivate students in the real platform. This is a fictional demo.</Notice>
    </Card>
  );
}

function PetsView() {
  const [pets, setPets] = useState(demoPets);
  const [msg, setMsg] = useState('');
  const act = (name, action) => {
    setPets((prev) => prev.map((p) => {
      if (p.name !== name || !p.unlocked) return p;
      if (action === 'feed') return { ...p, mood: 'Happy', level: Math.min(5, p.level + 1) };
      return { ...p, mood: 'Playful' };
    }));
    setMsg(`${action === 'feed' ? 'Fed' : 'Played with'} ${name} (demo only).`);
    setTimeout(() => setMsg(''), 1800);
  };
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{pets.map((p) => (
        <Card key={p.name} className={!p.unlocked ? 'opacity-75' : ''}>
          <div className="text-4xl">{p.emoji}</div>
          <h3 className="mt-3 font-display text-base font-semibold text-ink">{p.name}</h3>
          <p className="text-xs text-ink/55">{p.type}</p>
          <div className="mt-3 flex items-center justify-between text-xs"><span className="text-ink/55">{p.unlocked ? `Level ${p.level}` : 'Locked'}</span><span className={p.unlocked ? 'text-emerald-600 font-medium' : 'text-ink/55'}>{p.mood}</span></div>
          {p.unlocked ? (
            <div className="mt-4 flex gap-2"><button onClick={() => act(p.name,'feed')} className="rounded-lg bg-brand-500/10 px-3 py-1.5 text-xs font-medium text-brand-600">Feed</button><button onClick={() => act(p.name,'play')} className="rounded-lg border border-ink/[0.08] px-3 py-1.5 text-xs font-medium text-ink/55">Play</button></div>
          ) : <p className="mt-4 text-[11px] text-ink/55">Locked in demo. Real pets are earned by students.</p>}
        </Card>
      ))}</div>
      {msg && <p className="mt-4 text-xs text-emerald-600">{msg}</p>}
      <Notice>Pet interactions are local demo simulations. No real rewards or records are changed.</Notice>
    </div>
  );
}

export default function ExploreApp() {
  const { t, lang, toggleLang } = usePublicLang();
  const { isDark, toggle } = useTheme();
  const [active, setActive] = useState('dashboard');
  const [mobileNav, setMobileNav] = useState(false);
  const activeItem = sections.find((s) => s.id === active) || sections[0];
  const go = (id) => { setActive(id); setMobileNav(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const render = () => {
    switch (active) {
      case 'dashboard': return <DashboardView t={t} go={go} />;
      case 'lessons': return <LessonsView />;
      case 'homework': return <HomeworkView />;
      case 'vocab': return <VocabView />;
      case 'dictionary': return <DictView />;
      case 'games': return <GamesView />;
      case 'tests': return <TestsView />;
      case 'progress': return <ProgressView />;
      case 'achievements': return <AchievementsView />;
      case 'ranking': return <RankingView />;
      case 'pets': return <PetsView />;
      default: return <DashboardView t={t} go={go} />;
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 flex-none flex-col bg-brand-600 text-white lg:flex">
          <div className="flex items-center gap-2 px-6 py-6">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white/15">
              <span className="font-display text-sm font-bold">D</span>
            </div>
            <div>
              <p className="font-display text-sm font-bold leading-tight">Dave</p>
              <p className="text-xs text-white/60">Academy</p>
            </div>
          </div>
          <div className="px-3 pb-2">
            <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wide text-white/40">{t('explore_nav')}</p>
            <nav className="space-y-1">{sections.map((s) => { const Icon = s.icon; const on = s.id === active; return (
              <button key={s.id} onClick={() => go(s.id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${on ? 'bg-white text-brand-700' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}>
                <Icon className="h-4 w-4 flex-none" /><span>{t(s.key)}</span>
              </button>
            ); })}</nav>
          </div>
          <div className="mt-auto p-4">
            <div className="mb-3 rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
              <p className="text-xs font-medium text-white/90">{demoStudent.name}</p>
              <p className="text-[11px] text-white/55">{demoStudent.group} Â· Demo</p>
            </div>
            <Link to="/login" className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-white/90">{t('nav_login')} <ChevronRight className="h-4 w-4" /></Link>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-ink/[0.08] bg-paper/82 px-4 backdrop-blur-xl sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button onClick={() => setMobileNav((v) => !v)} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/[0.08] bg-white lg:hidden" aria-label="Menu"><LayoutDashboard className="h-4 w-4" /></button>
              <Link to="/" className="inline-flex items-center gap-2 text-sm text-ink/55 hover:text-ink"><ArrowLeft className="h-4 w-4" /><span className="hidden sm:inline">{t('login_back')}</span></Link>
              <span className="hidden text-[color:var(--pub-border)] sm:inline">/</span>
              <div className="min-w-0"><p className="truncate font-display text-sm font-semibold text-ink">{t(activeItem.key)}</p><p className="truncate text-[10px] text-ink/55">{t('demo_fictional')}</p></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-xl border border-ink/[0.08] bg-white px-3 py-1.5 sm:flex"><div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/12 text-xs font-bold text-brand-600">S</div><div className="leading-tight"><p className="text-xs font-medium text-ink">{demoStudent.name}</p><p className="text-[10px] text-ink/55">{demoStudent.group}</p></div></div>
              <button onClick={toggleLang} className="inline-flex items-center gap-1.5 rounded-xl border border-ink/[0.08] bg-white px-2.5 py-2 text-xs font-semibold text-ink/55" aria-label="Toggle language"><Globe className="h-4 w-4" /><span className="hidden sm:inline">{lang === 'en' ? 'UZ' : 'EN'}</span></button>
              <button onClick={toggle} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/[0.08] bg-white text-ink/55" aria-label="Toggle theme">{isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
            </div>
          </header>

          {mobileNav && (
            <div className="border-b border-ink/[0.08] bg-white px-4 py-3 lg:hidden">
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">{sections.map((s) => { const Icon = s.icon; const on = s.id === active; return (
                <button key={s.id} onClick={() => go(s.id)} className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-xs ${on ? 'bg-brand-500/10 text-brand-600 font-semibold ring-1 ring-brand-500/20' : 'text-ink/55 bg-paper/50'}`}><Icon className="h-3.5 w-3.5 flex-none" /> <span className="truncate">{t(s.key)}</span></button>
              ); })}</div>
            </div>
          )}

          <main className="flex-1 px-4 py-5 sm:px-6 sm:py-7">
            <div className="mx-auto max-w-6xl">
              <DemoBadge t={t} />
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-ink/55">{demoStudent.group} Â· Demo student</p>
                  <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t(activeItem.key)}</h1>
                  <p className="mt-1.5 text-sm text-ink/55">{demoStudent.name} Â· <span className="text-brand-600">{t('demo_fictional')}</span></p>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-ink/[0.08] bg-white px-4 py-3 shadow-sm">
                  <div><p className="text-[10px] uppercase tracking-wide text-ink/55">Demo points</p><p className="font-display text-lg font-bold text-ink">{demoStudent.points.toLocaleString()}</p></div>
                  <div className="mx-2 h-8 w-px bg-[color:var(--pub-border)]" />
                  <div><p className="text-[10px] uppercase tracking-wide text-ink/55">Rank</p><p className="font-display text-lg font-bold text-brand-600">#{demoStudent.rank}</p></div>
                </div>
              </div>
              {render()}
              <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div><p className="text-sm font-semibold text-ink">Ready for the real experience?</p><p className="text-xs text-ink/55">Enrolled students can log in to access their real lessons, progress, and rewards.</p></div>
                <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">{t('nav_login')} <ChevronRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

