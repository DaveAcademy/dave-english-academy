import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ClipboardCheck, Languages, BookMarked, Gamepad2, GraduationCap, TrendingUp, Award, Trophy, PawPrint, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import PublicLayout from './PublicLayout';
import { usePublicLang } from '../../lib/publicI18n';

function PageHero({ eyebrow, title, sub }) {
  return (
    <section className="pub-hero-bg relative px-4 py-14 sm:px-6 sm:py-20">
      <div className="pointer-events-none absolute inset-0 pub-grid opacity-[0.25]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-500">{eyebrow}</p>}
        <h1 className="font-display text-3xl font-bold tracking-tight text-[color:var(--pub-text)] sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-base leading-7 text-[color:var(--pub-muted)]">{sub}</p>}
      </div>
    </section>
  );
}

export function FeaturesPage() {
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
      <PageHero eyebrow="Platform" title={t('features_title')} sub={t('features_sub')} />
      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600"><f.icon className="h-5 w-5" /></div>
              <h2 className="font-display text-lg font-semibold text-[color:var(--pub-text)]">{f.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[color:var(--pub-muted)]">{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-7xl">
          <div className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
            <div>
              <p className="font-display text-lg font-semibold text-[color:var(--pub-text)]">{t('explore_title')}</p>
              <p className="mt-1 text-sm text-[color:var(--pub-muted)]">{t('explore_sub')}</p>
            </div>
            <Link to="/explore" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-600">
              {t('hero_cta')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

export function AboutPage() {
  const { t } = usePublicLang();
  const values = [
    { icon: BookOpen, title: t('exp_point1') },
    { icon: TrendingUp, title: t('exp_point2') },
    { icon: Award, title: t('exp_point3') },
  ];
  return (
    <PublicLayout>
      <PageHero eyebrow="Dave English Academy" title={t('about_title')} sub={t('about_body')} />
      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl grid gap-6 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600"><v.icon className="h-5 w-5" /></div>
              <p className="text-sm font-medium leading-6 text-[color:var(--pub-text)]">{v.title}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-3xl pub-glass rounded-2xl p-8 text-center">
          <p className="text-base font-medium text-brand-600">{t('about_note')}</p>
        </div>
      </section>
    </PublicLayout>
  );
}

export function ContactPage() {
  const { t } = usePublicLang();
  return (
    <PublicLayout>
      <PageHero eyebrow="Contact" title={t('contact_title')} sub={t('contact_sub')} />
      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
            <h2 className="font-display text-xl font-semibold text-[color:var(--pub-text)]">{t('contact_cta')}</h2>
            <p className="mt-3 text-sm leading-6 text-[color:var(--pub-muted)]">{t('contact_note')}</p>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50 p-4">
                <Mail className="mt-0.5 h-5 w-5 text-brand-500" />
                <div>
                  <p className="text-sm font-medium text-[color:var(--pub-text)]">Enrollment & information</p>
                  <p className="text-sm text-[color:var(--pub-muted)]">Please contact Dave English Academy through its official academy channels for class schedules and enrollment details.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]/50 p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-brand-500" />
                <div>
                  <p className="text-sm font-medium text-[color:var(--pub-text)]">Dave English Academy</p>
                  <p className="text-sm text-[color:var(--pub-muted)]">English language education with a modern learning platform.</p>
                </div>
              </div>
            </div>
            <p className="mt-6 text-xs text-[color:var(--pub-muted)]">Contact details shown here are limited to verified public information available in this project.</p>
          </div>
          <div className="rounded-2xl border border-[color:var(--pub-border)] bg-[color:var(--pub-surface-solid)] p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_rgba(15,23,42,0.04)]">
            <h2 className="font-display text-xl font-semibold text-[color:var(--pub-text)]">Already a student?</h2>
            <p className="mt-3 text-sm leading-6 text-[color:var(--pub-muted)]">Enrolled students, teachers, and administrators can sign in to access the full platform.</p>
            <Link to="/login" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-600">
              {t('nav_login')} <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="mt-8 border-t border-[color:var(--pub-border)] pt-6">
              <p className="text-sm font-medium text-[color:var(--pub-text)]">Want to see the platform first?</p>
              <p className="mt-2 text-sm text-[color:var(--pub-muted)]">Explore an interactive demo with fictional data.</p>
              <Link to="/explore" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700">
                {t('nav_explore')} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

