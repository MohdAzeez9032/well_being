import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const languageOptions: { code: Language; label: string; scriptName: string }[] = [
    { code: 'en', label: 'English', scriptName: 'English' },
    { code: 'hi', label: 'Hindi', scriptName: 'हिंदी' },
    { code: 'te', label: 'Telugu', scriptName: 'తెలుగు' },
  ];

  return (
    <div className="language-selector-wrap" aria-label={t.common.selectLanguage}>
      <Globe size={15} className="lang-globe-icon" aria-hidden="true" />
      <div className="lang-buttons" role="group" aria-label="Language options">
        {languageOptions.map((opt) => {
          const isActive = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              className={`lang-btn ${isActive ? 'active' : ''}`}
              onClick={() => setLanguage(opt.code)}
              aria-pressed={isActive}
              title={`Switch to ${opt.label}`}
            >
              <span className="lang-script">{opt.scriptName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
