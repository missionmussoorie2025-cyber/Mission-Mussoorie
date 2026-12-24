import { useEffect, useRef, useState } from 'react';
import { ApiConfigProvider } from '../contexts/ApiConfigContext';
import {
  AutoTranslate,
  TranslationProvider,
  useOptionalTranslation,
  useTranslation,
} from '../contexts/TranslationContext';
import { UnifiedAppHeader } from '../components/UnifiedAppHeader';
import {
  type ActiveTheme,
  isActiveTheme,
  resolveInitialTheme,
} from '../theme';
import { DashboardView } from './components/DashboardView';
import { SubjectDetailView } from './components/SubjectDetailView';
import { getSubjectById } from './data/subjects';

type AppRoute =
  | { view: 'dashboard' }
  | { view: 'subject'; subjectId: string; initialTopicId?: string };

const STORAGE_KEY = 'upsc_atlas_progress_v1';
const BOOKMARKS_STORAGE_KEY = 'upsc_bookmarks_v1';

export interface AtlasAppProps {
  theme?: ActiveTheme;
  onOpenMenu?: () => void;
  onOpenDashboard?: () => void;
  onOpenLighthouse?: () => void;
  onOpenSettings?: () => void;
}

function AtlasShell({
  theme,
  onOpenMenu,
  onOpenDashboard,
  onOpenLighthouse,
  onOpenSettings,
}: AtlasAppProps) {
  const [route, setRoute] = useState<AppRoute>({ view: 'dashboard' });
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { lang, t } = useTranslation();
  const [activeTheme, setActiveTheme] = useState<ActiveTheme>(() =>
    resolveInitialTheme(theme),
  );

  useEffect(() => {
    if (isActiveTheme(theme)) {
      setActiveTheme(theme);
    }
  }, [theme]);

  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>(
    () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
      } catch {
        return {};
      }
    },
  );

  const [bookmarkedTopics, setBookmarkedTopics] = useState<Record<string, boolean>>(
    () => {
      try {
        const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
      } catch {
        return {};
      }
    },
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedTopics));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedTopics]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarkedTopics));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedTopics]);

  const handleToggleTopic = (topicId: string) => {
    setCompletedTopics((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }));
  };

  const handleToggleBookmark = (topicId: string) => {
    setBookmarkedTopics((prev) => {
      const next = { ...prev, [topicId]: !prev[topicId] };
      if (!next[topicId]) delete next[topicId];
      return next;
    });
  };

  const handleToggleChapter = (topicIds: string[], markDone: boolean) => {
    setCompletedTopics((prev) => {
      const next = { ...prev };
      for (const id of topicIds) {
        if (markDone) {
          next[id] = true;
        } else {
          delete next[id];
        }
      }
      return next;
    });
  };

  const handleResetProgress = () => {
    setResetConfirmOpen(true);
  };

  const confirmResetProgress = () => {
    setCompletedTopics({});
    setResetConfirmOpen(false);
  };

  const handleSelectSubject = (subjectId: string, initialTopicId?: string) => {
    setRoute({ view: 'subject', subjectId, initialTopicId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleGoDashboard = () => {
    setRoute({ view: 'dashboard' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeSubject =
    route.view === 'subject' ? getSubjectById(route.subjectId) : undefined;

  const viewTransitionKey =
    route.view === 'dashboard'
      ? 'dashboard'
      : `subject-${route.subjectId}-${route.initialTopicId || 'overview'}`;

  return (
    <div
      ref={rootRef}
      className="atlas-app-root min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]"
      lang={lang}
      data-theme={activeTheme}
    >
      <AutoTranslate enabled>
      <UnifiedAppHeader
        activeApp="atlas"
        title="Atlas"
        onTitleClick={handleGoDashboard}
        onOpenMenu={onOpenMenu}
        onOpenDashboard={onOpenDashboard}
        onOpenLighthouse={onOpenLighthouse}
        onOpenAtlas={handleGoDashboard}
        onOpenSettings={onOpenSettings}
        rootRef={rootRef}
      />

      {/* Main Content View Switch */}
      <div key={viewTransitionKey} className="app-panel-enter flex-1 flex flex-col">
        {route.view === 'dashboard' && (
          <DashboardView
            completedTopics={completedTopics}
            bookmarkedTopics={bookmarkedTopics}
            onSelectSubject={handleSelectSubject}
            onResetProgress={handleResetProgress}
          />
        )}

        {route.view === 'subject' && activeSubject && (
          <SubjectDetailView
            subject={activeSubject}
            completedTopics={completedTopics}
            bookmarkedTopics={bookmarkedTopics}
            onToggleTopic={handleToggleTopic}
            onToggleBookmark={handleToggleBookmark}
            onToggleChapter={handleToggleChapter}
            onBackToDashboard={handleGoDashboard}
            onSelectSubject={handleSelectSubject}
            initialTopicId={route.initialTopicId}
          />
        )}
      </div>

      {resetConfirmOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="atlas-reset-title"
        >
          <div className="w-full max-w-sm rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 shadow-[var(--card-shadow)]">
            <h2 id="atlas-reset-title" className="text-base font-bold text-[var(--fg)]">
              Reset topic progress?
            </h2>
            <p className="mt-1.5 text-sm text-[var(--muted)]">
              This will clear all topic completion checkboxes across Atlas subjects.
            </p>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="h-9 px-3.5 rounded-lg border border-[var(--line)] bg-[var(--card)] hover:bg-[var(--row-alt)] text-xs font-semibold text-[var(--fg)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmResetProgress}
                className="h-9 px-3.5 rounded-lg bg-[var(--err-fg)] hover:opacity-90 text-xs font-semibold text-white cursor-pointer"
              >
                Reset all
              </button>
            </div>
          </div>
        </div>
      )}
      </AutoTranslate>
    </div>
  );
}

export function AtlasApp(props: AtlasAppProps) {
  const outerTx = useOptionalTranslation();

  if (outerTx) {
    return <AtlasShell {...props} />;
  }

  return (
    <ApiConfigProvider apiBaseUrl="">
      <TranslationProvider syncDocumentLang>
        <AtlasShell {...props} />
      </TranslationProvider>
    </ApiConfigProvider>
  );
}

export default AtlasApp;
