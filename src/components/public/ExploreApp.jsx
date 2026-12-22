import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, ClipboardCheck, Languages, BookMarked, Gamepad2,
  GraduationCap, TrendingUp, Award, Trophy, PawPrint, ArrowLeft, Sun, Moon, Globe,
  Lock, Star, Clock, CheckCircle2, Circle, Flame, ChevronRight, Search
} from 'lucide-react';
import { useTheme } from '../../lib/useTheme';
import { usePublicLang } from '../../lib/publicI18n';
import { demoStudent, demoLessons, demoHomework, demoVocab, demoDict, demoGames, demoTests, demoProgress, demoAchievements, demoRanking, demoPets } from './demoData';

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
    <div className="demo-badge mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-medium">
      <span className="inline-flex items-center gap-1.5 font-semibold"><Lock className="h-3.5 w-3.5" />{t('explore_badge')}</span>
    </div>
  );
}

function Card({ children, className = '' }) {
  return <div className={`pub-glass rounded-2xl p-4 sm:p-5 ${className}`}>{children}</div>;
}

function Stat({ label, value, icon: Icon }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-[color:var(--pub-muted)]">{label}</p>
          <p className="mt-1 font-display text-2xl font-bold text-[color:var(--pub-text)]">{value}</p>
        </div>
        <div className="rounded-xl bg-brand-500/10 p-2 text-brand-600"><Icon className="h-5 w-5" /></div>
      </div>
    </Card>
  );
}

function LockedAction({ t, label }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative inline-block">
      <button onClick={() => { setShow(true); setTimeout(() => setShow(false), 2200); }} className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">
        {label}
      </button>
      {show && <div className="absolute left-0 top-full z-20 mt-2 w-64 rounded-lg border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-3 text-xs text-[color:var(--pub-muted)] shadow-lg">{t('demo_locked')}</div>}
    </div>
  );
}

function DashboardView({ t }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Points" value={demoStudent.points.toLocaleString()} icon={Star} />
        <Stat label="Rank" value={`#${demoStudent.rank}`} icon={Trophy} />
        <Stat label="Attendance" value={`${demoStudent.attendance}%`} icon={CheckCircle2} />
        <Stat label="Streak" value={`${demoStudent.streak} days`} icon={Flame} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">Upcoming lessons</h3>
          <div className="mt-3 space-y-3">
            {demoLessons.slice(0, 2).map((l) => (
              <div key={l.id} className="flex items-center justify-between gap-3 rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50 p-3">
                <div>
                  <p className="text-sm font-medium text-[color:var(--pub-text)]">{l.title}</p>
                  <p className="text-xs text-[color:var(--pub-muted)]">{l.date} · {l.time}</p>
                </div>
                <span className="rounded-full bg-brand-500/10 px-2.5 py-1 text-[10px] font-semibold text-brand-600">{l.status}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">Weekly progress</h3>
          <div className="mt-4 flex h-32 items-end gap-2">
            {demoProgress.weekly.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-md bg-brand-500/70" style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-[color:var(--pub-muted)]"><span>Mon</span><span>Sun</span></div>
        </Card>
      </div>
    </div>
  );
}

function LessonsView() {
  return (
    <Card>
      <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">My Lessons</h3>
      <div className="mt-4 space-y-3">
        {demoLessons.map((l) => (
          <div key={l.id} className="flex flex-col gap-2 rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[color:var(--pub-text)]">{l.title}</p>
              <p className="text-xs text-[color:var(--pub-muted)]">{l.topic} · {l.date} · {l.time}</p>
            </div>
            <span className={`inline-flex w-fit rounded-full px-2.5 py-1 text-[10px] font-semibold ${l.status === 'completed' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-brand-500/10 text-brand-600'}`}>{l.status}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function HomeworkView({ t }) {
  const badge = (s) => s === 'checked' ? 'bg-emerald-500/10 text-emerald-700' : s === 'submitted' ? 'bg-sky-500/10 text-sky-700' : 'bg-amber-500/10 text-amber-700';
  return (
    <Card>
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">My Homework</h3>
        <span className="text-xs text-[color:var(--pub-muted)]">{demoHomework.length} items</span>
      </div>
      <div className="mt-4 space-y-3">
        {demoHomework.map((h) => (
          <div key={h.id} className="rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-[color:var(--pub-text)]">{h.title}</p>
                <p className="text-xs text-[color:var(--pub-muted)]">{h.subject} · Due {h.due}</p>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${badge(h.status)}`}>{h.status}{h.score ? ` · ${h.score}` : ''}</span>
            </div>
            {h.status === 'pending' && <div className="mt-3"><LockedAction t={t} label="Submit (demo)" /></div>}
          </div>
        ))}
      </div>
    </Card>
  );
}

function VocabView() {
  return (
    <Card>
      <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">My Vocabulary</h3>
      <div className="mt-4 space-y-3">
        {demoVocab.map((v) => (
          <div key={v.word} className="rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-sm font-semibold text-[color:var(--pub-text)]">{v.word}</p>
              <span className={`text-[10px] font-semibold ${v.mastered ? 'text-emerald-600' : 'text-amber-600'}`}>{v.mastered ? 'Mastered' : 'Learning'}</span>
            </div>
            <p className="mt-1 text-sm text-[color:var(--pub-muted)]">{v.meaning}</p>
            <p className="mt-2 text-xs italic text-[color:var(--pub-muted)]">“{v.example}”</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function DictView() {
  const [q, setQ] = useState('');
  const list = demoDict.filter((d) => d.word.toLowerCase().includes(q.toLowerCase()));
  return (
    <Card>
      <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">Dictionary</h3>
      <div className="mt-4 relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--pub-muted)]" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a word..." className="w-full rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/60 py-2.5 pl-9 pr-3 text-sm text-[color:var(--pub-text)] outline-none focus:border-brand-500" />
      </div>
      <div className="mt-4 space-y-3">
        {list.map((d) => (
          <div key={d.word} className="rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50 p-4">
            <div className="flex items-baseline gap-2"><p className="font-display text-sm font-semibold text-[color:var(--pub-text)]">{d.word}</p><span className="text-xs text-brand-600">{d.pos}</span></div>
            <p className="mt-1 text-sm text-[color:var(--pub-muted)]">{d.meaning}</p>
            <p className="mt-1 text-xs italic text-[color:var(--pub-muted)]">“{d.example}”</p>
          </div>
        ))}
        {list.length === 0 && <p className="text-sm text-[color:var(--pub-muted)]">No demo results. Try: curious, effort, practice.</p>}
      </div>
    </Card>
  );
}

function GamesView({ t }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {demoGames.map((g) => (
        <Card key={g.name}>
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${g.color}`}>{g.tag}</span>
          <h3 className="mt-3 font-display text-base font-semibold text-[color:var(--pub-text)]">{g.name}</h3>
          <p className="mt-1 text-sm text-[color:var(--pub-muted)]">{g.desc}</p>
          <div className="mt-4"><LockedAction t={t} label="Play (demo)" /></div>
        </Card>
      ))}
    </div>
  );
}

function TestsView({ t }) {
  return (
    <Card>
      <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">Online Tests</h3>
      <div className="mt-4 space-y-3">
        {demoTests.map((test) => (
          <div key={test.title} className="flex flex-col gap-3 rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[color:var(--pub-text)]">{test.title}</p>
              <p className="text-xs text-[color:var(--pub-muted)]">{test.questions} questions · {test.duration}</p>
            </div>
            <div className="flex items-center gap-3">
              {test.score && <span className="text-sm font-semibold text-emerald-600">{test.score}</span>}
              {test.status === 'available' ? <LockedAction t={t} label="Start (demo)" /> : <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">Completed</span>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ProgressView() {
  return (
    <div className="space-y-4">
      <Card>
        <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">Skill progress</h3>
        <div className="mt-4 space-y-4">
          {demoProgress.skills.map((s) => (
            <div key={s.label}>
              <div className="mb-1.5 flex justify-between text-sm"><span className="text-[color:var(--pub-text)]">{s.label}</span><span className="text-[color:var(--pub-muted)]">{s.value}%</span></div>
              <div className="h-2 rounded-full bg-[color:var(--pub-border)]"><div className="h-2 rounded-full bg-brand-500" style={{ width: `${s.value}%` }} /></div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">Monthly points</h3>
        <div className="mt-4 flex h-40 items-end gap-4">
          {demoProgress.months.map((m) => (
            <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-xs text-[color:var(--pub-muted)]">{m.points}</span>
              <div className="w-full rounded-t-lg bg-brand-500/70" style={{ height: `${(m.points / 700) * 100}%` }} />
              <span className="text-xs text-[color:var(--pub-muted)]">{m.month}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function AchievementsView() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {demoAchievements.map((a) => (
        <Card key={a.title} className={!a.earned ? 'opacity-70' : ''}>
          <div className="flex items-start justify-between gap-3">
            <div className="text-2xl">{a.icon}</div>
            {a.earned ? <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">Earned</span> : <span className="rounded-full bg-[color:var(--pub-border)] px-2 py-0.5 text-[10px] font-semibold text-[color:var(--pub-muted)]">Locked</span>}
          </div>
          <h3 className="mt-3 font-display text-sm font-semibold text-[color:var(--pub-text)]">{a.title}</h3>
          <p className="mt-1 text-xs leading-5 text-[color:var(--pub-muted)]">{a.desc}</p>
        </Card>
      ))}
    </div>
  );
}

function RankingView() {
  return (
    <Card>
      <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">My Ranking</h3>
      <p className="mt-1 text-xs text-[color:var(--pub-muted)]">Sample leaderboard — fictional data.</p>
      <div className="mt-4 space-y-2">
        {demoRanking.map((r) => (
          <div key={r.rank} className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${r.me ? 'border-brand-500/40 bg-brand-500/10' : 'border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50'}`}>
            <div className="flex items-center gap-3">
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${r.rank <= 3 ? 'bg-amber-500/15 text-amber-700' : 'bg-[color:var(--pub-border)] text-[color:var(--pub-muted)]'}`}>#{r.rank}</span>
              <div>
                <p className="text-sm font-medium text-[color:var(--pub-text)]">{r.name}</p>
                <p className="text-xs text-[color:var(--pub-muted)]">Group {r.group}</p>
              </div>
            </div>
            <p className="font-display text-sm font-semibold text-[color:var(--pub-text)]">{r.points.toLocaleString()} pts</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function PetsView({ t }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {demoPets.map((p) => (
        <Card key={p.name} className={!p.unlocked ? 'opacity-70' : ''}>
          <div className="text-4xl">{p.emoji}</div>
          <h3 className="mt-3 font-display text-base font-semibold text-[color:var(--pub-text)]">{p.name}</h3>
          <p className="text-xs text-[color:var(--pub-muted)]">{p.type}</p>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-[color:var(--pub-muted)]">{p.unlocked ? `Level ${p.level}` : 'Locked'}</span>
            <span className={p.unlocked ? 'text-emerald-600 font-medium' : 'text-[color:var(--pub-muted)]'}>{p.mood}</span>
          </div>
          {!p.unlocked && <p className="mt-3 text-[11px] text-[color:var(--pub-muted)]">{t('demo_locked')}</p>}
        </Card>
      ))}
    </div>
  );
}

export default function ExploreApp() {
  const { t, lang, toggleLang } = usePublicLang();
  const { isDark, toggle } = useTheme();
  const [active, setActive] = useState('dashboard');
  const [mobileNav, setMobileNav] = useState(false);
  const activeItem = sections.find((s) => s.id === active) || sections[0];

  const render = () => {
    switch (active) {
      case 'dashboard': return <DashboardView t={t} />;
      case 'lessons': return <LessonsView />;
      case 'homework': return <HomeworkView t={t} />;
      case 'vocab': return <VocabView />;
      case 'dictionary': return <DictView />;
      case 'games': return <GamesView t={t} />;
      case 'tests': return <TestsView t={t} />;
      case 'progress': return <ProgressView />;
      case 'achievements': return <AchievementsView />;
      case 'ranking': return <RankingView />;
      case 'pets': return <PetsView t={t} />;
      default: return <DashboardView t={t} />;
    }
  };

  return (
    <div className="min-h-screen bg-[color:var(--pub-bg)] text-[color:var(--pub-text)]">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-none border-r border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)]/60 backdrop-blur lg:block">
          <div className="flex h-16 items-center gap-2 border-b border-[color:var(--pub-border)] px-5">
            <Link to="/" className="inline-flex items-center gap-2 font-display font-bold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-sm text-white">D</span>
              <span>Dave <span className="text-brand-500">Academy</span></span>
            </Link>
          </div>
          <div className="p-3">
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--pub-muted)]">{t('explore_nav')}</p>
            <nav className="space-y-0.5">
              {sections.map((s) => {
                const Icon = s.icon;
                const on = s.id === active;
                return (
                  <button key={s.id} onClick={() => setActive(s.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${on ? 'bg-brand-500/12 text-brand-600 font-medium' : 'text-[color:var(--pub-muted)] hover:bg-[color:var(--pub-surface)] hover:text-[color:var(--pub-text)]'}`}>
                    <Icon className="h-4 w-4 flex-none" />
                    <span>{t(s.key)}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="mt-auto p-4">
            <Link to="/login" className="flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">
              {t('nav_login')} <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/85 px-4 backdrop-blur-xl sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <button onClick={() => setMobileNav((v) => !v)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[color:var(--pub-border)] lg:hidden" aria-label="Menu">
                <LayoutDashboard className="h-4 w-4" />
              </button>
              <Link to="/" className="inline-flex items-center gap-2 text-sm text-[color:var(--pub-muted)] hover:text-[color:var(--pub-text)]">
                <ArrowLeft className="h-4 w-4" /><span className="hidden sm:inline">{t('login_back')}</span>
              </Link>
              <span className="hidden sm:inline text-[color:var(--pub-border)]">|</span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-[color:var(--pub-text)]">{t(activeItem.key)}</p>
                <p className="truncate text-[10px] text-[color:var(--pub-muted)]">{t('demo_fictional')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface)] px-3 py-1.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/15 text-xs font-bold text-brand-600">S</div>
                <div className="leading-tight">
                  <p className="text-xs font-medium text-[color:var(--pub-text)]">{demoStudent.name}</p>
                  <p className="text-[10px] text-[color:var(--pub-muted)]">{demoStudent.group}</p>
                </div>
              </div>
              <button onClick={toggleLang} className="inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--pub-border)] px-2.5 py-2 text-xs font-semibold text-[color:var(--pub-muted)]" aria-label="Toggle language">
                <Globe className="h-4 w-4" /><span className="hidden sm:inline">{lang === 'en' ? 'UZ' : 'EN'}</span>
              </button>
              <button onClick={toggle} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[color:var(--pub-border)] text-[color:var(--pub-muted)]" aria-label="Toggle theme">
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </header>

          {/* Mobile nav drawer */}
          {mobileNav && (
            <div className="border-b border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] px-4 py-3 lg:hidden">
              <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                {sections.map((s) => {
                  const Icon = s.icon;
                  const on = s.id === active;
                  return (
                    <button key={s.id} onClick={() => { setActive(s.id); setMobileNav(false); }}
                      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs ${on ? 'bg-brand-500/12 text-brand-600 font-medium' : 'text-[color:var(--pub-muted)]'}`}>
                      <Icon className="h-3.5 w-3.5 flex-none" /> <span className="truncate">{t(s.key)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6">
            <div className="mx-auto max-w-6xl">
              <DemoBadge t={t} />
              <div className="mb-5">
                <h1 className="font-display text-2xl font-bold tracking-tight text-[color:var(--pub-text)]">{t(activeItem.key)}</h1>
                <p className="mt-1 text-sm text-[color:var(--pub-muted)]">{demoStudent.name} · {demoStudent.group} · <span className="text-brand-600">{t('demo_fictional')}</span></p>
              </div>
              {render()}
              <div className="mt-8 pub-glass rounded-2xl p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-[color:var(--pub-text)]">Ready for the real experience?</p>
                  <p className="text-xs text-[color:var(--pub-muted)]">Enrolled students can log in to access their real lessons, progress, and rewards.</p>
                </div>
                <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">
                  {t('nav_login')} <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
