import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, ClipboardCheck, Languages, BookMarked, Gamepad2,
  GraduationCap, TrendingUp, Award, Trophy, PawPrint, CheckCircle2,
  Sparkles, Users, ShieldCheck, BarChart3, Star
} from 'lucide-react';
import PublicLayout from './PublicLayout';
import { usePublicLang } from '../../lib/publicI18n';

function Section({ id, className = '', children }) {
  return <section id={id} className={`px-4 py-16 sm:px-6 sm:py-20 ${className}`}>{children}</section>;
}

function Container({ children, className = '' }) {
  return <div className={`mx-auto max-w-7xl ${className}`}>{children}</div>;
}

function Eyebrow({ children }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-500">{children}</p>;
}

function SectionTitle({ title, sub, center }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className="font-display text-2xl font-bold tracking-tight text-[color:var(--pub-text)] sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-base leading-7 text-[color:var(--pub-muted)]">{sub}</p>}
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="group rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)]">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-[#3D5CE6] ring-1 ring-brand-500/10">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[color:var(--pub-muted)]">{desc}</p>
    </div>
  );
}

function PreviewMock() {
  const bars = [40, 65, 55, 80, 72, 90, 78];
  return (
    <div className="overflow-hidden rounded-[28px] border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] shadow-[0_20px_60px_rgba(15,23,42,0.12)]" aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/70 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 text-[11px] text-[color:var(--pub-muted)]">Dave English Academy â€” Student Platform</span>
      </div>
      <div className="grid grid-cols-[88px_1fr]">
        <div className="hidden sm:block bg-[#202D50] p-3 text-white/70">
          <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 text-sm font-bold text-white">D</div>
          {['Home','Lessons','Homework','Progress'].map((x,i)=>(
            <div key={x} className={`mb-1 rounded-lg px-2 py-2 text-[10px] ${i===0?'bg-white text-[#202D50] font-semibold':'text-white/65'}`}>{x}</div>
          ))}
        </div>
        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-[color:var(--pub-muted)]">Good afternoon</p>
              <p className="font-display text-lg font-bold text-[color:var(--pub-text)]">Welcome back, Sara</p>
              <p className="mt-1 text-xs text-[color:var(--pub-muted)]">Your learning progress is looking great this week.</p>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">Live preview</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[{ l: 'Points', v: '1,240' },{ l: 'Attendance', v: '96%' },{ l: 'Rank', v: '#3' }].map((s) => (
              <div key={s.l} className="relative overflow-hidden rounded-xl border border-[color:var(--pub-border)] bg-white p-3">
                <span className="absolute left-0 top-0 h-full w-1 bg-brand-500" />
                <p className="text-[10px] uppercase tracking-wide text-[color:var(--pub-muted)]">{s.l}</p>
                <p className="mt-1 font-display text-lg font-bold text-[color:var(--pub-text)]">{s.v}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[color:var(--pub-border)] bg-white p-3">
              <div className="mb-2 flex items-center justify-between"><p className="text-xs font-medium text-[color:var(--pub-text)]">Weekly progress</p><p className="text-[10px] text-[color:var(--pub-muted)]">This week</p></div>
              <div className="flex h-24 items-end gap-1.5">{bars.map((h, i) => (<div key={i} className="flex-1 rounded-t-md bg-brand-500" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }} />))}</div>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl border border-[color:var(--pub-border)] bg-white p-3"><p className="text-[10px] text-[color:var(--pub-muted)]">Next lesson</p><p className="mt-1 text-xs font-semibold text-[color:var(--pub-text)]">Speaking Practice</p><p className="mt-1 text-[10px] text-[#3D5CE6]">Today, 17:00</p></div>
              <div className="rounded-xl border border-[color:var(--pub-border)] bg-white p-3"><p className="text-[10px] text-[color:var(--pub-muted)]">Achievement</p><p className="mt-1 text-xs font-semibold text-[color:var(--pub-text)]">7-day streak ðŸ”¥</p><p className="mt-1 text-[10px] text-amber-600">Keep it going</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PublicHome() {
  const { t } = usePublicLang();
  const features = [
    { icon: BookOpen, title: t('f_lessons'), desc: t('f_lessons_d') },
    { icon: ClipboardCheck, title: t('f_homework'), desc: t('f_homework_d') },
    { icon: Languages, title: t('f_vocab'), desc: t('f_vocab_d') },
    { icon: BookMarked, title: t('f_dict'), desc: t('f_dict_d') },
    { icon: Gamepad2, title: t('f_games'), desc: t('f_games_d') },
    { icon: GraduationCap, title: t('f_tests'), desc: t('f_tests_d') },
    { icon: TrendingUp, title: t('f_progress'), desc: t('f_progress_d') },
    { icon: Award, title: t('f_achievements'), desc: t('f_achievements_d') },
    { icon: Trophy, title: t('f_ranking'), desc: t('f_ranking_d') },
    { icon: PawPrint, title: t('f_pets'), desc: t('f_pets_d') },
  ];

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="pub-hero-bg relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 pub-grid opacity-[0.35]" aria-hidden="true" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[color:var(--pub-border)] bg-[color:var(--pub-surface)] px-3 py-1.5 text-xs font-medium text-[color:var(--pub-muted)] backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-brand-500" />
              {t('hero_badge')}
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[color:var(--pub-text)] sm:text-5xl lg:text-6xl">
              {t('hero_title')}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[color:var(--pub-muted)] sm:text-lg">
              {t('hero_sub')}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/explore" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 hover:bg-[#202D50] transition-colors">
                {t('hero_cta')} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface)] px-6 py-3.5 text-sm font-semibold text-[color:var(--pub-text)] hover:bg-[color:var(--pub-surface-solid)] transition-colors">
                {t('hero_cta2')}
              </Link>
            </div>
            <p className="mt-4 text-xs text-[color:var(--pub-muted)]">{t('hero_note')}</p>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[color:var(--pub-muted)]">
              {[t('trust_1'), t('trust_2'), t('trust_3')].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-500" /> {item}
                </span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-brand-500/10 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <PreviewMock />
            </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <Section id="features">
        <Container>
          <Eyebrow>Platform</Eyebrow>
          <SectionTitle title={t('features_title')} sub={t('features_sub')} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((f) => <FeatureCard key={f.title} {...f} />)}
          </div>
          <p className="mt-6 text-xs text-[color:var(--pub-muted)]">* {t('explore_sub')}</p>
        </Container>
      </Section>

      {/* Learning experience */}
      <Section className="bg-[color:var(--pub-surface-solid)]/40">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Experience</Eyebrow>
            <SectionTitle title={t('exp_title')} sub={t('exp_sub')} />
            <ul className="mt-8 space-y-4">
              {[t('exp_point1'), t('exp_point2'), t('exp_point3')].map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-500/10 text-[#3D5CE6]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-[color:var(--pub-muted)]">{p}</span>
                </li>
              ))}
            </ul>
            <Link to="/explore" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#3D5CE6] hover:text-[#2948D2]">
              {t('hero_cta')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: BookOpen, label: t('f_lessons'), val: 'Structured' },
                { icon: BarChart3, label: t('f_progress'), val: 'Visible' },
                { icon: Award, label: t('f_achievements'), val: 'Earned' },
                { icon: Users, label: 'Learning community', val: 'Supported' },
              ].map((c) => (
                <div key={c.label} className="rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/60 p-4">
                  <c.icon className="h-5 w-5 text-brand-500" />
                  <p className="mt-3 text-sm font-semibold text-[color:var(--pub-text)]">{c.label}</p>
                  <p className="text-xs text-[color:var(--pub-muted)] mt-1">{c.val}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section>
        <Container>
          <Eyebrow>{t('nav_features')}</Eyebrow>
          <SectionTitle title={t('how_title')} sub={t('how_sub')} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { n: '01', title: t('how_1_t'), desc: t('how_1_d') },
              { n: '02', title: t('how_2_t'), desc: t('how_2_d') },
              { n: '03', title: t('how_3_t'), desc: t('how_3_d') },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
                <p className="font-display text-sm font-bold text-brand-500">{s.n}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-[color:var(--pub-text)]">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[color:var(--pub-muted)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Benefits */}
      <Section className="bg-[color:var(--pub-surface-solid)]/40">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-[#3D5CE6]"><GraduationCap className="h-5 w-5" /></div>
            <h3 className="font-display text-xl font-bold text-[color:var(--pub-text)]">{t('ben_students_title')}</h3>
            <p className="mt-2 text-sm text-[color:var(--pub-muted)]">{t('ben_students_sub')}</p>
            <ul className="mt-5 space-y-3">
              {[t('ben_s1'), t('ben_s2'), t('ben_s3'), t('ben_s4')].map((x) => (
                <li key={x} className="flex items-center gap-3 text-sm text-[color:var(--pub-muted)]"><CheckCircle2 className="h-4 w-4 text-brand-500 flex-none" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-[#3D5CE6]"><ShieldCheck className="h-5 w-5" /></div>
            <h3 className="font-display text-xl font-bold text-[color:var(--pub-text)]">{t('ben_parents_title')}</h3>
            <p className="mt-2 text-sm text-[color:var(--pub-muted)]">{t('ben_parents_sub')}</p>
            <ul className="mt-5 space-y-3">
              {[t('ben_p1'), t('ben_p2'), t('ben_p3'), t('ben_p4')].map((x) => (
                <li key={x} className="flex items-center gap-3 text-sm text-[color:var(--pub-muted)]"><CheckCircle2 className="h-4 w-4 text-brand-500 flex-none" />{x}</li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* About */}
      <Section id="about" className="bg-[color:var(--pub-surface-solid)]/40">
        <Container className="max-w-4xl">
          <div className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 sm:p-10 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
            <Eyebrow>Dave English Academy</Eyebrow>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[color:var(--pub-text)] sm:text-4xl">{t('about_title')}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[color:var(--pub-muted)]">{t('about_body')}</p>
            <p className="mt-4 text-sm font-medium text-[#3D5CE6]">{t('about_note')}</p>
          </div>
        </Container>
      </Section>

      {/* Contact / CTA */}
      <Section id="contact">
        <Container>
          <div className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 sm:p-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
            <div>
              <h2 className="font-display text-2xl font-bold text-[color:var(--pub-text)] sm:text-3xl">{t('contact_title')}</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[color:var(--pub-muted)]">{t('contact_sub')}</p>
              <p className="mt-3 text-xs text-[color:var(--pub-muted)]">{t('contact_note')}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-[#202D50] transition-colors">
                {t('contact_cta')} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/explore" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[color:var(--pub-border)] px-6 py-3 text-sm font-semibold text-[color:var(--pub-text)] hover:bg-[color:var(--pub-surface-solid)]">
                {t('nav_explore')}
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </PublicLayout>
  );
}


