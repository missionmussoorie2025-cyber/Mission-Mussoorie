import React, { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { App as CapApp } from "@capacitor/app";
import { LighthouseEmbed, type LighthouseTabId } from "./LighthouseEmbed";
import { AtlasApp } from "./atlas/AtlasApp";
import { MussoorieDashboardApp } from "./mussoorie/MussoorieDashboardApp";
import { AppSideMenu } from "./components/AppSideMenu";
import { ApiConfigProvider, getDefaultApiBaseUrl } from "./contexts/ApiConfigContext";
import {
  LANG_STORAGE_KEY,
  TranslationProvider,
  readInitialLang,
} from "./contexts/TranslationContext";
import type { AppLang } from "./i18n/staticTranslations";
import {
  type ActiveTheme,
  THEME_STORAGE_KEY,
  isActiveTheme,
  persistTheme,
  resolveInitialTheme,
} from "./theme";

type ActiveApp = "dashboard" | "lighthouse" | "atlas";

function resolveAppFromHash(): {
  app: ActiveApp;
  lighthouseTab?: LighthouseTabId;
} {
  if (typeof window === "undefined") return { app: "dashboard" };
  const hash = (window.location.hash || "").toLowerCase().replace(/^#/, "");
  if (hash === "atlas" || hash.startsWith("atlas/")) {
    return { app: "atlas" };
  }
  if (
    hash === "lighthouse" ||
    hash === "prelims" ||
    hash === "mains" ||
    hash === "optional" ||
    hash === "personality"
  ) {
    const tab: LighthouseTabId =
      hash === "mains" || hash === "optional" || hash === "personality"
        ? hash
        : "prelims";
    return { app: "lighthouse", lighthouseTab: tab };
  }
  return { app: "dashboard" };
}

export default function App() {
  const initialRoute = resolveAppFromHash();
  const [activeApp, setActiveApp] = useState<ActiveApp>(initialRoute.app);
  const [lastLighthouseTab, setLastLighthouseTab] = useState<LighthouseTabId>(
    initialRoute.lighthouseTab || "prelims"
  );
  const [activeTheme, setActiveTheme] = useState<ActiveTheme>(() =>
    resolveInitialTheme()
  );
  const [activeLang, setActiveLang] = useState<AppLang>(() =>
    readInitialLang("en")
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const handleThemeChange = (nextTheme: ActiveTheme) => {
    setActiveTheme(nextTheme);
    persistTheme(nextTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", activeTheme);
    document.documentElement.classList.toggle("dark", activeTheme === "dark");
  }, [activeTheme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY && isActiveTheme(e.newValue)) {
        setActiveTheme(e.newValue);
      } else if (
        e.key === LANG_STORAGE_KEY &&
        (e.newValue === "en" || e.newValue === "hi" || e.newValue === "gu")
      ) {
        setActiveLang(e.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.body.classList.add("lighthouse-app");
    return () => {
      document.body.classList.remove("lighthouse-app");
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveAppFromHash();
      setActiveApp(next.app);
      if (next.lighthouseTab) {
        setLastLighthouseTab(next.lighthouseTab);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let listenerHandle: { remove: () => Promise<void> } | null = null;
    CapApp.addListener("backButton", ({ canGoBack }) => {
      if (menuOpen) {
        setMenuOpen(false);
        return;
      }
      if (canGoBack && window.history.length > 1) {
        window.history.back();
        return;
      }
      if (activeApp !== "dashboard") {
        setActiveApp("dashboard");
        try {
          window.location.hash = "dashboard";
        } catch {
          // Ignore hash write restrictions
        }
        return;
      }
      void CapApp.exitApp();
    }).then((handle) => {
      listenerHandle = handle;
    });
    return () => {
      if (listenerHandle) {
        void listenerHandle.remove();
      }
    };
  }, [activeApp, menuOpen]);

  const updateHash = (hashValue: string) => {
    if (typeof window === "undefined") return;
    try {
      window.location.hash = hashValue;
    } catch {
      // Ignore hash write restrictions in sandboxed iframes
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleOpenDashboard = () => {
    setActiveApp("dashboard");
    updateHash("dashboard");
  };

  const handleOpenAtlas = () => {
    setActiveApp("atlas");
    updateHash("atlas");
  };

  const handleOpenLighthouse = () => {
    setActiveApp("lighthouse");
    updateHash(lastLighthouseTab);
  };

  return (
    <ApiConfigProvider apiBaseUrl={getDefaultApiBaseUrl()}>
      <TranslationProvider
        syncDocumentLang
        lang={activeLang}
        onLangChange={setActiveLang}
      >
        <div key={activeApp} className="app-panel-enter">
          {activeApp === "dashboard" ? (
            <MussoorieDashboardApp
              theme={activeTheme}
              onSelectTheme={handleThemeChange}
              onOpenMenu={() => setMenuOpen(true)}
              onOpenLighthouse={handleOpenLighthouse}
              onOpenAtlas={handleOpenAtlas}
            />
          ) : activeApp === "atlas" ? (
            <AtlasApp
              theme={activeTheme}
              onOpenMenu={() => setMenuOpen(true)}
              onOpenDashboard={handleOpenDashboard}
              onOpenLighthouse={handleOpenLighthouse}
            />
          ) : (
            <LighthouseEmbed
              syncUrlHash
              initialTab={lastLighthouseTab}
              theme={activeTheme}
              lang={activeLang}
              onLangChange={setActiveLang}
              onThemeChange={handleThemeChange}
              onTabChange={setLastLighthouseTab}
              onOpenMenu={() => setMenuOpen(true)}
              onOpenDashboard={handleOpenDashboard}
              onOpenAtlas={handleOpenAtlas}
            />
          )}
        </div>

        <AppSideMenu
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
          theme={activeTheme}
          onSelectTheme={handleThemeChange}
        />
      </TranslationProvider>
    </ApiConfigProvider>
  );
}
