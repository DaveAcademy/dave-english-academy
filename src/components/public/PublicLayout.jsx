import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Globe, ArrowRight } from 'lucide-react';
import { useTheme } from '../../lib/useTheme';
import { usePublicLang } from '../../lib/publicI18n';

const navItems = [
  { to: '/', key: 'nav_home', end: true },
  { to: '/features', key: 'nav_features' },
  { to: '/explore', key: 'nav_explore' },
  { to: '/about', key: 'nav_about' },
  { to: '/contact', key: 'nav_contact' },
];

export function BrandMark({ className = '' }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 font-display font-bold tracking-tight ${className}`}>
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow-[0_8px_20px_rgba(31,94,107,0.25)]">
        <span className="text-sm">D</span>
      </span>
      <span className="leading-none text-[color:var(--pub-text)]">
        <span className="block text-[15px]">Dave <span className="text-brand-500">English</span></span>
        <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--pub-muted)]">Academy</span>
      </span>
    </Link>
  );
}

export default function PublicLayout({ children }) {
  const { t, lang, toggleLang } = usePublicLang();
  const { isDark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  return (
    <div className="min-h-screen bg-[color:var(--pub-bg)] text-[color:var(--pub-text)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-[color:var(--pub-border)]/80 bg-[color:var(--pub-bg)]/82 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <BrandMark />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-[color:var(--pub-surface-solid)] text-[color:var(--pub-text)] shadow-sm ring-1 ring-[color:var(--pub-border)]' : 'text-[color:var(--pub-muted)] hover:text-[color:var(--pub-text)] hover:bg-[color:var(--pub-surface-solid)]/70'}`
                }
              >
                {t(n.key)}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={toggleLang} className="inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--pub-border)] px-2.5 py-2 text-xs font-semibold text-[color:var(--pub-muted)] hover:text-[color:var(--pub-text)]" aria-label="Toggle language">
              <Globe className="h-4 w-4" /><span>{lang === 'en' ? 'UZ' : 'EN'}</span>
            </button>
            <button onClick={toggle} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[color:var(--pub-border)] text-[color:var(--pub-muted)] hover:text-[color:var(--pub-text)]" aria-label="Toggle theme">
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login" className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600 transition-colors">
              {t('nav_login')} <ArrowRight className="h-4 w-4" />
            </Link>
            <button onClick={() => setOpen((v) => !v)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[color:var(--pub-border)] text-[color:var(--pub-muted)] md:hidden" aria-label="Menu" aria-expanded={open}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-[color:var(--pub-border)] bg-[color:var(--pub-bg)] px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navItems.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)}
                  className={({ isActive }) => `rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-brand-500/10 text-brand-600' : 'text-[color:var(--pub-muted)]'}`}>
                  {t(n.key)}
                </NavLink>
              ))}
              <Link to="/login" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white">
                {t('nav_login')} <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main id="main">{children}</main>

      <footer className="border-t border-[color:var(--pub-border)] bg-[color:var(--pub-bg)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-6 text-[color:var(--pub-muted)]">{t('footer_tag')}</p>
            <p className="mt-4 text-xs text-[color:var(--pub-muted)]">{t('footer_demo')}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--pub-muted)]">{t('footer_pages')}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {navItems.filter(n => n.to !== '/').map((n) => (
                <li key={n.to}><Link to={n.to} className="text-[color:var(--pub-muted)] hover:text-[color:var(--pub-text)]">{t(n.key)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[color:var(--pub-muted)]">{t('footer_account')}</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/login" className="text-[color:var(--pub-muted)] hover:text-[color:var(--pub-text)]">{t('nav_login')}</Link></li>
              <li><Link to="/explore" className="text-[color:var(--pub-muted)] hover:text-[color:var(--pub-text)]">{t('nav_explore')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[color:var(--pub-border)] px-4 py-5 text-center text-xs text-[color:var(--pub-muted)]">
          {t('footer_rights')}
        </div>
      </footer>
    </div>
  );
}
