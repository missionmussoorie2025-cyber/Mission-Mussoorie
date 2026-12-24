import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileEdit,
  HelpCircle,
  Lightbulb,
  Link2,
  PenTool,
  RotateCcw,
  Save,
  Sparkles,
  Star,
  Target,
} from 'lucide-react';
import { getAncientHistoryChapter } from '../data/ancientHistory';
import { getMedievalHistoryChapter } from '../data/medievalHistory';
import { getModernHistoryChapter } from '../data/modernHistory';
import { getArtCultureChapter } from '../data/artCulture';
import { DIAGRAM_PLATES } from '../data/diagrams';
import {
  ChapterPyq,
  EARTH_MOTIONS_CHAPTER,
  FullChapterData,
} from '../data/earthMotionsChapter';
import {
  LOCATION_TIME_MAPS_CHAPTER,
  REMOTE_SENSING_GIS_CHAPTER,
} from '../data/geoChapter1Topics';
import {
  INTERIOR_PLATES_CHAPTER,
  ROCKS_WEATHERING_RIVERS_GLACIERS_CHAPTER,
  VOLCANOES_QUAKES_MOUNTAINS_CHAPTER,
  WIND_WAVE_KARST_CHAPTER,
} from '../data/geoChapter2Topics';
import { SyllabusChapter, SyllabusTopic, UpscSubject } from '../data/subjects';
import { DiagramSheet } from './DiagramSheet';
import { CustomChapterDiagram } from './diagrams/Ch1TopicDiagrams';

interface ChapterReaderViewProps {
  topic: SyllabusTopic;
  chapter: SyllabusChapter;
  subject: UpscSubject;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleCompleted: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  onBack: () => void;
  onNavigateTopic?: (direction: 'prev' | 'next') => void;
  hasPrevTopic?: boolean;
  hasNextTopic?: boolean;
}

export const ChapterReaderView: React.FC<ChapterReaderViewProps> = ({
  topic,
  chapter,
  subject,
  isCompleted,
  isBookmarked,
  onToggleCompleted,
  onToggleBookmark,
  onBack,
  onNavigateTopic,
  hasPrevTopic = false,
  hasNextTopic = false,
}) => {
  // Resolve full master chapter data strictly by subject + topic number (prevents cross-subject collisions)
  const fullChapterData: FullChapterData | null = useMemo(() => {
    if (subject.id === 'geography') {
      if (topic.no === '1.1' || topic.id === 'geography-1.1') {
        return EARTH_MOTIONS_CHAPTER;
      }
      if (topic.no === '1.2' || topic.id === 'geography-1.2') {
        return LOCATION_TIME_MAPS_CHAPTER;
      }
      if (topic.no === '1.3' || topic.id === 'geography-1.3') {
        return REMOTE_SENSING_GIS_CHAPTER;
      }
      if (topic.no === '2.1' || topic.id === 'geography-2.1') {
        return INTERIOR_PLATES_CHAPTER;
      }
      if (topic.no === '2.2' || topic.id === 'geography-2.2') {
        return VOLCANOES_QUAKES_MOUNTAINS_CHAPTER;
      }
      if (topic.no === '2.3' || topic.id === 'geography-2.3') {
        return ROCKS_WEATHERING_RIVERS_GLACIERS_CHAPTER;
      }
      if (topic.no === '2.4' || topic.id === 'geography-2.4') {
        return WIND_WAVE_KARST_CHAPTER;
      }
    }
    if (subject.id === 'ancient-history') {
      return getAncientHistoryChapter(topic.no);
    }
    if (subject.id === 'medieval-history') {
      return getMedievalHistoryChapter(topic.no);
    }
    if (subject.id === 'modern-history') {
      return getModernHistoryChapter(topic.no);
    }
    if (subject.id === 'art-culture') {
      return getArtCultureChapter(topic.no);
    }
    return null;
  }, [subject.id, topic.id, topic.no]);

  // Interactive MCQ State
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<
    Record<string, boolean>
  >({});

  // Flashcards State
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [cardsMode, setCardsMode] = useState<'stepper' | 'grid'>('stepper');

  // PYQ Answer Reveals
  const [revealedPyqs, setRevealedPyqs] = useState<Record<string, boolean>>({});

  // Personal Notes Scratchpad
  const [personalNote, setPersonalNote] = useState('');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  // Active TOC section
  const [activeTocSection, setActiveTocSection] = useState<string>('intro');

  // Reset per-chapter interactive state and load saved personal notes whenever topic changes
  useEffect(() => {
    setUserAnswers({});
    setRevealedExplanations({});
    setActiveCardIndex(0);
    setCardFlipped(false);
    setRevealedPyqs({});
    setActiveTocSection('intro');

    try {
      const saved = localStorage.getItem(`upsc_topic_notes_${topic.id}`);
      setPersonalNote(saved || '');
    } catch {
      setPersonalNote('');
    }
  }, [topic.id]);

  const handleSaveNote = () => {
    try {
      localStorage.setItem(`upsc_topic_notes_${topic.id}`, personalNote);
      setNoteSavedFeedback(true);
      setTimeout(() => setNoteSavedFeedback(false), 2000);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectOption = (mcqId: string, optKey: string) => {
    setUserAnswers((prev) => ({ ...prev, [mcqId]: optKey }));
    setRevealedExplanations((prev) => ({ ...prev, [mcqId]: true }));
  };

  const handleResetMcqs = () => {
    setUserAnswers({});
    setRevealedExplanations({});
  };

  // Keyboard navigation for previous/next topic
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && hasPrevTopic && onNavigateTopic) {
        onNavigateTopic('prev');
      } else if (e.key === 'ArrowRight' && hasNextTopic && onNavigateTopic) {
        onNavigateTopic('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasPrevTopic, hasNextTopic, onNavigateTopic]);

  // Scroll to section helper
  const scrollToId = (id: string) => {
    setActiveTocSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const mcqsList = fullChapterData?.mcqs || [];
  const totalMcqs = mcqsList.length;
  const answeredCount = Object.keys(userAnswers).length;
  const correctCount = useMemo(() => {
    return mcqsList.filter(
      (q) => userAnswers[q.id]?.toUpperCase() === q.ans.toUpperCase(),
    ).length;
  }, [mcqsList, userAnswers]);

  const pyqCount = useMemo(() => {
    if (!fullChapterData) return 0;
    return fullChapterData.sections.reduce((acc, sec) => {
      if (sec.pyqs && sec.pyqs.length > 0) return acc + sec.pyqs.length;
      if (sec.pyq) return acc + 1;
      return acc;
    }, 0);
  }, [fullChapterData]);

  const embeddedDiagramsCount = useMemo(() => {
    if (!fullChapterData) return 0;
    return fullChapterData.sections.filter(
      (sec) => sec.diagramPlateIndex !== undefined || Boolean(sec.customDiagramId),
    ).length;
  }, [fullChapterData]);

  const flashcardsList = fullChapterData?.flashcards || [];
  const safeCardIndex =
    flashcardsList.length > 0
      ? Math.min(activeCardIndex, flashcardsList.length - 1)
      : 0;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors">
      {/* Sticky Reader Top Navigation Bar */}
      <header
        className="sticky z-20 bg-[var(--atlas-nav-bg)] backdrop-blur-md border-b border-[var(--line)] px-[12px] sm:px-[16px] py-2.5 shadow-2xs"
        style={{ top: 'var(--sticky-header-h, 130px)' }}
      >
        <div className="max-w-[1180px] mx-auto flex items-center justify-between gap-4">
          {/* Left: Back Button & Breadcrumbs */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="h-8 px-2.5 rounded-lg border border-[var(--line)] bg-[var(--card)] hover:bg-[var(--row-alt)] text-[13px] font-semibold text-[var(--fg)] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Chapters</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-[13px] text-[var(--muted)] truncate">
              <span className="truncate">{subject.title}</span>
              <span aria-hidden="true">/</span>
              <span className="truncate">
                Ch {chapter.number}: {chapter.title}
              </span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[var(--fg)] whitespace-nowrap">
                Topic {topic.no}
              </span>
            </div>
          </div>

          {/* Right: Actions (Complete, Bookmark, Prev/Next) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(topic.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark topic'}
              className={`h-8 w-8 rounded-lg border grid place-items-center cursor-pointer transition-colors ${
                isBookmarked
                  ? 'border-[var(--warm-line)] bg-[var(--warm-bg)] text-[var(--warm-fg)]'
                  : 'border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Star className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => onToggleCompleted(topic.id)}
              className={`h-8 px-3 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                isCompleted
                  ? 'border border-[var(--ok-line)] bg-[var(--ok-bg)] text-[var(--ok-fg)]'
                  : 'bg-[var(--cnt-bg)] text-[var(--cnt-fg)] hover:bg-[var(--accent-hover)]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isCompleted ? 'Completed' : 'Mark Done'}
              </span>
            </button>

            {onNavigateTopic && (
              <div className="flex items-center gap-1 border-l border-[var(--line)] pl-2 ml-1">
                <button
                  type="button"
                  disabled={!hasPrevTopic}
                  onClick={() => onNavigateTopic('prev')}
                  aria-label="Previous topic"
                  className="h-8 w-8 rounded-lg border border-[var(--line)] bg-[var(--card)] grid place-items-center text-[var(--fg)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--row-alt)]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={!hasNextTopic}
                  onClick={() => onNavigateTopic('next')}
                  aria-label="Next topic"
                  className="h-8 w-8 rounded-lg border border-[var(--line)] bg-[var(--card)] grid place-items-center text-[var(--fg)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--row-alt)]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Layout Container */}
      <div className="max-w-[1180px] mx-auto px-[12px] sm:px-[16px] pt-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_248px] gap-7 items-start">
          {/* Left Column: Full Reading Content */}
          <main className="min-w-0">
            {/* Hero / Topic Intro Card */}
            <section
              id="intro"
              className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 shadow-[var(--card-shadow)] scroll-mt-24"
            >
              <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
                <span className="px-2.5 py-0.5 rounded-md bg-[var(--sel-bg)] border border-[var(--sel-line)] text-[var(--sel-fg)] font-mono">
                  Topic {topic.no}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[var(--row-alt)] border border-[var(--line)] text-[var(--fg)]">
                  {subject.paperLabel} · {subject.title}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-md uppercase border ${
                    topic.stage === 'prelims'
                      ? 'bg-[var(--warm-bg)] border-[var(--warm-line)] text-[var(--warm-fg)]'
                      : topic.stage === 'mains'
                      ? 'bg-[var(--atlas-mains-bg)] border-[var(--atlas-mains-line)] text-[var(--atlas-mains-fg)]'
                      : 'bg-[var(--ok-bg)] border-[var(--ok-line)] text-[var(--ok-fg)]'
                  }`}
                >
                  {topic.stage === 'both' ? 'Prelims + Mains' : topic.stage}
                </span>
              </div>

              <h1 className="mt-3 font-display text-[clamp(24px,3.1vw,32px)] font-extrabold text-[var(--fg)] leading-[1.18] tracking-[-0.02em]">
                {fullChapterData?.topicTitle || topic.title}
              </h1>

              <p className="mt-2.5 text-[15px] sm:text-[15.5px] text-[var(--muted)] leading-[1.6]">
                {fullChapterData?.summary || chapter.summary}
              </p>

              {fullChapterData && (
                <div className="mt-4 pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-2.5 text-[12px] font-mono font-semibold text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--row-alt)] border border-[var(--line)] text-[var(--fg)]">
                    <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                    {fullChapterData.sections.length} Sections
                  </span>
                  {embeddedDiagramsCount > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--sel-bg)] border border-[var(--sel-line)] text-[var(--sel-fg)]">
                      <Compass className="w-3.5 h-3.5" />
                      {embeddedDiagramsCount}{' '}
                      {embeddedDiagramsCount === 1 ? 'Diagram' : 'Diagrams'}
                    </span>
                  )}
                  {pyqCount > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--warm-bg)] border border-[var(--warm-line)] text-[var(--warm-fg)]">
                      <Target className="w-3.5 h-3.5" />
                      {pyqCount} UPSC {pyqCount === 1 ? 'PYQ' : 'PYQs'}
                    </span>
                  )}
                  {totalMcqs > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--ok-bg)] border border-[var(--ok-line)] text-[var(--ok-fg)]">
                      {totalMcqs} Practice MCQs
                    </span>
                  )}
                  {flashcardsList.length > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--row-alt)] border border-[var(--line)] text-[var(--fg)]">
                      {flashcardsList.length} Flashcards
                    </span>
                  )}
                </div>
              )}
            </section>

            {/* Full Structured Notes vs Fallback Syllabus Summary */}
            {fullChapterData ? (
              <div className="mt-7 space-y-7">
                {/* 1. Key Points Summary */}
                {fullChapterData.keyPoints.length > 0 && (
                  <section
                    id="key-points"
                    className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-7 shadow-[var(--card-shadow)] scroll-mt-24"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-5 h-5 text-[var(--warm-fg)] shrink-0" />
                      <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--fg)] tracking-[-0.015em]">
                        Key Points Summary
                      </h2>
                    </div>

                    <ul className="space-y-2.5">
                      {fullChapterData.keyPoints.map((kp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 p-3 rounded-xl bg-[var(--row-alt)] border border-[var(--line)] text-[14.5px] sm:text-[15px] text-[var(--fg)] leading-[1.52]"
                        >
                          <span className="w-5 h-5 rounded-md bg-[var(--cnt-bg)] text-[var(--cnt-fg)] shrink-0 grid place-items-center text-[11px] font-mono font-bold mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* 2. Prelims Box: Facts & Direct Traps */}
                {fullChapterData.prelimsBox.items.length > 0 && (
                  <section
                    id="prelims-box"
                    className="rounded-2xl border border-[var(--warm-line)] bg-[var(--warm-bg)] p-6 sm:p-7 shadow-[var(--card-shadow)] scroll-mt-24"
                  >
                    <div className="flex items-center gap-2 mb-3.5">
                      <AlertTriangle className="w-5 h-5 text-[var(--warm-fg)] shrink-0" />
                      <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--warm-fg)] tracking-[-0.015em]">
                        {fullChapterData.prelimsBox.title}
                      </h2>
                    </div>

                    <ul className="space-y-2.5">
                      {fullChapterData.prelimsBox.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[14.5px] sm:text-[15px] text-[var(--warm-fg)] leading-[1.52]"
                        >
                          <span className="font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* 3. Core Detailed Study Sections */}
                {fullChapterData.sections.map((sec) => {
                  const sectionPyqs: ChapterPyq[] =
                    sec.pyqs && sec.pyqs.length > 0
                      ? sec.pyqs
                      : sec.pyq
                      ? [sec.pyq]
                      : [];

                  return (
                    <section
                      key={sec.id}
                      id={sec.id}
                      className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 shadow-[var(--card-shadow)] scroll-mt-24 space-y-5"
                    >
                      <h2 className="font-display text-[20px] sm:text-[22px] font-bold text-[var(--fg)] tracking-[-0.015em] border-b border-[var(--line)] pb-3">
                        {sec.title}
                      </h2>

                      {sec.quickAnswer && (
                        <div className="p-4 rounded-xl bg-[var(--sel-bg)] border border-[var(--sel-line)]">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--sel-fg)] block mb-1">
                            Quick Answer
                          </span>
                          <p className="text-[14.5px] sm:text-[15px] font-semibold text-[var(--sel-fg)] leading-[1.52]">
                            {sec.quickAnswer}
                          </p>
                        </div>
                      )}

                      {sec.paragraphs.length > 0 && (
                        <div className="space-y-3.5 text-[15px] text-[var(--fg)] leading-[1.65]">
                          {sec.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>{p}</p>
                          ))}
                        </div>
                      )}

                      {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                        <ul className="space-y-2 pl-1">
                          {sec.bulletPoints.map((bp, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-[14.5px] sm:text-[15px] text-[var(--fg)] leading-[1.55]"
                            >
                              <span className="text-[var(--accent)] font-bold mt-0.5">
                                •
                              </span>
                              <span>{bp}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.subheadings && sec.subheadings.length > 0 && (
                        <div className="space-y-4 pt-1">
                          {sec.subheadings.map((sub, subIdx) => (
                            <div
                              key={subIdx}
                              className="p-4 rounded-xl bg-[var(--row-alt)] border border-[var(--line)] space-y-2.5"
                            >
                              <h3 className="font-display text-[16.5px] font-bold text-[var(--fg)]">
                                {sub.title}
                              </h3>
                              {sub.paragraphs.map((sp, spIdx) => (
                                <p
                                  key={spIdx}
                                  className="text-[14.5px] text-[var(--muted)] leading-[1.58]"
                                >
                                  {sp}
                                </p>
                              ))}
                              {sub.bulletPoints && sub.bulletPoints.length > 0 && (
                                <ul className="space-y-1.5 pt-1">
                                  {sub.bulletPoints.map((sbp, sbIdx) => (
                                    <li
                                      key={sbIdx}
                                      className="flex items-start gap-2 text-[14px] text-[var(--fg)] leading-[1.5]"
                                    >
                                      <span className="text-[var(--accent)] font-bold">
                                        ›
                                      </span>
                                      <span>{sbp}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {sec.table && sec.table.rows.length > 0 && (
                        <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
                          <table className="w-full text-left border-collapse text-[13.5px]">
                            {sec.table.caption && (
                              <caption className="px-4 py-2 text-left text-[12px] font-semibold text-[var(--muted)] bg-[var(--row-alt)] border-b border-[var(--line)]">
                                {sec.table.caption}
                              </caption>
                            )}
                            <thead>
                              <tr className="bg-[var(--row-alt)] border-b border-[var(--line)]">
                                {sec.table.headers.map((h, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-3.5 py-2.5 font-bold text-[var(--fg)] whitespace-nowrap"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--line)]">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="hover:bg-[var(--row-alt)] transition-colors"
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3.5 py-2.5 align-top leading-[1.48] ${
                                        cIdx === 0
                                          ? 'font-semibold text-[var(--fg)]'
                                          : 'text-[var(--muted)]'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Embedded Diagram Sheet (Plate or Custom Pen Diagram) */}
                      {sec.diagramPlateIndex !== undefined &&
                        DIAGRAM_PLATES[sec.diagramPlateIndex] && (
                          <div className="pt-2">
                            <DiagramSheet
                              plate={DIAGRAM_PLATES[sec.diagramPlateIndex]}
                              totalPlates={DIAGRAM_PLATES.length}
                            />
                          </div>
                        )}

                      {sec.diagramPlateIndex === undefined &&
                        sec.customDiagramId && (
                          <div className="pt-2">
                            <CustomChapterDiagram
                              diagramId={sec.customDiagramId}
                              caption={sec.diagramCaption}
                            />
                          </div>
                        )}

                      {/* Inline UPSC Previous Year Questions */}
                      {sectionPyqs.length > 0 && (
                        <div className="space-y-3 pt-1">
                          {sectionPyqs.map((pyq, pIdx) => {
                            const pyqKey = `${sec.id}-pyq-${pIdx}`;
                            const isRevealed = Boolean(revealedPyqs[pyqKey]);
                            return (
                              <div
                                key={pyqKey}
                                className="rounded-xl border border-[var(--warm-line)] bg-[var(--warm-bg)] p-4 sm:p-5"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--warm-line)] text-[var(--warm-fg)]">
                                    UPSC PYQ · {pyq.examYear} {pyq.questionNumber}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRevealedPyqs((prev) => ({
                                        ...prev,
                                        [pyqKey]: !prev[pyqKey],
                                      }))
                                    }
                                    className="text-[12px] font-semibold text-[var(--warm-fg)] hover:underline cursor-pointer"
                                  >
                                    {isRevealed ? 'Hide Answer' : 'Show Answer & Explanation'}
                                  </button>
                                </div>

                                <p className="text-[14px] sm:text-[14.5px] font-medium text-[var(--fg)] whitespace-pre-line leading-[1.55]">
                                  {pyq.question}
                                </p>

                                {pyq.options && pyq.options.length > 0 && (
                                  <ol className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[13.5px] text-[var(--muted)]">
                                    {pyq.options.map((opt, oIdx) => (
                                      <li
                                        key={oIdx}
                                        className="px-2.5 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--line)]"
                                      >
                                        <span className="font-mono font-bold text-[var(--fg)] mr-1.5">
                                          ({String.fromCharCode(97 + oIdx)})
                                        </span>
                                        {opt}
                                      </li>
                                    ))}
                                  </ol>
                                )}

                                {isRevealed && (
                                  <div className="mt-3 pt-3 border-t border-[var(--warm-line)] text-[13.5px] text-[var(--ok-fg)] bg-[var(--ok-bg)] p-3 rounded-lg border border-[var(--ok-line)] leading-[1.5]">
                                    <span className="font-bold">
                                      Answer ({pyq.answer}):{' '}
                                    </span>
                                    <span>{pyq.explanation}</span>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}

                {/* 4. Interactive Practice MCQs */}
                {totalMcqs > 0 && (
                  <section
                    id="practice-mcqs"
                    className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 shadow-[var(--card-shadow)] scroll-mt-24"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--line)] pb-4 mb-5">
                      <div>
                        <div className="flex items-center gap-2">
                          <Target className="w-5 h-5 text-[var(--sel-fg)]" />
                          <h2 className="font-display text-[19px] sm:text-[22px] font-bold text-[var(--fg)] tracking-[-0.015em]">
                            Practice MCQs ({totalMcqs})
                          </h2>
                        </div>
                        <p className="mt-1 text-[13.5px] text-[var(--muted)]">
                          Select an option for instant feedback and detailed explanation.
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="px-3 py-1 rounded-lg bg-[var(--sel-bg)] border border-[var(--sel-line)] text-[var(--sel-fg)] font-mono text-[12.5px] font-bold">
                          Score: {correctCount} / {answeredCount || totalMcqs}
                        </span>
                        {answeredCount > 0 && (
                          <button
                            type="button"
                            onClick={handleResetMcqs}
                            className="h-8 px-2.5 rounded-lg border border-[var(--line)] bg-[var(--row-alt)] hover:bg-[var(--card)] text-[12px] font-semibold text-[var(--fg)] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reset</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="space-y-5">
                      {mcqsList.map((mcq, qIdx) => {
                        const selected = userAnswers[mcq.id];
                        const isRevealed = Boolean(revealedExplanations[mcq.id]);
                        const correctKey = mcq.ans.toUpperCase();

                        return (
                          <div
                            key={mcq.id}
                            className="p-4 sm:p-5 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] space-y-3"
                          >
                            <div className="flex items-center justify-between gap-2 text-[12px] font-mono font-bold text-[var(--muted)]">
                              <span>Question {qIdx + 1}</span>
                              {selected && (
                                <span
                                  className={
                                    selected.toUpperCase() === correctKey
                                      ? 'text-[var(--ok-fg)]'
                                      : 'text-[var(--err-fg)]'
                                  }
                                >
                                  {selected.toUpperCase() === correctKey
                                    ? 'Correct ✓'
                                    : `Incorrect (Answer: ${correctKey})`}
                                </span>
                              )}
                            </div>

                            <p className="text-[14.5px] sm:text-[15px] font-medium text-[var(--fg)] whitespace-pre-line leading-[1.55]">
                              {mcq.qtext}
                            </p>

                            <div className="grid grid-cols-1 gap-2">
                              {mcq.options.map((opt) => {
                                const optKey = opt.key.toUpperCase();
                                const isChosen =
                                  selected?.toUpperCase() === optKey;
                                const isRight = optKey === correctKey;

                                let optClass =
                                  'border-[var(--line)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--sel-line)]';
                                if (isRevealed) {
                                  if (isRight) {
                                    optClass =
                                      'border-[var(--ok-line)] bg-[var(--ok-bg)] text-[var(--ok-fg)] font-semibold';
                                  } else if (isChosen && !isRight) {
                                    optClass =
                                      'border-[var(--err-line)] bg-[var(--err-bg)] text-[var(--err-fg)]';
                                  }
                                }

                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    onClick={() =>
                                      handleSelectOption(mcq.id, opt.key)
                                    }
                                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-[14px] flex items-start gap-2.5 cursor-pointer transition-colors ${optClass}`}
                                  >
                                    <span className="font-mono font-bold shrink-0">
                                      ({opt.key.toLowerCase()})
                                    </span>
                                    <span>{opt.text}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {isRevealed && mcq.explanation && (
                              <div className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--line)] text-[13.5px] text-[var(--muted)] leading-[1.55]">
                                <span className="font-bold text-[var(--fg)]">
                                  Explanation:{' '}
                                </span>
                                {mcq.explanation}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* 5a. UPSC Mains Model Answer & Angle */}
                <section
                  id="mains-answer"
                  className="rounded-2xl border border-[var(--atlas-mains-line)] bg-[var(--atlas-mains-bg)] p-6 sm:p-8 shadow-[var(--card-shadow)] scroll-mt-24 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PenTool className="w-5 h-5 text-[var(--atlas-mains-accent)]" />
                      <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--atlas-mains-fg)] tracking-[-0.015em]">
                        {fullChapterData.examTips.mainsTitle ||
                          'UPSC Mains Angle & Practice Answer'}
                      </h2>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md bg-[var(--card)] border border-[var(--atlas-mains-line)] text-[11.5px] font-mono font-bold text-[var(--atlas-mains-fg)]">
                      {fullChapterData.mainsQuestion.wordCount} Words
                    </span>
                  </div>

                  {fullChapterData.examTips.mainsAngle && (
                    <p className="text-[14.5px] sm:text-[15px] text-[var(--fg)] leading-[1.55]">
                      {fullChapterData.examTips.mainsAngle}
                    </p>
                  )}

                  {fullChapterData.examTips.mainsHighlights &&
                    fullChapterData.examTips.mainsHighlights.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {fullChapterData.examTips.mainsHighlights.map(
                          (item, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-[var(--card)] border border-[var(--atlas-mains-line)]"
                            >
                              <div className="text-[11.5px] font-mono font-bold uppercase tracking-wider text-[var(--atlas-mains-accent)] mb-1">
                                {item.label}
                              </div>
                              <p className="text-[13.5px] text-[var(--fg)] leading-[1.48]">
                                {item.text}
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    )}

                  <div className="p-5 rounded-xl bg-[var(--card)] border border-[var(--atlas-mains-line)] space-y-4">
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--atlas-mains-accent)]">
                        Write an Answer
                      </span>
                      <p className="mt-1 text-[15px] font-bold text-[var(--fg)] leading-snug">
                        {fullChapterData.mainsQuestion.question}
                      </p>
                    </div>

                    <div className="space-y-3 text-[13.5px] sm:text-[14px] text-[var(--muted)] leading-[1.5]">
                      <div>
                        <span className="font-bold text-[var(--fg)]">
                          Introduction:{' '}
                        </span>
                        {fullChapterData.mainsQuestion.framework.intro}
                      </div>

                      {fullChapterData.mainsQuestion.framework.dimensions.map(
                        (dim, dIdx) => (
                          <div key={dIdx}>
                            <span className="font-bold text-[var(--fg)]">
                              {dim.heading}:
                            </span>
                            <ul className="mt-1 space-y-1 pl-3">
                              {dim.points.map((pt, pIdx) => (
                                <li key={pIdx}>• {pt}</li>
                              ))}
                            </ul>
                          </div>
                        ),
                      )}

                      {fullChapterData.mainsQuestion.framework.diagramsToDraw
                        .length > 0 && (
                        <div>
                          <span className="font-bold text-[var(--fg)]">
                            Diagrams / Schematics to Draw:{' '}
                          </span>
                          {fullChapterData.mainsQuestion.framework.diagramsToDraw.join(
                            ' · ',
                          )}
                        </div>
                      )}

                      <div>
                        <span className="font-bold text-[var(--fg)]">
                          Conclusion:{' '}
                        </span>
                        {fullChapterData.mainsQuestion.framework.conclusion}
                      </div>
                    </div>
                  </div>
                </section>

                {/* 5b. Exam Synthesis: Connect the Dots & Common Mix-Ups */}
                {(fullChapterData.examTips.connectTheDots.length > 0 ||
                  fullChapterData.examTips.commonMixups.length > 0) && (
                  <section
                    id="exam-synthesis"
                    className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 shadow-[var(--card-shadow)] scroll-mt-24"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Link2 className="w-5 h-5 text-[var(--accent)]" />
                      <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--fg)] tracking-[-0.015em]">
                        Exam Synthesis: Connect the Dots &amp; Avoid Mix-Ups
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[var(--row-alt)] border border-[var(--line)]">
                        <h3 className="text-[12.5px] font-bold uppercase tracking-wider text-[var(--sel-fg)] mb-2.5">
                          Connect the Dots
                        </h3>
                        <ul className="space-y-2 text-[14px] text-[var(--fg)] leading-[1.5]">
                          {fullChapterData.examTips.connectTheDots.map(
                            (dot, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-[var(--accent)] font-bold">•</span>
                                <span>{dot}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-[var(--warm-bg)] border border-[var(--warm-line)]">
                        <h3 className="text-[12.5px] font-bold uppercase tracking-wider text-[var(--warm-fg)] mb-2.5">
                          Avoid These Common Mix-Ups
                        </h3>
                        <ul className="space-y-2 text-[14px] text-[var(--warm-fg)] leading-[1.5]">
                          {fullChapterData.examTips.commonMixups.map(
                            (mix, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-[var(--warm-fg)] font-bold">•</span>
                                <span>{mix}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    </div>
                  </section>
                )}

                {/* 5c. Interactive FAQs Accordion */}
                {fullChapterData.faqs.length > 0 && (
                  <section
                    id="chapter-faqs"
                    className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 shadow-[var(--card-shadow)] scroll-mt-24"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <HelpCircle className="w-5 h-5 text-[var(--accent)]" />
                      <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--fg)] tracking-[-0.015em]">
                        Quick Revision FAQs ({fullChapterData.faqs.length})
                      </h2>
                    </div>

                    <div className="space-y-2.5">
                      {fullChapterData.faqs.map((faq, idx) => (
                        <details
                          key={idx}
                          className="group rounded-xl border border-[var(--line)] bg-[var(--row-alt)] px-4 py-3 open:bg-[var(--card)] open:border-[var(--sel-line)] transition-colors"
                        >
                          <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-[14.5px] sm:text-[15px] font-semibold text-[var(--fg)]">
                            <span>{faq.question}</span>
                            <ChevronDown className="w-4 h-4 text-[var(--muted)] shrink-0 transition-transform group-open:rotate-180" />
                          </summary>
                          <p className="mt-2.5 pt-2.5 border-t border-[var(--line)] text-[14px] sm:text-[14.5px] text-[var(--muted)] leading-[1.5]">
                            {faq.answer}
                          </p>
                        </details>
                      ))}
                    </div>
                  </section>
                )}

                {/* 6. Active Recall Flashcards */}
                {flashcardsList.length > 0 && (
                  <section
                    id="flashcards"
                    className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 shadow-[var(--card-shadow)] scroll-mt-24"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--line)] pb-4 mb-5">
                      <div>
                        <div className="flex items-center gap-2">
                          <Lightbulb className="w-5 h-5 text-[var(--warm-fg)]" />
                          <h2 className="font-display text-[19px] sm:text-[22px] font-bold text-[var(--fg)] tracking-[-0.015em]">
                            Flashcards for Active Recall ({flashcardsList.length}{' '}
                            Card{flashcardsList.length === 1 ? '' : 's'})
                          </h2>
                        </div>
                        <p className="mt-1 text-[13.5px] text-[var(--muted)]">
                          Test your rapid memory of key figures, definitions, and UPSC traps.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[var(--row-alt)] border border-[var(--line)] text-[13px]">
                        <button
                          type="button"
                          onClick={() => setCardsMode('stepper')}
                          className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                            cardsMode === 'stepper'
                              ? 'bg-[var(--card)] text-[var(--fg)] shadow-2xs font-semibold'
                              : 'text-[var(--muted)] hover:text-[var(--fg)]'
                          }`}
                        >
                          Single Card
                        </button>
                        <button
                          type="button"
                          onClick={() => setCardsMode('grid')}
                          className={`px-2.5 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                            cardsMode === 'grid'
                              ? 'bg-[var(--card)] text-[var(--fg)] shadow-2xs font-semibold'
                              : 'text-[var(--muted)] hover:text-[var(--fg)]'
                          }`}
                        >
                          All {flashcardsList.length} Cards
                        </button>
                      </div>
                    </div>

                    {cardsMode === 'stepper' ? (
                      <div>
                        {(() => {
                          const cur = flashcardsList[safeCardIndex];
                          if (!cur) return null;
                          return (
                            <div className="flex flex-col items-center">
                              <div
                                onClick={() => setCardFlipped(!cardFlipped)}
                                className={`w-full max-w-xl min-h-[180px] p-6 rounded-2xl border cursor-pointer select-none transition-all flex flex-col justify-between ${
                                  cardFlipped
                                    ? 'border-[var(--ok-line)] bg-[var(--ok-bg)] shadow-sm'
                                    : 'border-[var(--line)] bg-[var(--card)] hover:border-[var(--sel-line)] hover:shadow-xs'
                                }`}
                              >
                                <div className="flex items-center justify-between text-[12.5px] text-[var(--muted)]">
                                  <span>
                                    Card {safeCardIndex + 1} of{' '}
                                    {flashcardsList.length}
                                  </span>
                                  <span className="font-semibold text-[var(--sel-fg)]">
                                    {cardFlipped
                                      ? 'Answer Revealed'
                                      : 'Click to Flip'}
                                  </span>
                                </div>

                                <div className="my-auto py-2 text-center">
                                  {cardFlipped ? (
                                    <p className="text-[14.5px] sm:text-[15px] font-semibold text-[var(--ok-fg)] leading-[1.5]">
                                      {cur.back}
                                    </p>
                                  ) : (
                                    <p className="text-[15.5px] sm:text-[17px] font-bold text-[var(--fg)] leading-snug">
                                      {cur.front}
                                    </p>
                                  )}
                                </div>

                                <div className="text-center">
                                  <span className="text-[11px] text-[var(--muted)]">
                                    {cardFlipped
                                      ? 'Click again to view question'
                                      : 'Click anywhere on card to reveal answer'}
                                  </span>
                                </div>
                              </div>

                              <div className="mt-4 flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCardFlipped(false);
                                    setActiveCardIndex((prev) =>
                                      prev > 0
                                        ? prev - 1
                                        : flashcardsList.length - 1,
                                    );
                                  }}
                                  className="h-8 px-3 rounded-lg border border-[var(--line)] bg-[var(--card)] text-xs text-[var(--fg)] hover:bg-[var(--row-alt)] cursor-pointer inline-flex items-center gap-1"
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" />
                                  <span>Previous</span>
                                </button>

                                <span className="font-mono text-xs text-[var(--muted)] font-semibold">
                                  {safeCardIndex + 1} / {flashcardsList.length}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setCardFlipped(false);
                                    setActiveCardIndex(
                                      (prev) =>
                                        (prev + 1) % flashcardsList.length,
                                    );
                                  }}
                                  className="h-8 px-3 rounded-lg border border-[var(--line)] bg-[var(--card)] text-xs text-[var(--fg)] hover:bg-[var(--row-alt)] cursor-pointer inline-flex items-center gap-1"
                                >
                                  <span>Next</span>
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {flashcardsList.map((fc, fcIdx) => (
                          <div
                            key={fc.id}
                            className="p-4 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] flex flex-col justify-between gap-2"
                          >
                            <div className="flex items-center justify-between text-[12px] text-[var(--muted)]">
                              <span className="font-mono font-bold">
                                Card {fcIdx + 1}
                              </span>
                            </div>
                            <p className="text-[14px] font-bold text-[var(--fg)]">
                              {fc.front}
                            </p>
                            <p className="text-[13.5px] text-[var(--ok-fg)] bg-[var(--ok-bg)] p-2.5 rounded-lg border border-[var(--ok-line)] leading-[1.48]">
                              {fc.back}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                )}
              </div>
            ) : (
              /* DEFAULT IN-PANE READER FOR ALL OTHER SYLLABUS TOPICS */
              <div className="mt-8 space-y-8">
                <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-7 shadow-[var(--card-shadow)]">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-[var(--warm-fg)] shrink-0" />
                    <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--fg)] tracking-[-0.015em]">
                      High-Yield Study Points
                    </h2>
                  </div>

                  <ul className="space-y-3">
                    {(topic.highYieldPoints || []).map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--row-alt)] border border-[var(--line)] text-[14.5px] sm:text-[15px] text-[var(--fg)] leading-[1.5]"
                      >
                        <span className="w-5 h-5 rounded-md bg-[var(--cnt-bg)] text-[var(--cnt-fg)] shrink-0 grid place-items-center text-xs font-mono font-bold mt-0.5">
                          {idx + 1}
                        </span>
                        <p>{point}</p>
                      </li>
                    ))}
                  </ul>
                </section>

                {topic.prelimsTraps && topic.prelimsTraps.length > 0 && (
                  <section className="rounded-2xl border border-[var(--warm-line)] bg-[var(--warm-bg)] p-6 sm:p-7 shadow-[var(--card-shadow)]">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-[var(--warm-fg)] shrink-0" />
                      <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--warm-fg)] tracking-[-0.015em]">
                        Prelims Direct Traps &amp; Confusion Points
                      </h2>
                    </div>

                    <ul className="space-y-2.5">
                      {topic.prelimsTraps.map((trap, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[14.5px] sm:text-[15px] text-[var(--warm-fg)] leading-[1.5]"
                        >
                          <span className="text-[var(--warm-fg)] font-bold mt-0.5">
                            •
                          </span>
                          <span>{trap}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {topic.mainsAngle && (
                  <section className="rounded-2xl border border-[var(--atlas-mains-line)] bg-[var(--atlas-mains-bg)] p-6 sm:p-7 shadow-[var(--card-shadow)]">
                    <div className="flex items-center gap-2 mb-3">
                      <PenTool className="w-5 h-5 text-[var(--atlas-mains-accent)]" />
                      <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--atlas-mains-fg)] tracking-[-0.015em]">
                        UPSC Mains Analytical Angle
                      </h2>
                    </div>
                    <p className="text-[14.5px] sm:text-[15px] text-[var(--fg)] leading-[1.55] p-4 rounded-xl bg-[var(--card)] border border-[var(--atlas-mains-line)]">
                      {topic.mainsAngle}
                    </p>
                  </section>
                )}

                {topic.detailedNote && (
                  <section className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-8 shadow-[var(--card-shadow)]">
                    <h2 className="font-display text-[19px] sm:text-[21px] font-bold text-[var(--fg)] tracking-[-0.015em] mb-4">
                      Syllabus Topic Deep-Dive
                    </h2>
                    <div className="space-y-5">
                      {topic.detailedNote.sections.map((sec, sIdx) => (
                        <div key={sIdx} className="space-y-2">
                          <h3 className="font-display text-[17px] font-bold text-[var(--fg)]">
                            {sec.title}
                          </h3>
                          <div className="space-y-2 text-[14.5px] sm:text-[15px] text-[var(--muted)] leading-[1.55]">
                            {sec.paragraphs.map((p, pIdx) => (
                              <p key={pIdx}>{p}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}

            {/* Personal Aspirant Notes Scratchpad (For Every Topic) */}
            <section
              id="scratchpad"
              className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 sm:p-7 shadow-[var(--card-shadow)] scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <FileEdit className="w-4 h-4 text-[var(--accent)]" />
                  <h3 className="font-display text-[17px] sm:text-[19px] font-bold text-[var(--fg)]">
                    Aspirant Study Notes &amp; Scratchpad
                  </h3>
                </div>
                {noteSavedFeedback && (
                  <span className="text-[13px] font-semibold text-[var(--ok-fg)]">
                    Saved to local storage ✓
                  </span>
                )}
              </div>
              <p className="text-[13.5px] text-[var(--muted)] mb-3">
                Jot down personal mnemonics, current affairs linkages, or faculty pointers for {topic.title}.
              </p>
              <textarea
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
                rows={4}
                placeholder="Write your personal notes, current affairs examples, or revision summaries here..."
                className="w-full p-3 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] text-[14.5px] text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] shadow-2xs resize-y"
              />
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="h-8 px-3 rounded-lg bg-[var(--cnt-bg)] hover:bg-[var(--accent-hover)] text-[var(--cnt-fg)] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Notes</span>
                </button>
              </div>
            </section>
          </main>

          {/* Right Column: Sticky Table of Contents (TOC) */}
          <aside className="hidden lg:block sticky top-28 self-start rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 shadow-[var(--card-shadow)] text-[13px]">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] mb-3">
              Table of Contents
            </h4>

            <nav className="space-y-1 max-h-[calc(100vh-160px)] overflow-y-auto pr-1">
              <button
                type="button"
                onClick={() => scrollToId('intro')}
                className={`w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--row-alt)] font-medium cursor-pointer transition-colors block truncate ${
                  activeTocSection === 'intro'
                    ? 'bg-[var(--row-alt)] text-[var(--fg)]'
                    : 'text-[var(--muted)]'
                }`}
              >
                Top Overview
              </button>

              {fullChapterData && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollToId('key-points')}
                    className={`w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--row-alt)] font-medium cursor-pointer transition-colors block truncate ${
                      activeTocSection === 'key-points'
                        ? 'bg-[var(--row-alt)] text-[var(--fg)]'
                        : 'text-[var(--muted)]'
                    }`}
                  >
                    Key Points Summary
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToId('prelims-box')}
                    className={`w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--warm-bg)] text-[var(--warm-fg)] font-medium cursor-pointer transition-colors block truncate ${
                      activeTocSection === 'prelims-box' ? 'bg-[var(--warm-bg)]' : ''
                    }`}
                  >
                    Prelims Box &amp; Traps
                  </button>

                  <div className="pt-2 pb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--muted)] opacity-80">
                    {fullChapterData.sections.length} Core Sections
                  </div>

                  {fullChapterData.sections.map((sec, i) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToId(sec.id)}
                      className={`w-full text-left py-1 px-2 rounded-md hover:bg-[var(--row-alt)] hover:text-[var(--fg)] text-[11.5px] cursor-pointer transition-colors flex items-center justify-between gap-1 ${
                        activeTocSection === sec.id
                          ? 'bg-[var(--row-alt)] text-[var(--fg)] font-semibold'
                          : 'text-[var(--muted)]'
                      }`}
                    >
                      <span className="truncate">
                        {i + 1}. {sec.title.split('. ')[1] || sec.title}
                      </span>
                      {sec.diagramPlateIndex !== undefined && (
                        <span className="text-[9px] font-mono text-[var(--sel-fg)] font-bold shrink-0">
                          P{sec.diagramPlateIndex + 1}
                        </span>
                      )}
                      {sec.diagramPlateIndex === undefined &&
                        sec.customDiagramId && (
                          <span className="text-[9px] font-mono text-[var(--sel-fg)] font-bold shrink-0">
                            FIG
                          </span>
                        )}
                    </button>
                  ))}

                  <div className="pt-2 pb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--muted)] opacity-80">
                    Active Practice
                  </div>

                  {totalMcqs > 0 && (
                    <button
                      type="button"
                      onClick={() => scrollToId('practice-mcqs')}
                      className="w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--sel-bg)] text-[var(--sel-fg)] font-semibold cursor-pointer transition-colors block truncate"
                    >
                      Practice MCQs ({totalMcqs})
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => scrollToId('mains-answer')}
                    className="w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--atlas-mains-bg)] text-[var(--atlas-mains-fg)] font-medium cursor-pointer transition-colors block truncate"
                  >
                    Mains Model Answer
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToId('exam-synthesis')}
                    className="w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--row-alt)] text-[var(--muted)] hover:text-[var(--fg)] font-medium cursor-pointer transition-colors block truncate"
                  >
                    Connections &amp; Mix-Ups
                  </button>

                  {fullChapterData.faqs.length > 0 && (
                    <button
                      type="button"
                      onClick={() => scrollToId('chapter-faqs')}
                      className="w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--row-alt)] text-[var(--muted)] hover:text-[var(--fg)] font-medium cursor-pointer transition-colors block truncate"
                    >
                      FAQs ({fullChapterData.faqs.length})
                    </button>
                  )}

                  {flashcardsList.length > 0 && (
                    <button
                      type="button"
                      onClick={() => scrollToId('flashcards')}
                      className="w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--warm-bg)] text-[var(--warm-fg)] font-medium cursor-pointer transition-colors block truncate"
                    >
                      Flashcards ({flashcardsList.length})
                    </button>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={() => scrollToId('scratchpad')}
                className="w-full text-left py-1.5 px-2 rounded-md hover:bg-[var(--row-alt)] text-[var(--muted)] hover:text-[var(--fg)] font-medium cursor-pointer transition-colors block truncate"
              >
                Personal Notes
              </button>
            </nav>

            <div className="mt-4 pt-3 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => onToggleCompleted(topic.id)}
                className={`w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-2xs ${
                  isCompleted
                    ? 'bg-[var(--ok-bg)] text-[var(--ok-fg)] border border-[var(--ok-line)]'
                    : 'bg-[var(--cnt-bg)] text-[var(--cnt-fg)] hover:bg-[var(--accent-hover)]'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>
                  {isCompleted ? 'Topic Completed ✓' : 'Mark Topic Done'}
                </span>
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
