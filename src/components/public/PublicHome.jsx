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
    <div className="pub-glass rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-display text-base font-semibold text-[color:var(--pub-text)]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[color:var(--pub-muted)]">{desc}</p>
    </div>
  );
}

function PreviewMock() {
  // Decorative product preview (not real data) to show the platform feel.
  const bars = [40, 65, 55, 80, 72, 90, 78];
  return (
    <div className="pub-glass rounded-2xl p-4 shadow-xl sm:p-5" aria-hidden="true">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-[color:var(--pub-muted)]">Student dashboard</p>
          <p className="font-display text-sm font-semibold text-[color:var(--pub-text)]">Welcome back, Sara</p>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-600">Demo preview</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          { l: 'Points', v: '1,240' },
          { l: 'Attendance', v: '96%' },
          { l: 'Level', v: 'B1' },
        ].map((s) => (
          <div key={s.l} className="rounded-xl bg-[color:var(--pub-surface-solid)]/70 p-3 border border-[color:var(--pub-border)]">
            <p className="text-[10px] uppercase tracking-wide text-[color:var(--pub-muted)]">{s.l}</p>
            <p className="mt-1 font-display text-lg font-bold text-[color:var(--pub-text)]">{s.v}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-[color:var(--pub-surface-solid)]/70 p-3 border border-[color:var(--pub-border)]">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-medium text-[color:var(--pub-text)]">Weekly progress</p>
          <p className="text-[10px] text-[color:var(--pub-muted)]">This week</p>
        </div>
        <div className="flex h-24 items-end gap-1.5">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md bg-brand-500/70" style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }} />
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[color:var(--pub-surface-solid)]/70 p-3 border border-[color:var(--pub-border)]">
          <p className="text-[10px] text-[color:var(--pub-muted)]">Next lesson</p>
          <p className="mt-1 text-xs font-semibold text-[color:var(--pub-text)]">Speaking Practice</p>
          <p className="text-[10px] text-brand-600 mt-1">Today, 17:00</p>
        </div>
        <div className="rounded-xl bg-[color:var(--pub-surface-solid)]/70 p-3 border border-[color:var(--pub-border)]">
          <p className="text-[10px] text-[color:var(--pub-muted)]">Achievement</p>
          <p className="mt-1 text-xs font-semibold text-[color:var(--pub-text)]">7-day streak</p>
          <p className="text-[10px] text-amber-600 mt-1">Keep it going!</p>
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
              <Link to="/explore" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 hover:bg-brand-600 transition-colors">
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
                  <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-[color:var(--pub-muted)]">{p}</span>
                </li>
              ))}
            </ul>
            <Link to="/explore" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700">
              {t('hero_cta')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="pub-glass rounded-2xl p-6 sm:p-8">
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
              <div key={s.n} className="pub-glass rounded-2xl p-6">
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
          <div className="pub-glass rounded-2xl p-6 sm:p-8">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600"><GraduationCap className="h-5 w-5" /></div>
            <h3 className="font-display text-xl font-bold text-[color:var(--pub-text)]">{t('ben_students_title')}</h3>
            <p className="mt-2 text-sm text-[color:var(--pub-muted)]">{t('ben_students_sub')}</p>
            <ul className="mt-5 space-y-3">
              {[t('ben_s1'), t('ben_s2'), t('ben_s3'), t('ben_s4')].map((x) => (
                <li key={x} className="flex items-center gap-3 text-sm text-[color:var(--pub-muted)]"><CheckCircle2 className="h-4 w-4 text-brand-500 flex-none" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="pub-glass rounded-2xl p-6 sm:p-8">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600"><ShieldCheck className="h-5 w-5" /></div>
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
          <div className="pub-glass rounded-2xl p-6 sm:p-10 text-center">
            <Eyebrow>Dave English Academy</Eyebrow>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[color:var(--pub-text)] sm:text-4xl">{t('about_title')}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[color:var(--pub-muted)]">{t('about_body')}</p>
            <p className="mt-4 text-sm font-medium text-brand-600">{t('about_note')}</p>
          </div>
        </Container>
      </Section>

      {/* Contact / CTA */}
      <Section id="contact">
        <Container>
          <div className="pub-glass rounded-2xl p-6 sm:p-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-[color:var(--pub-text)] sm:text-3xl">{t('contact_title')}</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[color:var(--pub-muted)]">{t('contact_sub')}</p>
              <p className="mt-3 text-xs text-[color:var(--pub-muted)]">{t('contact_note')}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600 transition-colors">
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
