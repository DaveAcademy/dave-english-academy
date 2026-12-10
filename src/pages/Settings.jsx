// Settings.jsx

import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Upload, Database, Info, LogOut, Globe, Sun, CloudSnow, Flower, Leaf } from 'lucide-react';
import { useAcademy } from '../lib/AcademyDataContext';
import { downloadBackup, restoreFromFile, getAutoBackupTimestamp } from '../lib/backup';
import { useAuth } from '../lib/AuthContext';
import { signOut } from '../lib/auth';
import { setLanguage } from '../i18n';
import CreateUserForm from '../components/admin/CreateUserForm';
import BulkCreateStudentAccounts from '../components/admin/BulkCreateStudentAccounts';
import TeacherGroupAssignments from '../components/admin/TeacherGroupAssignments';
import { useSeasonalTheme } from '../components/SeasonalThemeProvider';

export default function Settings() {
  const { reloadAll } = useAcademy();
  const { profile, role } = useAuth();
  const { t, i18n } = useTranslation(['common', 'settings']);
  const { mode, manualTheme, availableThemes, setThemeMode } = useSeasonalTheme();
  const isAdmin = role === 'administrator';
  // Backup/restore and the storage explainer are data-management/admin
  // concepts - not appropriate for the student portal. Gated on role, not
  // just omitted from student navigation, and backed by DB-level RLS
  // (students_admin_all/payments_admin_all restrict actual writes to
  // administrators regardless of what a client calls) so hiding this UI
  // is a product decision, not the only thing standing between a student
  // and other students' data.
  const isStudent = role === 'student';
  const [message, setMessage] = useState('');
  const [autoBackupTime, setAutoBackupTime] = useState(null);
  const fileInputRef = useRef(null);

  const getThemeIcon = (theme) => {
    switch (theme) {
      case 'winter': return <CloudSnow size={16} className="text-blue-500" />;
      case 'spring': return <Flower size={16} className="text-green-500" />;
      case 'summer': return <Sun size={16} className="text-yellow-500" />;
      case 'autumn': return <Leaf size={16} className="text-orange-500" />;
      default: return <Sun size={16} className="text-gray-500" />;
    }
  };

  useEffect(() => {
    setAutoBackupTime(getAutoBackupTimestamp());
  }, []);

  const handleDownload = async () => {
    await downloadBackup();
    setMessage(t('settings:backupDownloaded'));
  };

  const handleRestoreClick = () => fileInputRef.current?.click();

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await restoreFromFile(file);
      await reloadAll();
      setMessage(t('settings:backupRestored'));
    } catch (err) {
      setMessage(err.message || t('settings:couldNotRestore'));
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div>
      <header className="mb-6">
        <h1 className="font-display text-2xl font-bold text-ink">{t('common:settings')}</h1>
        <p className="mt-1 text-sm text-ink/50">
          {isStudent ? t('settings:studentSubtitle') : t('settings:subtitle')}
        </p>
      </header>

      {message && <div className="mb-4 rounded-lg border border-brand-500/20 bg-brand-50 px-4 py-3 text-sm text-brand-700">{message}</div>}

      <section className="mb-4 rounded-xl bg-white p-5 shadow-card">
        <h2 className="mb-1 font-display text-base font-bold text-ink">{t('settings:account')}</h2>
        <p className="mb-4 text-sm text-ink/60">
          {t('settings:signedInAs')} <span className="font-semibold">{profile?.full_name || profile?.email}</span>
          {role && <span className="ml-1 text-ink/40">({t(`common:${role}`, { defaultValue: role })})</span>}
        </p>
        <button
          onClick={() => signOut()}
          className="flex items-center gap-2 rounded-lg border border-ink/10 px-4 py-2.5 text-sm font-semibold text-ink/70 hover:bg-ink/5"
        >
          <LogOut size={16} /> {t('signOut')}
        </button>
      </section>

      {isStudent && (
        <section className="mb-4 rounded-xl bg-white p-5 shadow-card">
          <div className="mb-3 flex items-center gap-2">
            <Globe size={18} className="text-brand-500" />
            <h2 className="font-display text-base font-bold text-ink">{t('language')}</h2>
          </div>
          <select
            value={i18n.language}
            onChange={(e) => setLanguage(e.target.value)}
            className="input sm:w-56"
          >
            <option value="en">{t('english')}</option>
            <option value="uz">{t('uzbek')}</option>
          </select>
        </section>
      )}

      {role === 'administrator' && (
        <div className="mb-4 space-y-4">
          <CreateUserForm />
          <BulkCreateStudentAccounts />
          <TeacherGroupAssignments />
        </div>
      )}

      {isAdmin && (
        <section className="mb-4 rounded-xl bg-white p-5 shadow-card">
          <div className="mb-3 flex items-center gap-2">
            <CloudSnow size={18} className="text-brand-500" />
            <h2 className="font-display text-base font-bold text-ink">{t('settings:seasonalTheme')}</h2>
          </div>
          <p className="mb-4 text-sm text-ink/60">{t('settings:seasonalThemeDesc')}</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink/70 mb-2">{t('settings:seasonalMode')}</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: 'auto', label: t('settings:seasonalModeAuto') },
                  { value: 'manual', label: t('settings:seasonalModeManual') },
                  { value: 'disabled', label: t('settings:seasonalModeDisabled') },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setThemeMode(opt.value)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      mode === opt.value
                        ? 'bg-brand-500 text-white shadow-md'
                        : 'bg-ink/5 text-ink/70 hover:bg-ink/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {mode === 'manual' && (
              <div>
                <label className="block text-sm font-medium text-ink/70 mb-2">{t('settings:seasonalManualTheme')}</label>
                <div className="flex flex-wrap gap-2">
                  {availableThemes.map((theme) => (
                    <button
                      key={theme.value}
                      onClick={() => setThemeMode('manual', theme.value)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        manualTheme === theme.value
                          ? 'bg-brand-500 text-white shadow-md'
                          : 'bg-ink/5 text-ink/70 hover:bg-ink/10'
                      }`}
                    >
                      {getThemeIcon(theme.value)}
                      {theme.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {!isStudent && (
        <section className="mb-4 rounded-xl bg-white p-5 shadow-card">
          <h2 className="mb-1 font-display text-base font-bold text-ink">{t('settings:backupRestore')}</h2>
          <p className="mb-4 text-sm text-ink/60">{t('settings:backupRestoreDesc')}</p>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              onClick={handleDownload}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
            >
              <Download size={16} /> {t('settings:downloadBackup')}
            </button>
            {isAdmin && (
              <button
                onClick={handleRestoreClick}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-brand-500 px-4 py-2.5 text-sm font-semibold text-brand-500 hover:bg-brand-50"
              >
                <Upload size={16} /> {t('settings:restoreFromFile')}
              </button>
            )}
            {isAdmin && (
              <input ref={fileInputRef} type="file" accept="application/json" onChange={handleFileChange} className="hidden" />
            )}
          </div>

          {autoBackupTime && (
            <p className="mt-3 text-xs text-ink/40">
              {t('settings:lastAutoBackup', { datetime: new Date(autoBackupTime).toLocaleString() })}
            </p>
          )}
        </section>
      )}

      {!isStudent && (
        <section className="rounded-xl bg-white p-5 shadow-card">
          <div className="mb-1 flex items-center gap-2">
            <Database size={18} className="text-brand-500" />
            <h2 className="font-display text-base font-bold text-ink">{t('settings:howDataStored')}</h2>
          </div>
          <p className="mb-3 text-sm text-ink/60">{t('settings:dataStoredIntro')}</p>
          <ul className="mb-4 list-inside list-disc space-y-1 text-sm text-ink/60">
            <li>{t('settings:bulletSync')}</li>
            <li>{t('settings:bulletAccess')}</li>
            <li>{t('settings:bulletLocalSnapshot')}</li>
            <li>{t('settings:bulletDownloadRegularly')}</li>
          </ul>
          <div className="rounded-lg bg-brand-50 p-3 text-sm text-brand-700">
            <div className="mb-1 flex items-center gap-1.5 font-semibold">
              <Info size={14} /> {t('settings:aboutAccounts')}
            </div>
            <p className="text-brand-700/90">{t('settings:aboutAccountsDesc')}</p>
          </div>
        </section>
      )}
    </div>
  );
}
