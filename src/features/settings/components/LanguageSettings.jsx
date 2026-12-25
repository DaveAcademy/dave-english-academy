// LanguageSettings.jsx
// Account-level interface language for administrators. The choice applies
// immediately, is cached locally for fast startup, and is saved to
// profiles.language so it follows the account across devices.

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { setLanguage } from '../../../i18n';

const OPTIONS = [
  { value: 'uz', flag: '🇺🇿', label: "O‘zbekcha" },
  { value: 'en', flag: '🇬🇧', label: 'English' },
];

export default function LanguageSettings() {
  const { t, i18n } = useTranslation(['settings', 'common']);
  const [status, setStatus] = useState('');
  const current = i18n.language === 'uz' ? 'uz' : 'en';

  const handleSelect = async (value) => {
    if (value === current) return;
    setStatus('');
    const result = await setLanguage(value);
    setStatus(result?.persisted ? 'saved' : 'error');
  };

  return (
    <div>
      <p className="ap-lang-desc">{t('settings:languageDesc')}</p>
      <div className="ap-lang-grid" role="radiogroup" aria-label={t('common:language')}>
        {OPTIONS.map(({ value, flag, label }) => {
          const active = current === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => handleSelect(value)}
              className={`ap-lang-option${active ? ' is-active' : ''}`}
            >
              <span className="ap-lang-flag" aria-hidden="true">{flag}</span>
              <span className="ap-lang-label">{label}</span>
              <span className="ap-lang-check" aria-hidden="true">{active && <Check size={16} strokeWidth={3} />}</span>
            </button>
          );
        })}
      </div>
      {status === 'saved' && (
        <p className="ap-lang-status is-ok" role="status">{t('settings:languageSaved')}</p>
      )}
      {status === 'error' && (
        <p className="ap-lang-status is-error" role="alert">{t('settings:languageSaveFailed')}</p>
      )}
    </div>
  );
}
