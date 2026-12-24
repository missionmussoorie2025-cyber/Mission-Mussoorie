import React from "react";
import { LANG_OPTIONS } from "../i18n/staticTranslations";
import { useTranslation } from "../contexts/TranslationContext";

export const LanguageToggle: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    isTranslating,
    translationError,
    dismissError
  } = useTranslation();

  return (
    <div className="lang-wrap">
      <div className="lang-row">
        {isTranslating && (
          <span className="lang-status" role="status" aria-live="polite">
            <span className="lang-dot" aria-hidden="true" />
            {t("Translating…")}
          </span>
        )}
        <div
          className="lang-seg"
          role="group"
          aria-label={t("Language")}
        >
          {LANG_OPTIONS.map((opt) => (
            <button
              key={opt.code}
              type="button"
              className="lang-btn"
              aria-pressed={lang === opt.code}
              title={opt.englishName}
              onClick={() => setLang(opt.code)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {translationError && lang !== "en" && (
        <div className="lang-err" role="alert">
          <span>
            {t("Translation unavailable")}: {translationError}
          </span>
          <button
            type="button"
            className="lang-err-close"
            onClick={dismissError}
            aria-label={t("Dismiss")}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};
