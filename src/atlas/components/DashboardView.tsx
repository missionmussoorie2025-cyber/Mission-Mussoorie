import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import {
  PAPER_SECTIONS,
  PaperId,
  UPSC_SUBJECTS,
  UpscSubject,
  getAllTopicIds,
} from '../data/subjects';
import { SubjectArtwork } from './SubjectArtwork';

interface DashboardViewProps {
  completedTopics: Record<string, boolean>;
  bookmarkedTopics?: Record<string, boolean>;
  onSelectSubject: (subjectId: string) => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  completedTopics,
  bookmarkedTopics = {},
  onSelectSubject,
  onResetProgress,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activePaper, setActivePaper] = useState<'all' | PaperId>('all');

  const overallStats = useMemo(() => {
    const totalTopics = UPSC_SUBJECTS.reduce((sum, s) => sum + s.topicCount, 0);
    const totalChapters = UPSC_SUBJECTS.reduce((sum, s) => sum + s.chapterCount, 0);
    const doneTopics = UPSC_SUBJECTS.reduce((sum, s) => {
      const ids = getAllTopicIds(s);
      return sum + ids.filter((id) => completedTopics[id]).length;
    }, 0);
    const pct = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;
    return { totalTopics, totalChapters, doneTopics, pct };
  }, [completedTopics]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingChapterHints = useMemo(() => {
    if (!normalizedQuery) return new Map<string, string>();
    const map = new Map<string, string>();
    for (const subject of UPSC_SUBJECTS) {
      const matchedChapter = subject.chapters.find(
        (ch) =>
          ch.title.toLowerCase().includes(normalizedQuery) ||
          ch.topics.some((t) => t.title.toLowerCase().includes(normalizedQuery)),
      );
      if (matchedChapter) {
        const matchedTopic = matchedChapter.topics.find((t) =>
          t.title.toLowerCase().includes(normalizedQuery),
        );
        map.set(
          subject.id,
          matchedTopic
            ? matchedTopic.title
            : `Ch. ${matchedChapter.number}: ${matchedChapter.title}`,
        );
      }
    }
    return map;
  }, [normalizedQuery]);

  const filteredSections = useMemo(() => {
    return PAPER_SECTIONS.filter(
      (sec) => activePaper === 'all' || sec.id === activePaper,
    )
      .map((sec) => {
        const subjects = UPSC_SUBJECTS.filter((s) => s.paperId === sec.id).filter(
          (s) => {
            if (!normalizedQuery) return true;
            return (
              s.title.toLowerCase().includes(normalizedQuery) ||
              s.description.toLowerCase().includes(normalizedQuery) ||
              s.paperLabel.toLowerCase().includes(normalizedQuery) ||
              matchingChapterHints.has(s.id)
            );
          },
        );
        return { section: sec, subjects };
      })
      .filter((group) => group.subjects.length > 0);
  }, [activePaper, normalizedQuery, matchingChapterHints]);

  const getSubjectProgress = (subject: UpscSubject) => {
    const ids = getAllTopicIds(subject);
    const done = ids.filter((id) => completedTopics[id]).length;
    const pct = ids.length > 0 ? Math.round((done / ids.length) * 100) : 0;
    return { done, total: ids.length, pct };
  };

  return (
    <div className="flex-1 bg-[var(--bg)] text-[var(--fg)] transition-colors">
      <div className="max-w-[1180px] mx-auto px-[12px] sm:px-[16px] pt-1 sm:pt-2 pb-16">
        {/* Workspace Filter & Search Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full items-center">
          {/* Tile 1: Paper Segmented Filter with all papers visible */}
          <div
            role="tablist"
            aria-label="Filter by UPSC paper"
            className="h-12 w-full p-1 rounded-xl bg-[var(--card)] border border-[var(--line)] shadow-[var(--card-shadow)] flex items-center justify-between gap-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] md:col-span-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePaper === 'all'}
              onClick={() => setActivePaper('all')}
              className={`h-full flex-1 min-w-[70px] px-2.5 sm:px-3 rounded-lg text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors flex items-center justify-center ${
                activePaper === 'all'
                  ? 'bg-[var(--cnt-bg)] text-[var(--cnt-fg)] shadow-2xs'
                  : 'text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--row-alt)]'
              }`}
            >
              All ({UPSC_SUBJECTS.length})
            </button>
            {PAPER_SECTIONS.map((sec) => {
              const count = UPSC_SUBJECTS.filter((s) => s.paperId === sec.id).length;
              const isSelected = activePaper === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePaper(sec.id)}
                  className={`h-full flex-1 min-w-[62px] px-2 sm:px-2.5 rounded-lg text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors flex items-center justify-center ${
                    isSelected
                      ? 'bg-[var(--cnt-bg)] text-[var(--cnt-fg)] shadow-2xs'
                      : 'text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--row-alt)]'
                  }`}
                >
                  {sec.shortTitle} ({count})
                </button>
              );
            })}
          </div>

          {/* Tile 2: Shortened Search Tile */}
          <div className="h-12 w-full px-3.5 rounded-xl bg-[var(--card)] border border-[var(--line)] shadow-[var(--card-shadow)] flex items-center gap-2.5 focus-within:border-[var(--accent)] transition-colors md:col-span-1">
            <Search className="w-4 h-4 text-[var(--muted)] shrink-0 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subjects or topics..."
              aria-label="Search UPSC subjects, chapters or topics"
              className="w-full h-full bg-transparent text-[14.5px] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
            />
            {overallStats.doneTopics > 0 && !searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[var(--row-alt)] text-[11px] font-mono-tabular font-medium text-[var(--muted)] shrink-0 border border-[var(--line)]">
                <span>{overallStats.doneTopics}/{overallStats.totalTopics}</span>
                <button
                  type="button"
                  onClick={onResetProgress}
                  title="Reset studied topics"
                  aria-label="Reset studied topics"
                  className="text-[var(--warm-fg)] hover:text-[var(--fg)] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </span>
            )}
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="p-1 rounded-md text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Empty Search State */}
        {filteredSections.length === 0 && (
          <div className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--card)] shadow-[var(--card-shadow)] p-10 text-center">
            <p className="font-display text-lg font-semibold text-[var(--fg)]">
              No matching subjects or topics found
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              No syllabus entry matched &ldquo;{searchQuery}&rdquo;. Try another keyword or switch back to All papers.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActivePaper('all');
              }}
              className="mt-4 h-9 px-4 rounded-lg bg-[var(--cnt-bg)] text-[var(--cnt-fg)] text-xs font-semibold cursor-pointer hover:bg-[var(--accent-hover)]"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Syllabus Paper Sections & 3-Column Subject Grids */}
        <div className="mt-6 space-y-10">
          {filteredSections.map(({ section, subjects }) => (
            <section key={section.id} aria-labelledby={`section-${section.id}`}>
              <div className="mb-4">
                <h2
                  id={`section-${section.id}`}
                  className="text-[13px] font-extrabold uppercase tracking-[0.09em] text-[var(--fg)]"
                >
                  {section.title}
                </h2>
                <div className="mt-1.5 w-[30px] h-[3px] rounded-full bg-[var(--accent)]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {subjects.map((subject) => {
                  const progress = getSubjectProgress(subject);
                  const matchedHint = matchingChapterHints.get(subject.id);

                  return (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => onSelectSubject(subject.id)}
                      className="group relative text-left h-[202px] rounded-[18px] overflow-hidden bg-[var(--card)] border border-[var(--line)] shadow-[var(--card-shadow)] hover:border-[var(--sel-line)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] cursor-pointer"
                    >
                      <SubjectArtwork
                        subjectId={subject.id}
                        theme={subject.theme}
                        variant="light"
                      />

                      {/* Card Foreground Content */}
                      <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5">
                        {/* Subtle Top-Left Paper Index (keeps top-right clear for symbol) */}
                        <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-[var(--fg)] max-w-[65%]">
                          <span>{subject.paperLabel}</span>
                          {subject.diagramCount && (
                            <>
                              <span aria-hidden="true" className="text-[var(--muted)]">
                                ·
                              </span>
                              <span className="font-mono-tabular text-[var(--sel-fg)]">
                                {subject.diagramCount} plates
                              </span>
                            </>
                          )}
                          {matchedHint && (
                            <>
                              <span aria-hidden="true" className="text-[var(--muted)]">
                                ·
                              </span>
                              <span className="truncate text-[var(--warm-fg)]">
                                {matchedHint}
                              </span>
                            </>
                          )}
                        </div>

                        {/* Bottom Metadata Stack */}
                        <div>
                          <h3 className="font-display text-[19px] font-bold leading-[1.2] text-[var(--fg)] tracking-[-0.015em]">
                            {subject.title}
                          </h3>
                          <p className="mt-1 text-[13.5px] leading-[1.42] text-[var(--muted)] line-clamp-2">
                            {subject.description}
                          </p>

                          {/* Clean Unboxed Metadata Row */}
                          <div className="mt-3 flex items-center justify-between gap-2 text-[12.5px] font-semibold font-mono-tabular">
                            <span className="text-[var(--fg)]">
                              {subject.chapterCount} chapters
                              <span
                                className="mx-1.5 text-[var(--muted)]"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              {subject.topicCount} topics
                            </span>

                            <span className="text-[var(--ok-fg)]">
                              {progress.done > 0
                                ? `${progress.done} studied`
                                : `${progress.pct}%`}
                            </span>
                          </div>

                          {/* Slim Progress Bar */}
                          <div className="mt-2 h-[4px] w-full rounded-full bg-[var(--atlas-track-bg)] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[var(--atlas-progress-fill)] transition-all duration-300"
                              style={{ width: `${progress.pct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
