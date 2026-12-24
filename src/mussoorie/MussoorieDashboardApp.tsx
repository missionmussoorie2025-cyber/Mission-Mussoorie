import React, { useEffect, useMemo, useRef, useState } from "react";
import { get, set } from "idb-keyval";
import {
  AutoTranslate,
  useTranslation,
} from "../contexts/TranslationContext";
import { type ActiveTheme } from "../theme";
import { UnifiedAppHeader } from "../components/UnifiedAppHeader";
import { TodayDashboard } from "./components/TodayDashboard";
import { TopicsList } from "./components/TopicsList";
import { RevisionCockpit } from "./components/RevisionCockpit";
import { MocksTracker } from "./components/MocksTracker";
import { PibNexusView } from "./components/PibNexusView";
import { WhatsAppReminderModal } from "./components/WhatsAppReminderModal";
import { PineSilhouetteFooter } from "./components/PineSilhouetteFooter";
import { useFirebaseSync } from "./utils/useFirebaseSync";
import {
  AppState,
  CalcMode,
  DailyTargetState,
  MockScore,
  SyllabusItem,
  TopicAttachment,
  WhatsAppConfig,
} from "./types";
import { calculateMetrics, getIsoDate } from "./utils/calc";
import { ALL_ITEMS } from "./data/syllabus";
import {
  DEFAULT_WATI_ENDPOINT,
  DEFAULT_WATI_TEMPLATE,
  DEFAULT_WATI_TOKEN,
} from "./utils/whatsapp";

export type MussoorieTabId = "today" | "topics" | "pib" | "mocks" | "rev";

const STORAGE_KEY = "mm27_state_v2";
const LEGACY_STORAGE_KEY = "mm27";
const ZERO_RESET_SENTINEL = "mm27_zero_reset_v1";
const PENDING_CLOUD_RESET_KEY = "mm27_pending_cloud_zero_reset";

const DEFAULT_STATE: AppState = {
  theme: "system",
  mode: "corrected",
  exam: "2027-05-23",
  x: {},
  d: {},
  r: {},
  starred: {},
  notes: {},
  attachments: {},
  topicMinutes: {},
  mockScores: {},
  studySessions: [],
  targetsConfig: {
    subjectOrder: [
      "Polity",
      "Geography",
      "History",
      "Economy",
      "Optional : Public Administration",
      "Env & Ecology",
      "Sci & Tech",
      "Essay",
      "Ethics",
      "Indian Language : Gujarati",
      "Answer Writing",
      "PYQs",
      "Mock Tests",
    ],
    englishDays: [],
    aptitudeDays: [],
    visionDay: 1,
    pibDay: 10,
  },
  whatsAppConfig: {
    phone: "",
    watiEndpoint: DEFAULT_WATI_ENDPOINT,
    watiToken: DEFAULT_WATI_TOKEN,
    watiTemplateName: DEFAULT_WATI_TEMPLATE,
    watiBroadcastName: "Mission_Mussoorie_Daily_Brief",
    sendTime: "07:00",
    includeMocks: true,
    includeCsat: true,
    includeEnglish: true,
    maxTopicsCount: 5,
  },
  userProfile: {
    fullName: "IAS Aspirant",
    username: "mussoorie_2027",
    aspirantId: "MM-2027-IAS",
    optionalSubject: "Public Administration",
    targetCadre: "Home Cadre",
    motto: "LBSNAA Mussoorie 2027 • Rank 1 Mission",
    isPinEnabled: false,
    passcodePin: "",
  },
};

export interface MussoorieDashboardAppProps {
  theme: ActiveTheme;
  onSelectTheme: (nextTheme: ActiveTheme) => void;
  onOpenMenu?: () => void;
  onOpenLighthouse: () => void;
  onOpenAtlas: () => void;
  onOpenSettings?: () => void;
}

export const MussoorieDashboardApp: React.FC<MussoorieDashboardAppProps> = ({
  theme,
  onOpenMenu,
  onOpenLighthouse,
  onOpenAtlas,
}) => {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<MussoorieTabId>("today");
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { lang, t } = useTranslation();

  useFirebaseSync(state, setState, isLoaded);

  // Load state from IndexedDB (fallback to localStorage)
  useEffect(() => {
    async function loadData() {
      try {
        let loadedState: AppState = DEFAULT_STATE;

        const saved = await get(STORAGE_KEY);
        if (saved) {
          loadedState = {
            ...DEFAULT_STATE,
            ...saved,
            targetsConfig: {
              ...DEFAULT_STATE.targetsConfig,
              ...(saved.targetsConfig || {}),
            },
            whatsAppConfig: {
              ...DEFAULT_STATE.whatsAppConfig,
              ...(saved.whatsAppConfig || {}),
            },
          };
        } else {
          const lsSaved =
            localStorage.getItem(STORAGE_KEY) ||
            localStorage.getItem(LEGACY_STORAGE_KEY);
          if (lsSaved) {
            const parsed = JSON.parse(lsSaved);
            loadedState = {
              ...DEFAULT_STATE,
              ...parsed,
              targetsConfig: {
                ...DEFAULT_STATE.targetsConfig,
                ...(parsed.targetsConfig || {}),
              },
              whatsAppConfig: {
                ...DEFAULT_STATE.whatsAppConfig,
                ...(parsed.whatsAppConfig || {}),
              },
            };
          }
        }

        if (!localStorage.getItem(ZERO_RESET_SENTINEL)) {
          loadedState = {
            ...DEFAULT_STATE,
            theme: loadedState.theme,
            mode: loadedState.mode,
            exam: loadedState.exam,
            targetsConfig: loadedState.targetsConfig,
            whatsAppConfig: loadedState.whatsAppConfig,
            userProfile: loadedState.userProfile,
          };
          localStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem(LEGACY_STORAGE_KEY);
          localStorage.setItem(ZERO_RESET_SENTINEL, "1");
          localStorage.setItem(PENDING_CLOUD_RESET_KEY, "1");
          await set(STORAGE_KEY, loadedState);
        }

        const urlParams = new URLSearchParams(window.location.search);
        const syncDataParam = urlParams.get("sync");
        if (syncDataParam) {
          try {
            const decodedJson = decodeURIComponent(atob(syncDataParam));
            const synced = JSON.parse(decodedJson);
            if (synced && typeof synced.x === "object") {
              loadedState = {
                ...loadedState,
                x: { ...loadedState.x, ...synced.x },
                d: { ...loadedState.d, ...synced.d },
                r: { ...loadedState.r, ...synced.r },
                userProfile: synced.u
                  ? { ...loadedState.userProfile, ...synced.u }
                  : loadedState.userProfile,
              };
              window.history.replaceState(
                {},
                document.title,
                window.location.pathname
              );
            }
          } catch (e) {
            console.error("Failed to parse URL sync parameter", e);
          }
        }

        setState(loadedState);
      } catch (e) {
        console.error("Failed to load state from IndexedDB", e);
      } finally {
        setIsLoaded(true);
      }
    }
    loadData();
  }, []);

  // Sync to IndexedDB
  useEffect(() => {
    if (!isLoaded) return;
    async function saveData() {
      try {
        await set(STORAGE_KEY, state);
      } catch (e) {
        console.error("Failed to save state to IndexedDB", e);
      }
    }
    saveData();
  }, [state, isLoaded]);

  // Keep userProfile in sync when edited from the app side menu
  useEffect(() => {
    const onProfileUpdated = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && typeof detail === "object") {
        setState((prev) => ({
          ...prev,
          userProfile: {
            ...prev.userProfile,
            ...detail,
          },
        }));
      }
    };
    window.addEventListener("mm27-profile-updated", onProfileUpdated);
    return () =>
      window.removeEventListener("mm27-profile-updated", onProfileUpdated);
  }, []);

  const calc = useMemo(() => calculateMetrics(state), [state]);

  // Handlers
  const handleToggleTopic = (
    id: string,
    customDate?: string,
    minutes?: number
  ) => {
    if (!isLoaded) return;
    setState((prev) => {
      const isDone = Boolean(prev.x[id]);
      const newX = { ...prev.x };
      const newD = { ...prev.d };
      const newTM = { ...prev.topicMinutes };

      if (isDone) {
        delete newX[id];
        delete newD[id];
        delete newTM[id];
      } else {
        newX[id] = 1;
        newD[id] = customDate || newD[id] || getIsoDate();
        if (minutes !== undefined) {
          newTM[id] = minutes;
        }
      }

      return {
        ...prev,
        x: newX,
        d: newD,
        topicMinutes: newTM,
      };
    });
  };

  const handleSaveAttachment = (
    id: string,
    attachment: TopicAttachment | null
  ) => {
    if (!isLoaded) return;
    setState((prev) => {
      const newAttachments = { ...(prev.attachments || {}) };
      if (attachment) {
        newAttachments[id] = attachment;
      } else {
        delete newAttachments[id];
      }
      return {
        ...prev,
        attachments: newAttachments,
      };
    });
  };

  const handleUpdateDailyTargets = (dailyTargets: DailyTargetState) => {
    if (!isLoaded) return;
    setState((prev) => ({
      ...prev,
      dailyTargets,
    }));
  };

  const handleUpdateCompletionDate = (id: string, newDate: string) => {
    setState((prev) => ({
      ...prev,
      d: {
        ...prev.d,
        [id]: newDate,
      },
    }));
  };

  const handleToggleStar = (id: string) => {
    setState((prev) => ({
      ...prev,
      starred: {
        ...prev.starred,
        [id]: !prev.starred?.[id],
      },
    }));
  };

  const handleSaveNote = (id: string, noteText: string) => {
    setState((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [id]: noteText,
      },
    }));
  };

  const handleLogRevision = (id: string, revIndex: number) => {
    setState((prev) => {
      const existing = prev.r[id]
        ? [...prev.r[id]]
        : [0, 0, 0, 0, 0, 0, 0, 0];
      existing[revIndex] = existing[revIndex] ? 0 : 1;
      return {
        ...prev,
        r: {
          ...prev.r,
          [id]: existing,
        },
      };
    });
  };

  const handleLogAllDueRevisions = () => {
    setState((prev) => {
      const newR = { ...prev.r };
      calc.revisionsDue.forEach(({ item, revIndex }) => {
        if (revIndex >= 0) {
          const arr = newR[item.id]
            ? [...newR[item.id]]
            : [0, 0, 0, 0, 0, 0, 0, 0];
          arr[revIndex] = 1;
          newR[item.id] = arr;
        }
      });
      return {
        ...prev,
        r: newR,
      };
    });
  };

  const handleSaveMockScore = (id: string, score: MockScore) => {
    setState((prev) => ({
      ...prev,
      mockScores: {
        ...prev.mockScores,
        [id]: score,
      },
    }));
  };

  const handleAddTopic = (newItem: {
    subj: string;
    sec: string;
    topic: string;
    m: number;
  }) => {
    const secCfg = ALL_ITEMS.find((it) => it.sec === newItem.sec);
    const customId = `custom_${Date.now()}`;
    const customItem: SyllabusItem = {
      id: customId,
      k: secCfg ? secCfg.k : "custom",
      subj: newItem.subj,
      sec: newItem.sec,
      row: 2000 + ((state.customItems || []).length + 1),
      m: newItem.m,
      topic: newItem.topic,
    };
    setState((prev) => ({
      ...prev,
      customItems: [...(prev.customItems || []), customItem],
    }));
  };

  const handleEditTopic = (id: string, newTitle: string) => {
    setState((prev) => ({
      ...prev,
      editedTopics: {
        ...(prev.editedTopics || {}),
        [id]: newTitle,
      },
    }));
  };

  const handleDeleteTopic = (id: string) => {
    setState((prev) => ({
      ...prev,
      deletedItemIds: {
        ...(prev.deletedItemIds || {}),
        [id]: true,
      },
    }));
  };

  const handleLogStudySession = (
    minutes: number,
    subject: string,
    note?: string
  ) => {
    const todayStr = getIsoDate();
    const newSession = {
      id: `sess_${Date.now()}`,
      date: todayStr,
      minutes,
      subject,
      note,
    };
    setState((prev) => ({
      ...prev,
      studySessions: [...(prev.studySessions || []), newSession],
    }));
  };

  const handleUpdateWhatsAppConfig = (cfg: WhatsAppConfig) => {
    if (!isLoaded) return;
    setState((prev) => ({
      ...prev,
      whatsAppConfig: cfg,
    }));
  };

  const navTabs: Array<{
    id: MussoorieTabId;
    label: string;
    shortLabel?: string;
    badge?: number;
  }> = [
    { id: "today", label: t("Overview"), shortLabel: t("Overview") },
    { id: "topics", label: t("Study Plan"), shortLabel: t("Plan") },
    { id: "pib", label: t("PIB Nexus"), shortLabel: t("PIB") },
    { id: "mocks", label: t("Mocks & PYQs"), shortLabel: t("Mocks") },
    {
      id: "rev",
      label: t("Revision"),
      shortLabel: t("Revision"),
      badge: calc.revisionsDue.length > 0 ? calc.revisionsDue.length : undefined,
    },
  ];

  const tabsBar = (
    <div className="tabs" role="tablist" aria-label={t("Dashboard sections")}>
      {navTabs.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={activeTab === item.id}
          onClick={() => setActiveTab(item.id)}
        >
          <span className="tab-label-full">{item.label}</span>
          <span className="tab-label-short">{item.shortLabel || item.label}</span>
          {item.badge !== undefined && (
            <span className="ml-1.5 inline-flex items-center justify-center px-1.5 py-0.5 leading-none rounded-full text-[11px] font-bold bg-[var(--warm-bg)] text-[var(--warm-fg)] border border-[var(--warm-line)]">
              {item.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  );

  return (
    <div
      ref={rootRef}
      className="mussoorie-app-root min-h-screen flex flex-col"
      lang={lang}
      data-theme={theme}
    >
      <AutoTranslate enabled>
        <UnifiedAppHeader
          activeApp="dashboard"
          title="Mission Mussoorie 2027"
          onTitleClick={() => setActiveTab("today")}
          onOpenMenu={onOpenMenu}
          onOpenDashboard={() => setActiveTab("today")}
          onOpenLighthouse={onOpenLighthouse}
          onOpenAtlas={onOpenAtlas}
          rootRef={rootRef}
          tabsSlot={tabsBar}
        />

        <div className="wrap flex-1">
          {!isLoaded ? (
            <div className="py-20 flex items-center justify-center">
              <div className="neu-card px-8 py-6 flex flex-col items-center gap-4">
                <div className="w-10 h-10 border-4 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
                <span className="text-sm font-medium text-[var(--fg)]">
                  {t("Loading your preparation cockpit...")}
                </span>
              </div>
            </div>
          ) : (
            <main key={activeTab} className="app-panel-enter w-full">
              {activeTab === "today" && (
                <TodayDashboard
                  calc={calc}
                  state={state}
                  onToggleTopic={handleToggleTopic}
                  onSaveAttachment={handleSaveAttachment}
                  onLogStudySession={handleLogStudySession}
                  onUpdateDailyTargets={handleUpdateDailyTargets}
                  onNavigateToTab={(tab) => setActiveTab(tab as MussoorieTabId)}
                  onOpenWhatsAppModal={() => setIsWhatsAppOpen(true)}
                />
              )}

              {activeTab === "topics" && (
                <TopicsList
                  calc={calc}
                  state={state}
                  onToggleTopic={handleToggleTopic}
                  onToggleStar={handleToggleStar}
                  onSaveNote={handleSaveNote}
                  onSaveAttachment={handleSaveAttachment}
                  onLogRevision={handleLogRevision}
                  onUpdateCompletionDate={handleUpdateCompletionDate}
                  onAddTopic={handleAddTopic}
                  onEditTopic={handleEditTopic}
                  onDeleteTopic={handleDeleteTopic}
                  onOpenPib={() => setActiveTab("pib")}
                />
              )}

              {activeTab === "pib" && (
                <PibNexusView />
              )}

              {activeTab === "rev" && (
                <RevisionCockpit
                  calc={calc}
                  state={state}
                  onLogRevision={handleLogRevision}
                  onLogAllDueRevisions={handleLogAllDueRevisions}
                />
              )}

              {activeTab === "mocks" && (
                <MocksTracker
                  calc={calc}
                  state={state}
                  onToggleTopic={handleToggleTopic}
                  onSaveMockScore={handleSaveMockScore}
                />
              )}

              <WhatsAppReminderModal
                isOpen={isWhatsAppOpen}
                onClose={() => setIsWhatsAppOpen(false)}
                calc={calc}
                state={state}
                onUpdateWhatsAppConfig={handleUpdateWhatsAppConfig}
              />
            </main>
          )}
        </div>

        <PineSilhouetteFooter />
      </AutoTranslate>
    </div>
  );
};

export default MussoorieDashboardApp;
