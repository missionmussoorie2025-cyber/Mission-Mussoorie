import React, { useEffect } from "react";
import { Check, X } from "lucide-react";
import { useTranslation } from "../contexts/TranslationContext";
import { type ActiveTheme, THEME_OPTIONS } from "../theme";
import { LanguageToggle } from "./LanguageToggle";

export type { ActiveTheme };

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ActiveTheme;
  onSelectTheme: (theme: ActiveTheme) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  theme,
  onSelectTheme
}) => {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="settings-backdrop settings-backdrop--left"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="settings-dialog settings-dialog--left"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
      >
        <div className="settings-head">
          <div>
            <h2 id="settings-modal-title" className="settings-title">
              {t("Settings")}
            </h2>
            <p className="settings-sub">
              {t("Customize theme appearance and display language.")}
            </p>
          </div>
          <button
            type="button"
            className="settings-close-btn"
            onClick={onClose}
            aria-label={t("Close")}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="settings-body">
          <section className="settings-section" aria-labelledby="settings-theme-heading">
            <div className="settings-section-head">
              <h3 id="settings-theme-heading" className="settings-section-title">
                {t("Color Theme")}
              </h3>
              <span className="settings-section-hint">
                {t("Choose your visual theme.")}
              </span>
            </div>

            <div className="theme-grid" role="group" aria-label={t("Color Theme")}>
              {THEME_OPTIONS.map((opt) => {
                const selected = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`theme-card${selected ? " is-active" : ""}`}
                    aria-pressed={selected}
                    onClick={() => onSelectTheme(opt.id)}
                  >
                    <span
                      className={`theme-swatch theme-swatch--${opt.id}`}
                      aria-hidden="true"
                    >
                      <span className="theme-swatch-card">
                        <span className="theme-swatch-accent" />
                        <span className="theme-swatch-lines">
                          <span />
                          <span />
                        </span>
                      </span>
                    </span>
                    <span className="theme-card-meta">
                      <span className="theme-card-name">
                        {t(opt.label)}
                        {selected && (
                          <Check
                            size={15}
                            className="theme-card-check"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="theme-card-desc">
                        {t(opt.description)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="settings-section" aria-labelledby="settings-lang-heading">
            <div className="settings-section-head">
              <h3 id="settings-lang-heading" className="settings-section-title">
                {t("Language")}
              </h3>
              <span className="settings-section-hint">
                {t("Choose display language for interface and headings.")}
              </span>
            </div>
            <div className="settings-lang-slot">
              <LanguageToggle />
            </div>
          </section>
        </div>

        <div className="settings-foot">
          <button
            type="button"
            className="settings-done-btn"
            onClick={onClose}
          >
            {t("Done")}
          </button>
        </div>
      </div>
    </div>
  );
};
