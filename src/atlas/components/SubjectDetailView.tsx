import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Filter,
  Search,
  Star,
  Target,
} from 'lucide-react';
import {
  SyllabusChapter,
  SyllabusTopic,
  UPSC_SUBJECTS,
  UpscSubject,
  getAllTopicIds,
} from '../data/subjects';
import { ANCIENT_HISTORY_CHAPTERS } from '../data/ancientHistory';
import { MEDIEVAL_HISTORY_CHAPTERS } from '../data/medievalHistory';
import { MODERN_HISTORY_CHAPTERS } from '../data/modernHistory';
import { ART_CULTURE_CHAPTERS } from '../data/artCulture';
import { ChapterReaderView } from './ChapterReaderView';
import { SubjectArtwork } from './SubjectArtwork';

interface SubjectDetailViewProps {
  subject: UpscSubject;
  completedTopics: Record<string, boolean>;
  bookmarkedTopics?: Record<string, boolean>;
  onToggleTopic: (topicId: string) => void;
  onToggleBookmark?: (topicId: string) => void;
  onToggleChapter: (topicIds: string[], markDone: boolean) => void;
  onBackToDashboard: () => void;
  onSelectSubject: (subjectId: string) => void;
  initialTopicId?: string;
}

type StatusFilter = 'all' | 'pending' | 'completed' | 'bookmarked';
type StageFilter = 'all' | 'prelims' | 'mains' | 'both';

export const SubjectDetailView: React.FC<SubjectDetailViewProps> = ({
  subject,
  completedTopics,
  bookmarkedTopics = {},
  onToggleTopic,
  onToggleBookmark,
  onToggleChapter,
  onBackToDashboard,
  onSelectSubject,
  initialTopicId,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');
  const [query, setQuery] = useState('');
  const [collapsedChapters, setCollapsedChapters] = useState<Record<string, boolean>>({});

  // Flatten all topics in order for seamless next/prev navigation
  const flatTopicsList = useMemo(() => {
    const list: Array<{ topic: SyllabusTopic; chapter: SyllabusChapter }> = [];
    for (const ch of subject.chapters) {
      for (const t of ch.topics) {
        list.push({ topic: t, chapter: ch });
      }
    }
    return list;
  }, [subject.chapters]);

  // If initialTopicId is provided, select it
  const [selectedTopic, setSelectedTopic] = useState<{
    topic: SyllabusTopic;
    chapter: SyllabusChapter;
  } | null>(() => {
    if (initialTopicId) {
      const found = flatTopicsList.find((item) => item.topic.id === initialTopicId);
      if (found) return found;
    }
    return null;
  });

  useEffect(() => {
    if (initialTopicId) {
      const found = flatTopicsList.find((item) => item.topic.id === initialTopicId);
      setSelectedTopic(found || null);
    } else {
      setSelectedTopic(null);
    }
    setQuery('');
    setStatusFilter('all');
    setStageFilter('all');
  }, [subject.id, initialTopicId, flatTopicsList]);

  const allTopicIds = useMemo(() => getAllTopicIds(subject), [subject]);
  const doneCount = useMemo(
    () => allTopicIds.filter((id) => completedTopics[id]).length,
    [allTopicIds, completedTopics],
  );
  const progressPct =
    allTopicIds.length > 0 ? Math.round((doneCount / allTopicIds.length) * 100) : 0;

  const normalizedQuery = query.trim().toLowerCase();

  const currentTopicIndex = useMemo(() => {
    if (!selectedTopic) return -1;
    return flatTopicsList.findIndex((item) => item.topic.id === selectedTopic.topic.id);
  }, [flatTopicsList, selectedTopic]);

  const handleNavigateTopic = (direction: 'prev' | 'next') => {
    if (currentTopicIndex === -1) return;
    const nextIdx = direction === 'prev' ? currentTopicIndex - 1 : currentTopicIndex + 1;
    if (nextIdx >= 0 && nextIdx < flatTopicsList.length) {
      setSelectedTopic(flatTopicsList[nextIdx]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenChapterWithDiagrams = (targetChapter: SyllabusChapter) => {
    const firstTopic = targetChapter.topics[0];
    if (firstTopic) {
      setSelectedTopic({ topic: firstTopic, chapter: targetChapter });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleCollapse = (chId: string) => {
    setCollapsedChapters((prev) => ({
      ...prev,
      [chId]: !prev[chId],
    }));
  };

  const handleExpandAll = () => setCollapsedChapters({});
  const handleCollapseAll = () => {
    const all: Record<string, boolean> = {};
    for (const ch of subject.chapters) {
      all[ch.id] = true;
    }
    setCollapsedChapters(all);
  };

  const filteredChapters = useMemo(() => {
    return subject.chapters
      .map((ch) => {
        const filteredTopics = ch.topics.filter((t) => {
          const isDone = Boolean(completedTopics[t.id]);
          const isBookmarked = Boolean(bookmarkedTopics[t.id]);

          // Status filter
          if (statusFilter === 'completed' && !isDone) return false;
          if (statusFilter === 'pending' && isDone) return false;
          if (statusFilter === 'bookmarked' && !isBookmarked) return false;

          // Stage filter
          if (stageFilter !== 'all' && t.stage !== stageFilter) return false;

          // Search query
          if (!normalizedQuery) return true;
          return (
            t.title.toLowerCase().includes(normalizedQuery) ||
            t.no.toLowerCase().includes(normalizedQuery) ||
            ch.title.toLowerCase().includes(normalizedQuery)
          );
        });

        return {
          ...ch,
          topics: filteredTopics,
        };
      })
      .filter((ch) => ch.topics.length > 0 || !normalizedQuery);
  }, [subject.chapters, statusFilter, stageFilter, normalizedQuery, completedTopics, bookmarkedTopics]);

  const currentIdx = UPSC_SUBJECTS.findIndex((s) => s.id === subject.id);
  const nextSubject =
    currentIdx >= 0 ? UPSC_SUBJECTS[(currentIdx + 1) % UPSC_SUBJECTS.length] : null;

  const isChapterComplete = (ch: SyllabusChapter) =>
    ch.topics.length > 0 && ch.topics.every((t) => completedTopics[t.id]);

  // WHEN CLICKING A CHAPTER/TOPIC: OPEN IN SAME PANE (NO TINY POPUP MODAL)
  if (selectedTopic) {
    return (
      <ChapterReaderView
        topic={selectedTopic.topic}
        chapter={selectedTopic.chapter}
        subject={subject}
        isCompleted={Boolean(completedTopics[selectedTopic.topic.id])}
        isBookmarked={Boolean(bookmarkedTopics[selectedTopic.topic.id])}
        onToggleCompleted={onToggleTopic}
        onToggleBookmark={onToggleBookmark || (() => {})}
        onBack={() => {
          setSelectedTopic(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateTopic={handleNavigateTopic}
        hasPrevTopic={currentTopicIndex > 0}
        hasNextTopic={currentTopicIndex < flatTopicsList.length - 1}
      />
    );
  }

  return (
    <div className="flex-1 bg-[var(--bg)] text-[var(--fg)] transition-colors">
      <div className="max-w-[1180px] mx-auto px-[12px] sm:px-[16px] pt-1 sm:pt-2 pb-20">
        {/* Top Breadcrumb + Back Action */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13px] text-[var(--muted)]"
          >
            <button
              type="button"
              onClick={onBackToDashboard}
              className="hover:text-[var(--fg)] hover:underline cursor-pointer"
            >
              All Subjects
            </button>
            <span aria-hidden="true">/</span>
            <span>{subject.paperLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[var(--fg)]">{subject.title}</span>
          </nav>

          <button
            type="button"
            onClick={onBackToDashboard}
            className="h-8 px-3 rounded-xl border border-[var(--line)] bg-[var(--card)] hover:bg-[var(--row-alt)] text-[13px] font-semibold text-[var(--fg)] inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-[var(--neo-btn-shadow)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </button>
        </div>

        {/* Subject Hero Banner */}
        <section className="relative mt-4 min-h-[196px] rounded-[22px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-[var(--card-shadow)] flex flex-col justify-end p-5 sm:p-7">
          <SubjectArtwork
            subjectId={subject.id}
            theme={subject.theme}
            variant="light"
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[var(--sel-fg)]">
                  {subject.paperLabel} · Complete Chapter &amp; Topic Notes
                </span>
              </div>
              <h1
                className="mt-1.5 font-display text-[clamp(24px,3.2vw,32px)] font-extrabold leading-[1.15] text-[var(--fg)] tracking-[-0.02em]"
                style={{ textWrap: 'balance' }}
              >
                {subject.title}
              </h1>
              <p className="mt-2 text-[14.5px] sm:text-[15px] text-[var(--muted)] leading-[1.5] max-w-[62ch]">
                {subject.description}
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-3 text-[12.5px] font-mono-tabular font-semibold text-[var(--muted)]">
                <span className="bg-[var(--row-alt)] text-[var(--fg)] px-2 py-0.5 rounded-md border border-[var(--line)]">
                  {subject.chapterCount} chapters
                </span>
                <span aria-hidden="true" className="text-[var(--muted)]">
                  ·
                </span>
                <span className="bg-[var(--row-alt)] text-[var(--fg)] px-2 py-0.5 rounded-md border border-[var(--line)]">
                  {subject.topicCount} syllabus topics
                </span>
                {subject.diagramCount && (
                  <>
                    <span aria-hidden="true" className="text-[var(--muted)]">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const firstChapterWithDiagrams =
                          subject.chapters.find((c) => c.hasDiagramAtlas) || subject.chapters[0];
                        if (firstChapterWithDiagrams) {
                          handleOpenChapterWithDiagrams(firstChapterWithDiagrams);
                        }
                      }}
                      className="text-[var(--sel-fg)] hover:underline inline-flex items-center gap-1 font-sans cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>{subject.diagramCount} Embedded Diagram Plates &amp; Figures</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Circular Progress Indicator */}
            <div className="flex items-center gap-4 shrink-0 self-start sm:self-end bg-[var(--atlas-nav-bg)] backdrop-blur-xs border border-[var(--line)] rounded-2xl px-4 py-3 shadow-[var(--card-shadow)]">
              <div
                aria-label={`${progressPct}% completed`}
                className="w-[62px] h-[62px] rounded-full grid place-items-center transition-all duration-300"
                style={{
                  background: `conic-gradient(var(--atlas-progress-fill) ${progressPct}%, var(--atlas-track-bg) 0)`,
                }}
              >
                <div className="w-[48px] h-[48px] rounded-full bg-[var(--card)] flex flex-col items-center justify-center text-[var(--fg)]">
                  <span className="font-mono-tabular text-sm font-bold leading-none">
                    {progressPct}%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--fg)]">Syllabus Progress</p>
                <p className="mt-0.5 text-xs font-mono-tabular text-[var(--muted)]">
                  {doneCount} / {allTopicIds.length} topics read
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Search Bar */}
        <div className="mt-6 flex flex-col gap-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Status Segmented Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[var(--card)] border border-[var(--line)] shadow-[var(--card-shadow)] self-start">
              {(
                [
                  { key: 'all', label: `All Topics (${allTopicIds.length})` },
                  { key: 'pending', label: `Pending (${allTopicIds.length - doneCount})` },
                  { key: 'completed', label: `Completed (${doneCount})` },
                  {
                    key: 'bookmarked',
                    label: `Bookmarked (${
                      allTopicIds.filter((id) => bookmarkedTopics[id]).length
                    })`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    statusFilter === tab.key
                      ? 'bg-[var(--cnt-bg)] text-[var(--cnt-fg)]'
                      : 'text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--row-alt)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search topics in ${subject.title}...`}
                aria-label={`Search topics in ${subject.title}`}
                className="w-full h-9 pl-8 pr-3 rounded-xl bg-[var(--card)] border border-[var(--line)] text-[14px] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] shadow-[var(--card-shadow)]"
              />
            </div>
          </div>

          {/* Sub-Filters: Stage & Accordion */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <div className="flex items-center gap-1.5 text-[13px] text-[var(--muted)] flex-wrap">
              <Filter className="w-3.5 h-3.5 text-[var(--muted)]" />
              <span className="font-medium mr-1">Stage filter:</span>
              {(
                [
                  { key: 'all', label: 'All Stages' },
                  { key: 'both', label: 'Both (P+M)' },
                  { key: 'prelims', label: 'Prelims Only' },
                  { key: 'mains', label: 'Mains Only' },
                ] as const
              ).map((st) => (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => setStageFilter(st.key)}
                  className={`px-2.5 py-1 rounded-md text-[12px] font-medium border cursor-pointer transition-colors ${
                    stageFilter === st.key
                      ? 'border-[var(--sel-line)] bg-[var(--sel-bg)] text-[var(--sel-fg)] font-semibold'
                      : 'border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:bg-[var(--row-alt)] hover:text-[var(--fg)]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-[13px]">
              <button
                type="button"
                onClick={handleExpandAll}
                className="text-[var(--muted)] hover:text-[var(--fg)] hover:underline cursor-pointer"
              >
                Expand all
              </button>
              <span className="text-[var(--line)]">·</span>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="text-[var(--muted)] hover:text-[var(--fg)] hover:underline cursor-pointer"
              >
                Collapse all
              </button>
            </div>
          </div>
        </div>

        {/* Chapters & Topics List */}
        {filteredChapters.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-10 text-center shadow-[var(--card-shadow)]">
            <BookOpen className="w-8 h-8 text-[var(--muted)] mx-auto mb-2" />
            <p className="font-display text-base font-semibold text-[var(--fg)]">
              No topics match your current filter or search query
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Try resetting the stage filter or clearing the search box.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setStageFilter('all');
                setQuery('');
              }}
              className="mt-4 h-8 px-4 rounded-lg bg-[var(--cnt-bg)] text-[var(--cnt-fg)] text-xs font-semibold cursor-pointer shadow-xs hover:bg-[var(--accent-hover)]"
            >
              Show all chapters &amp; topics
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {filteredChapters.map((chapter) => {
              const isCollapsed = Boolean(collapsedChapters[chapter.id]);
              const chapterTotal = chapter.topics.length;
              const chapterDone = chapter.topics.filter(
                (t) => completedTopics[t.id],
              ).length;
              const allDone = isChapterComplete(chapter);
              const chapterTopicIds = chapter.topics.map((t) => t.id);

              return (
                <article
                  key={chapter.id}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--card)] overflow-hidden shadow-[var(--card-shadow)] transition-all"
                >
                  {/* Chapter Header */}
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--card)]">
                    <div
                      className="flex items-start gap-3 flex-1 min-w-0 cursor-pointer select-none"
                      onClick={() => handleToggleCollapse(chapter.id)}
                    >
                      <span
                        className="atlas-ch-badge w-8 h-8 rounded-xl shrink-0 grid place-items-center text-xs font-mono font-bold text-white shadow-2xs"
                        style={{ backgroundColor: chapter.color || '#1E3554' }}
                      >
                        {String(chapter.number).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h2 className="font-display text-[17px] sm:text-[19px] font-bold text-[var(--fg)] leading-snug tracking-[-0.01em]">
                            {chapter.title}
                          </h2>
                          {isCollapsed ? (
                            <ChevronDown className="w-4 h-4 text-[var(--muted)] shrink-0" />
                          ) : (
                            <ChevronUp className="w-4 h-4 text-[var(--muted)] shrink-0" />
                          )}
                        </div>
                        <p className="mt-0.5 text-[13px] text-[var(--muted)] line-clamp-1">
                          {chapter.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                      <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-[var(--row-alt)] text-[var(--muted)] border border-[var(--line)]">
                        {chapterDone}/{chapterTotal} done
                      </span>

                      <button
                        type="button"
                        onClick={() => onToggleChapter(chapterTopicIds, !allDone)}
                        className={`h-7 px-2.5 rounded-lg border text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                          allDone
                            ? 'border-[var(--ok-line)] bg-[var(--ok-bg)] text-[var(--ok-fg)] hover:opacity-90'
                            : 'border-[var(--line)] bg-[var(--row-alt)] text-[var(--fg)] hover:border-[var(--sel-line)]'
                        }`}
                      >
                        {allDone ? 'Chapter Done ✓' : 'Mark all done'}
                      </button>
                    </div>
                  </div>

                  {/* Topics List (Collapsible) */}
                  {!isCollapsed && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 border-t border-[var(--line)]">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                        {chapter.topics.map((topic) => {
                          const checked = Boolean(completedTopics[topic.id]);
                          const bookmarked = Boolean(bookmarkedTopics[topic.id]);

                          return (
                            <div
                              key={topic.id}
                              className={`group flex items-center justify-between gap-2.5 rounded-xl border p-2.5 transition-all ${
                                checked
                                  ? 'border-[var(--ok-line)] bg-[var(--ok-bg)]'
                                  : 'border-[var(--line)] bg-[var(--row-alt)] hover:bg-[var(--card)] hover:border-[var(--sel-line)]'
                              }`}
                            >
                              {/* Left Checkbox */}
                              <button
                                type="button"
                                onClick={() => onToggleTopic(topic.id)}
                                aria-label={
                                  checked
                                    ? `Mark ${topic.title} as incomplete`
                                    : `Mark ${topic.title} as completed`
                                }
                                className={`w-5 h-5 rounded-md shrink-0 grid place-items-center border transition-colors cursor-pointer ${
                                  checked
                                    ? 'bg-[var(--ok-fg)] border-[var(--ok-fg)] text-[var(--cnt-fg)]'
                                    : 'bg-[var(--card)] border-[var(--line)] text-transparent hover:border-[var(--accent)]'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </button>

                              {/* Center Topic Title & Number (Click to open Study Reader in Same Pane) */}
                              <button
                                type="button"
                                onClick={() => setSelectedTopic({ topic, chapter })}
                                className="flex-1 min-w-0 text-left cursor-pointer group/title"
                              >
                                <div className="flex items-center gap-1.5 mb-0.5">
                                  <span className="font-mono text-[11px] font-bold text-[var(--muted)] group-hover/title:text-[var(--accent)] transition-colors">
                                    {topic.no}
                                  </span>
                                  <span
                                    className={`px-1.5 py-0.2 rounded text-[9.5px] font-semibold uppercase border ${
                                      topic.stage === 'prelims'
                                        ? 'bg-[var(--warm-bg)] border-[var(--warm-line)] text-[var(--warm-fg)]'
                                        : topic.stage === 'mains'
                                        ? 'bg-[var(--atlas-mains-bg)] border-[var(--atlas-mains-line)] text-[var(--atlas-mains-fg)]'
                                        : 'bg-[var(--card)] border-[var(--line)] text-[var(--muted)]'
                                    }`}
                                  >
                                    {topic.stage === 'both' ? 'P+M' : topic.stage}
                                  </span>
                                </div>
                                <p
                                  className={`text-[13.5px] sm:text-[14px] font-medium leading-[1.42] line-clamp-2 ${
                                    checked
                                      ? 'text-[var(--ok-fg)]'
                                      : 'text-[var(--fg)] group-hover/title:text-[var(--accent)] transition-colors'
                                  }`}
                                >
                                  {topic.title}
                                </p>
                              </button>

                              {/* Right Actions: Diagram Badge & Bookmark */}
                              <div className="flex items-center gap-1 shrink-0">
                                {(() => {
                                  if (
                                    subject.id === 'geography' &&
                                    topic.diagramPlateIndex !== undefined
                                  ) {
                                    const diagramBadgeMap: Record<string, string> = {
                                      '1.1': '10 Diagrams',
                                      '1.2': '4 Diagrams',
                                      '1.3': '4 Diagrams',
                                      '2.1': '5 Diagrams',
                                      '2.2': '4 Diagrams',
                                      '2.3': '4 Diagrams',
                                      '2.4': '3 Diagrams',
                                    };
                                    const badgeText =
                                      diagramBadgeMap[topic.no] || 'Diagrams Embedded';
                                    return (
                                      <button
                                        type="button"
                                        onClick={() => setSelectedTopic({ topic, chapter })}
                                        title={`Read Chapter with ${badgeText} Embedded`}
                                        className="h-6 px-1.5 rounded bg-[var(--sel-bg)] hover:opacity-90 border border-[var(--sel-line)] text-[var(--sel-fg)] text-[10px] font-mono font-bold whitespace-nowrap cursor-pointer transition-colors"
                                      >
                                        {badgeText}
                                      </button>
                                    );
                                  }

                                  if (
                                    (subject.id === 'ancient-history' &&
                                      ANCIENT_HISTORY_CHAPTERS[topic.no]) ||
                                    (subject.id === 'medieval-history' &&
                                      MEDIEVAL_HISTORY_CHAPTERS[topic.no]) ||
                                    (subject.id === 'modern-history' &&
                                      MODERN_HISTORY_CHAPTERS[topic.no]) ||
                                    (subject.id === 'art-culture' &&
                                      ART_CULTURE_CHAPTERS[topic.no])
                                  ) {
                                    const chapterMap =
                                      subject.id === 'ancient-history'
                                        ? ANCIENT_HISTORY_CHAPTERS
                                        : subject.id === 'medieval-history'
                                        ? MEDIEVAL_HISTORY_CHAPTERS
                                        : subject.id === 'modern-history'
                                        ? MODERN_HISTORY_CHAPTERS
                                        : ART_CULTURE_CHAPTERS;
                                    const diagCount = chapterMap[
                                      topic.no
                                    ].sections.filter(
                                      (s) => Boolean(s.customDiagramId),
                                    ).length;
                                    const badgeText =
                                      diagCount > 0
                                        ? `${diagCount} ${diagCount === 1 ? 'Diagram' : 'Diagrams'}`
                                        : 'Full Notes';
                                    return (
                                      <button
                                        type="button"
                                        onClick={() => setSelectedTopic({ topic, chapter })}
                                        title={`Read Notes with ${badgeText} Embedded`}
                                        className="h-6 px-1.5 rounded bg-[var(--sel-bg)] hover:opacity-90 border border-[var(--sel-line)] text-[var(--sel-fg)] text-[10px] font-mono font-bold whitespace-nowrap cursor-pointer transition-colors"
                                      >
                                        {badgeText}
                                      </button>
                                    );
                                  }

                                  return null;
                                })()}

                                {/* Bookmark toggle */}
                                {onToggleBookmark && (
                                  <button
                                    type="button"
                                    onClick={() => onToggleBookmark(topic.id)}
                                    aria-label="Bookmark topic"
                                    className={`w-6 h-6 rounded grid place-items-center cursor-pointer transition-colors ${
                                      bookmarked
                                        ? 'text-[var(--warm-fg)]'
                                        : 'text-[var(--muted)] opacity-50 hover:opacity-100'
                                    }`}
                                  >
                                    <Star
                                      className={`w-3.5 h-3.5 ${
                                        bookmarked ? 'fill-current' : ''
                                      }`}
                                    />
                                  </button>
                                )}

                                {/* Open Study Notes in same pane */}
                                <button
                                  type="button"
                                  onClick={() => setSelectedTopic({ topic, chapter })}
                                  title="Read Full Notes, Diagrams & Questions"
                                  className="h-6 px-2 rounded bg-[var(--card)] hover:bg-[var(--sel-bg)] border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                  <Eye className="w-3 h-3" />
                                  <span className="hidden sm:inline">Read</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Chapter Embedded Diagrams & Full Notes Callout */}
                      {chapter.hasDiagramAtlas && (
                        <div className="mt-4 rounded-xl border border-[var(--sel-line)] bg-[var(--sel-bg)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <Compass className="w-5 h-5 text-[var(--sel-fg)] shrink-0" />
                            <div>
                              <p className="text-xs font-bold text-[var(--sel-fg)]">
                                {chapter.number === 1
                                  ? 'Chapter 01 · Full Notes & 18 Embedded Pen Diagrams Across All 3 Topics'
                                  : chapter.number === 2
                                  ? 'Chapter 02 · Geomorphology Notes & 16 Embedded Pen Diagrams Across All 4 Topics'
                                  : `Chapter ${String(chapter.number).padStart(2, '0')} · Full Notes & Embedded Diagrams`}
                              </p>
                              <p className="text-[11px] text-[var(--muted)]">
                                {chapter.number === 1
                                  ? 'Earth Motions (10), Latitude/Longitude, IST & Projections (4), and Remote Sensing, GIS & NavIC (4) drawn in crisp colourful pen style.'
                                  : chapter.number === 2
                                  ? 'Interior & Plates (5), Volcanoes, Quakes & Mountains (4), Rocks, Weathering, Rivers & Glaciers (4), and Wind, Waves & Karst (3) embedded inline.'
                                  : 'Complete chapter notes, conceptual diagrams, PYQs, and practice questions embedded inside each topic.'}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleOpenChapterWithDiagrams(chapter)}
                            className="h-7 px-3 rounded-lg bg-[var(--cnt-bg)] hover:bg-[var(--accent-hover)] text-[var(--cnt-fg)] text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors shrink-0 shadow-2xs"
                          >
                            Open Chapter {chapter.number} Reader →
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Next Subject Navigator */}
        {nextSubject && (
          <div className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[var(--card-shadow)]">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[var(--muted)]">
                Continue Preparation
              </p>
              <h3 className="font-display text-[17px] sm:text-[19px] font-bold text-[var(--fg)] tracking-[-0.01em]">
                Next Subject: {nextSubject.title}
              </h3>
              <p className="text-[13.5px] text-[var(--muted)]">{nextSubject.description}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectSubject(nextSubject.id)}
              className="h-9 px-4 rounded-xl bg-[var(--cnt-bg)] hover:bg-[var(--accent-hover)] text-[var(--cnt-fg)] text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors shrink-0 shadow-[var(--neo-btn-shadow)]"
            >
              <span>Explore {nextSubject.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
