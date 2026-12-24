import React, { useEffect, useRef, useState } from "react";
import { BookOpen, Compass, LayoutDashboard, Menu, Settings } from "lucide-react";
import { useTranslation } from "../contexts/TranslationContext";

export type AppWorkspaceId = "dashboard" | "lighthouse" | "atlas";

interface UnifiedAppHeaderProps {
  activeApp: AppWorkspaceId;
  title: string;
  onTitleClick?: () => void;
  onOpenMenu?: () => void;
  onOpenDashboard?: () => void;
  onOpenLighthouse?: () => void;
  onOpenAtlas?: () => void;
  onOpenSettings?: () => void;
  rightExtra?: React.ReactNode;
  tabsSlot?: React.ReactNode;
  rootRef?: React.RefObject<HTMLDivElement | null>;
}

export const UnifiedAppHeader: React.FC<UnifiedAppHeaderProps> = ({
  activeApp,
  title,
  onTitleClick,
  onOpenMenu,
  onOpenDashboard,
  onOpenLighthouse,
  onOpenAtlas,
  onOpenSettings,
  rightExtra,
  tabsSlot,
  rootRef,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const { lang, t, isTranslating } = useTranslation();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => setIsScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const rootEl = rootRef?.current ?? document.documentElement;
    const headerEl = headerRef.current;
    if (!rootEl || !headerEl) return;

    const updateHeight = () => {
      const height = Math.ceil(headerEl.getBoundingClientRect().height);
      rootEl.style.setProperty("--sticky-header-h", `${height}px`);
    };

    updateHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(headerEl);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [rootRef, lang, isTranslating, activeApp, tabsSlot]);

  const showSwitcher = Boolean(onOpenDashboard || onOpenLighthouse || onOpenAtlas);

  return (
    <header
      ref={headerRef}
      className={`site-sticky-header no-print${isScrolled ? " is-scrolled" : ""}`}
    >
      <div className="site-sticky-inner">
        <div className="site-bar">
          <div className="site-brand">
            {onOpenMenu && (
              <button
                type="button"
                className="site-menu-btn"
                onClick={onOpenMenu}
                aria-label={t("Open menu")}
                title={t("Menu")}
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            )}
            <img
              src="/assets/aistudio/pwa-512x512_dc81b359.png"
              alt="Mission Mussoorie 2027 logo"
              className="site-logo"
              width={46}
              height={46}
            />
            <div className="site-lockup" data-no-translate>
              {onTitleClick ? (
                <button
                  type="button"
                  onClick={onTitleClick}
                  className="site site-lockup-current cursor-pointer text-left"
                >
                  {title}
                </button>
              ) : (
                <h1 className="site site-lockup-current">{title}</h1>
              )}
            </div>
          </div>

          <div className="site-actions">
            {isTranslating && (
              <span className="lang-status" role="status" aria-live="polite">
                <span className="lang-dot" aria-hidden="true" />
                {t("Translating…")}
              </span>
            )}

            {showSwitcher && (
              <nav
                className="app-nav-group"
                aria-label={t("Switch workspace")}
                data-no-translate
              >
                {onOpenDashboard && (
                  <button
                    type="button"
                    onClick={onOpenDashboard}
                    aria-current={activeApp === "dashboard" ? "page" : undefined}
                    className={`app-nav-btn${activeApp === "dashboard" ? " is-active" : ""}`}
                  >
                    <LayoutDashboard size={15} aria-hidden="true" />
                    <span>Dashboard</span>
                  </button>
                )}
                {onOpenLighthouse && (
                  <button
                    type="button"
                    onClick={onOpenLighthouse}
                    aria-current={activeApp === "lighthouse" ? "page" : undefined}
                    className={`app-nav-btn${activeApp === "lighthouse" ? " is-active" : ""}`}
                  >
                    <Compass size={15} aria-hidden="true" />
                    <span>Lighthouse</span>
                  </button>
                )}
                {onOpenAtlas && (
                  <button
                    type="button"
                    onClick={onOpenAtlas}
                    aria-current={activeApp === "atlas" ? "page" : undefined}
                    className={`app-nav-btn${activeApp === "atlas" ? " is-active" : ""}`}
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    <span>Atlas</span>
                  </button>
                )}
              </nav>
            )}

            {rightExtra}

            {onOpenSettings && (
              <button
                type="button"
                className="settings-trigger"
                onClick={onOpenSettings}
                aria-label={t("Settings")}
              >
                <Settings size={16} aria-hidden="true" />
                <span className="settings-trigger-label">{t("Settings")}</span>
              </button>
            )}
          </div>
        </div>

        {tabsSlot}
      </div>
    </header>
  );
};
