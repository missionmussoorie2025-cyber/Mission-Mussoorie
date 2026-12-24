"use client";

import React, { useEffect, useRef, useState } from "react";
import { MainsView } from "./components/MainsView";
import { OptionalView } from "./components/OptionalView";
import { PersonalityTestView } from "./components/PersonalityTestView";
import { PrelimsView } from "./components/PrelimsView";
import { SettingsModal } from "./components/SettingsModal";
import { UnifiedAppHeader } from "./components/UnifiedAppHeader";
import { ApiConfigProvider } from "./contexts/ApiConfigContext";
import {
  AutoTranslate,
  TranslationProvider,
  type TranslateHandler,
  useOptionalTranslation,
  useTranslation
} from "./contexts/TranslationContext";
import type { AppLang } from "./i18n/staticTranslations";
import {
  type ActiveTheme,
  isActiveTheme,
  persistTheme,
  resolveInitialTheme
} from "./theme";
import "./index.css";

export type LighthouseTabId =
  | "prelims"
  | "mains"
  | "optional"
  | "personality";

export type LighthouseTheme =
  | "auto"
  | "neomorphism"
  | "bw"
  | "dark"
  | "light";

export interface LighthouseEmbedProps {
  /** Base URL of your Lighthouse backend (e.g., "https://your-app.run.app"). Leave empty for same-origin "/api/*". */
  apiBaseUrl?: string;
  /** Initial active exam stage tab. Defaults to "prelims". */
  initialTab?: LighthouseTabId;
  /** Sync active tab with window.location.hash. Keep false (default) when embedded inside another routed app. */
  syncUrlHash?: boolean;
  /** Color theme for the embedded Lighthouse container. Defaults to "neomorphism". */
  theme?: LighthouseTheme;
  /** Optional callback fired whenever the user changes color theme in Settings. */
  onThemeChange?: (theme: ActiveTheme) => void;
  /** Optional callback fired whenever the user switches tabs. */
  onTabChange?: (tab: LighthouseTabId) => void;
  /** Optional controlled UI language ("en" | "hi" | "gu"). Works alongside the built-in LanguageToggle. */
  lang?: AppLang;
  /** Optional callback fired when the user selects a language via the built-in LanguageToggle. */
  onLangChange?: (lang: AppLang) => void;
  /** Optional custom translation handler for unseen strings or new components. */
  translateHandler?: TranslateHandler;
  /** Allow silent fallback to /api/translate if local packs and client translators cannot resolve a string. Defaults to true. */
  enableServerFallback?: boolean;
  /** Automatically translate any new or unwrapped components mounted inside LighthouseEmbed. Defaults to true. */
  autoTranslateNewComponents?: boolean;
  /** Optional callback fired to open the left side menu panel. */
  onOpenMenu?: () => void;
  /** Optional callback fired to switch from Lighthouse to Dashboard. */
  onOpenDashboard?: () => void;
  /** Optional callback fired to switch from Lighthouse to Atlas. */
  onOpenAtlas?: () => void;
  /** Optional callback fired when Settings is clicked. */
  onOpenSettings?: () => void;
  /** Whether to show a built-in Settings button when onOpenSettings is not provided. Defaults to false. */
  showSettings?: boolean;
  /** Optional extra components rendered inside Lighthouse's translation scope. */
  children?: React.ReactNode;
  /** Optional extra CSS class name applied to the embed root container. */
  className?: string;
}

function parseHash(fallback: LighthouseTabId): LighthouseTabId {
  if (typeof window === "undefined") return fallback;
  const hash = (window.location.hash || "").replace("#", "");
  if (hash === "mains") return "mains";
  if (hash === "optional") return "optional";
  if (hash === "personality") return "personality";
  if (hash === "prelims") return "prelims";
  return fallback;
}

const LighthouseShell: React.FC<
  Pick<
    LighthouseEmbedProps,
    | "initialTab"
    | "syncUrlHash"
    | "theme"
    | "onThemeChange"
    | "onTabChange"
    | "onOpenMenu"
    | "onOpenDashboard"
    | "onOpenAtlas"
    | "onOpenSettings"
    | "showSettings"
    | "autoTranslateNewComponents"
    | "children"
    | "className"
  >
> = ({
  initialTab = "prelims",
  syncUrlHash = false,
  theme = "neomorphism",
  onThemeChange,
  onTabChange,
  onOpenMenu,
  onOpenDashboard,
  onOpenAtlas,
  onOpenSettings,
  showSettings = false,
  autoTranslateNewComponents = true,
  children,
  className
}) => {
  const [activeTab, setActiveTab] = useState<LighthouseTabId>(() =>
    syncUrlHash ? parseHash(initialTab) : initialTab
  );
  const [activeTheme, setActiveTheme] = useState<ActiveTheme>(() =>
    resolveInitialTheme(theme)
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prelimsTabRef = useRef<HTMLButtonElement | null>(null);
  const mainsTabRef = useRef<HTMLButtonElement | null>(null);
  const optionalTabRef = useRef<HTMLButtonElement | null>(null);
  const personalityTabRef = useRef<HTMLButtonElement | null>(null);
  const { lang, t } = useTranslation();

  useEffect(() => {
    if (isActiveTheme(theme)) {
      setActiveTheme(theme);
    }
  }, [theme]);

  useEffect(() => {
    if (!syncUrlHash || typeof window === "undefined") return;
    const onHash = () => setActiveTab(parseHash(initialTab));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [syncUrlHash, initialTab]);

  const handleSelectTheme = (nextTheme: ActiveTheme) => {
    setActiveTheme(nextTheme);
    persistTheme(nextTheme);
    onThemeChange?.(nextTheme);
  };

  const selectTab = (tab: LighthouseTabId) => {
    setActiveTab(tab);
    onTabChange?.(tab);
    if (syncUrlHash && typeof window !== "undefined") {
      try {
        window.location.hash = tab;
      } catch {
        // Ignore hash write restrictions in sandboxed environments
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const order: LighthouseTabId[] = [
      "prelims",
      "mains",
      "optional",
      "personality"
    ];
    const curIdx = order.indexOf(activeTab);
    const nextIdx =
      e.key === "ArrowRight"
        ? (curIdx + 1) % order.length
        : (curIdx - 1 + order.length) % order.length;
    const next = order[nextIdx];
    selectTab(next);
    const refMap = {
      prelims: prelimsTabRef,
      mains: mainsTabRef,
      optional: optionalTabRef,
      personality: personalityTabRef
    };
    refMap[next].current?.focus();
  };

  const rootClass = ["lighthouse-embed-root", className]
    .filter(Boolean)
    .join(" ");

  const tabsSlot = (
    <div className="tabs" role="tablist" aria-label={t("Exam stage")}>
      <button
        ref={prelimsTabRef}
        type="button"
        role="tab"
        id="tab-prelims"
        aria-selected={activeTab === "prelims"}
        aria-controls="view-prelims"
        tabIndex={activeTab === "prelims" ? 0 : -1}
        onClick={() => selectTab("prelims")}
        onKeyDown={handleKeyDown}
      >
        {t("Prelims")}
      </button>
      <button
        ref={mainsTabRef}
        type="button"
        role="tab"
        id="tab-mains"
        aria-selected={activeTab === "mains"}
        aria-controls="view-mains"
        tabIndex={activeTab === "mains" ? 0 : -1}
        onClick={() => selectTab("mains")}
        onKeyDown={handleKeyDown}
      >
        {t("Mains")}
      </button>
      <button
        ref={optionalTabRef}
        type="button"
        role="tab"
        id="tab-optional"
        aria-selected={activeTab === "optional"}
        aria-controls="view-optional"
        tabIndex={activeTab === "optional" ? 0 : -1}
        onClick={() => selectTab("optional")}
        onKeyDown={handleKeyDown}
      >
        <span className="tab-label-full">
          {t("Optional · Public Administration")}
        </span>
        <span className="tab-label-short">{t("Optional")}</span>
      </button>
      <button
        ref={personalityTabRef}
        type="button"
        role="tab"
        id="tab-personality"
        aria-selected={activeTab === "personality"}
        aria-controls="view-personality"
        tabIndex={activeTab === "personality" ? 0 : -1}
        onClick={() => selectTab("personality")}
        onKeyDown={handleKeyDown}
      >
        <span className="tab-label-full">
          {t("Personality Test (Interview)")}
        </span>
        <span className="tab-label-short">{t("Interview")}</span>
      </button>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={rootClass}
      lang={lang}
      data-theme={activeTheme}
    >
      <AutoTranslate enabled={autoTranslateNewComponents}>
        <UnifiedAppHeader
          activeApp="lighthouse"
          title="Lighthouse"
          onTitleClick={() => selectTab("prelims")}
          onOpenMenu={onOpenMenu}
          onOpenDashboard={onOpenDashboard}
          onOpenLighthouse={() => selectTab(activeTab)}
          onOpenAtlas={onOpenAtlas}
          onOpenSettings={
            onOpenSettings ?? (showSettings ? () => setSettingsOpen(true) : undefined)
          }
          tabsSlot={tabsSlot}
          rootRef={rootRef}
        />

        <div key={activeTab} className="wrap app-panel-enter">
          {activeTab === "prelims" ? (
            <PrelimsView />
          ) : activeTab === "mains" ? (
            <MainsView />
          ) : activeTab === "optional" ? (
            <OptionalView />
          ) : (
            <PersonalityTestView />
          )}
          {children}
        </div>
        {!onOpenSettings && showSettings && (
          <SettingsModal
            isOpen={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            theme={activeTheme}
            onSelectTheme={handleSelectTheme}
          />
        )}
      </AutoTranslate>
    </div>
  );
};

export const LighthouseEmbed: React.FC<LighthouseEmbedProps> = ({
  apiBaseUrl = "",
  lang,
  onLangChange,
  translateHandler,
  enableServerFallback = true,
  ...shellProps
}) => {
  const outerTx = useOptionalTranslation();

  if (outerTx) {
    return <LighthouseShell {...shellProps} />;
  }

  return (
    <ApiConfigProvider apiBaseUrl={apiBaseUrl}>
      <TranslationProvider
        syncDocumentLang={Boolean(shellProps.syncUrlHash)}
        lang={lang}
        onLangChange={onLangChange}
        translateHandler={translateHandler}
        enableServerFallback={enableServerFallback}
      >
        <LighthouseShell {...shellProps} />
      </TranslationProvider>
    </ApiConfigProvider>
  );
};

export default LighthouseEmbed;
