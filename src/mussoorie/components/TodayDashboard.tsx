import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Play,
  Pause,
  RotateCcw,
  Check,
  Clock,
  Target,
  ArrowRight,
  Send,
  Upload,
  X,
  FileText,
  BookOpen,
  Award,
  Calendar,
  BarChart3,
  Zap,
  Landmark,
  Globe,
  ScrollText,
  FlaskConical,
  Coins,
  Leaf,
  PenTool,
  Scale,
  Compass,
  BookMarked,
  Quote
} from 'lucide-react';
import { CalcResult, AppState, SyllabusItem, TopicAttachment, DailyTargetState } from '../types';
import { GrowthArcDial } from './GrowthArcDial';
import { ALL_SUBJECTS, CORE_SUBJECTS, SUBJECT_COLORS, MOTIVATIONAL_QUOTES } from '../data/syllabus';
import { isItemDone, getActiveItems, formatDate, getIsoDate } from '../utils/calc';
import { YouTubeButton } from './YouTubeButton';
import { CATrackerButton } from './CATrackerButton';
import { BmcTrackerCard } from './BmcTrackerCard';

interface TodayDashboardProps {
  calc: CalcResult;
  state: AppState;
  onToggleTopic: (id: string, date?: string, minutes?: number) => void;
  onSaveAttachment: (id: string, attachment: TopicAttachment | null) => void;
  onLogStudySession: (minutes: number, subject: string, note?: string) => void;
  onUpdateDailyTargets?: (dailyTargets: DailyTargetState) => void;
  onNavigateToTab: (tab: string) => void;
  onOpenWhatsAppModal: () => void;
}

const getSubjectIcon = (subj: string) => {
  const s = subj.toLowerCase();
  if (s.includes('polity')) return Landmark;
  if (s.includes('geo')) return Globe;
  if (s.includes('hist')) return ScrollText;
  if (s.includes('sci')) return FlaskConical;
  if (s.includes('econ')) return Coins;
  if (s.includes('env')) return Leaf;
  if (s.includes('ethics')) return Scale;
  if (s.includes('essay') || s.includes('answer')) return PenTool;
  if (s.includes('pub')) return Compass;
  return BookMarked;
};

const getShortSubjectLabel = (subj: string): string => {
  if (subj === 'Sci and tech') return 'Science & Tech';
  if (subj === 'Optional : Public Administration') return 'Pub. Admin';
  if (subj === 'Indian Language : Gujarati') return 'Gujarati';
  if (subj === 'Current affairs') return 'Current Affairs';
  if (subj === 'Answer writing') return 'Answer Writing';
  if (subj === 'Mock tests') return 'Mock Tests';
  return subj;
};

export const TodayDashboard: React.FC<TodayDashboardProps> = ({
  calc,
  state,
  onToggleTopic,
  onSaveAttachment,
  onLogStudySession,
  onUpdateDailyTargets,
  onNavigateToTab,
  onOpenWhatsAppModal
}) => {
  // Focus Timer state
  const [showTimerPanel, setShowTimerPanel] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSubject, setTimerSubject] = useState(CORE_SUBJECTS[0]);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Completion Modal State
  const [completionItem, setCompletionItem] = useState<SyllabusItem | null>(null);
  const [completionMinutes, setCompletionMinutes] = useState(60);
  const [completionAttachment, setCompletionAttachment] = useState<{
    name: string;
    type: string;
    size: number;
    data: string;
  } | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    const qIdx = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
    setQuoteIndex(qIdx);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (timerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning]);

  const handleStopAndLogTimer = () => {
    const minutes = Math.max(1, Math.round(timerSeconds / 60));
    if (timerSeconds >= 10) {
      onLogStudySession(minutes, timerSubject);
    }
    setTimerRunning(false);
    setTimerSeconds(0);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setTimerSeconds(0);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result && completionItem) {
        const extension = file.name.split('.').pop();
        const safeTopicName = completionItem.topic.replace(/[^a-z0-9]/gi, '_').substring(0, 50);
        const newName = `${safeTopicName}.${extension}`;

        setCompletionAttachment({
          name: newName,
          type: file.type,
          size: file.size,
          data: event.target.result as string
        });
      }
      setIsUploading(false);
    };
    reader.onerror = () => {
      setIsUploading(false);
      setUploadError('Could not read the selected file. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleFinishCompletion = () => {
    if (completionItem) {
      onToggleTopic(completionItem.id, undefined, completionMinutes);
      if (completionAttachment) {
        onSaveAttachment(completionItem.id, completionAttachment);
      }
      setCompletionItem(null);
      setCompletionMinutes(60);
      setCompletionAttachment(null);
      setUploadError(null);
    }
  };

  const formatTimerTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs
        .toString()
        .padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resolveSyllabusSubject = (name: string): string => {
    const lower = name.toLowerCase();
    if (lower.includes('polity')) return 'Polity';
    if (lower.includes('geography')) return 'Geography';
    if (lower.includes('history')) return 'History';
    if (lower.includes('economy')) return 'Economy';
    if (lower.includes('pub') || lower.includes('administration')) return 'Optional : Public Administration';
    if (lower.includes('env') || lower.includes('ecology')) return 'Environment';
    if (lower.includes('sci')) return 'Sci and tech';
    if (lower.includes('essay')) return 'Essay';
    if (lower.includes('english')) return 'English';
    if (lower.includes('ethics')) return 'Ethics';
    if (lower.includes('csat') || lower.includes('aptitude') || lower.includes('reasoning')) return 'CSAT';
    if (lower.includes('gujarati') || lower.includes('language')) return 'Indian Language : Gujarati';
    if (lower.includes('answer') || lower.includes('writing')) return 'Answer writing';
    if (lower.includes('pyq')) return 'PYQs';
    if (lower.includes('mock')) return 'Mock tests';
    if (lower.includes('current')) return 'Current affairs';
    return name;
  };

  const isDaySelected = (dayArray: any[] | undefined, targetDay: number): boolean => {
    if (!dayArray || !Array.isArray(dayArray)) return false;
    const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const targetName = dayNames[targetDay];
    return dayArray.some((d) => {
      if (typeof d === 'number') return d === targetDay;
      if (typeof d === 'string') {
        const str = d.trim().toLowerCase();
        return str.startsWith(targetName) || Number(str) === targetDay;
      }
      return false;
    });
  };

  const todayStr = calc.todayStr || getIsoDate();
  const todayDateFormatted = formatDate(todayStr);
  const activeItems = useMemo(() => getActiveItems(state), [state]);

  const dailyTargetItems: SyllabusItem[] = useMemo(() => {
    const batch: SyllabusItem[] = [];

    const hinduTodayDone = activeItems.find((it) => it.k === 'hindu' && state.d[it.id] === todayStr);
    const hinduItem =
      hinduTodayDone ||
      activeItems.find((it) => it.k === 'hindu' && it.topic.includes(todayDateFormatted)) ||
      activeItems.find((it) => it.k === 'hindu' && !isItemDone(it, state)) ||
      activeItems.find((it) => it.k === 'hindu');
    if (hinduItem) batch.push(hinduItem);

    const tieTodayDone = activeItems.find((it) => it.k === 'tie' && state.d[it.id] === todayStr);
    const tieItem =
      tieTodayDone ||
      activeItems.find((it) => it.k === 'tie' && it.topic.includes(todayDateFormatted)) ||
      activeItems.find((it) => it.k === 'tie' && !isItemDone(it, state)) ||
      activeItems.find((it) => it.k === 'tie');
    if (tieItem) batch.push(tieItem);

    const otherTopics: SyllabusItem[] = [];
    const TOTAL_SLOTS = 4;

    const targets = state.targetsConfig || {
      subjectOrder: [
        'Polity',
        'Geography',
        'History',
        'Economy',
        'Optional : Public Administration',
        'Env & Ecology',
        'Sci & Tech',
        'Essay',
        'Ethics',
        'Indian Language : Gujarati',
        'Answer Writing',
        'PYQs',
        'Mock Tests'
      ],
      englishDays: [],
      aptitudeDays: [],
      visionDay: 1,
      pibDay: 10
    };

    const now = new Date();
    const todayDayOfWeek = now.getDay();
    const todayDateOfMonth = now.getDate();

    const isVisionDay = Number(targets.visionDay) === todayDateOfMonth;
    if (isVisionDay && otherTopics.length < TOTAL_SLOTS) {
      const visionTodayDone = activeItems.find((it) => it.k === 'vision' && state.d[it.id] === todayStr);
      const visionItem =
        visionTodayDone || activeItems.find((it) => it.k === 'vision' && !isItemDone(it, state));
      if (visionItem) otherTopics.push(visionItem);
    }

    const isPibDay = Number(targets.pibDay) === todayDateOfMonth;
    if (isPibDay && otherTopics.length < TOTAL_SLOTS) {
      const pibTodayDone = activeItems.find((it) => it.k === 'pib' && state.d[it.id] === todayStr);
      const pibItem = pibTodayDone || activeItems.find((it) => it.k === 'pib' && !isItemDone(it, state));
      if (pibItem) otherTopics.push(pibItem);
    }

    const isEnglishDay = isDaySelected(targets.englishDays, todayDayOfWeek);
    if (isEnglishDay && otherTopics.length < TOTAL_SLOTS) {
      const englishTodayDone = activeItems.find(
        (it) => it.subj.toLowerCase() === 'english' && state.d[it.id] === todayStr
      );
      const englishItem =
        englishTodayDone ||
        activeItems.find((it) => it.subj.toLowerCase() === 'english' && !isItemDone(it, state));
      if (englishItem) otherTopics.push(englishItem);
    }

    const isCsatDay = isDaySelected(targets.aptitudeDays, todayDayOfWeek);
    if (isCsatDay && otherTopics.length < TOTAL_SLOTS) {
      const csatTodayDone = activeItems.find(
        (it) =>
          (it.subj === 'CSAT' || it.k === 'csat' || it.subj.toLowerCase() === 'aptitude & reasoning') &&
          state.d[it.id] === todayStr
      );
      const csatItem =
        csatTodayDone ||
        activeItems.find(
          (it) =>
            (it.subj === 'CSAT' || it.k === 'csat' || it.subj.toLowerCase() === 'aptitude & reasoning') &&
            !isItemDone(it, state)
        );
      if (csatItem) otherTopics.push(csatItem);
    }

    const remainingSlots = TOTAL_SLOTS - otherTopics.length;
    if (remainingSlots > 0) {
      const selectedSubjects = (targets.subjectOrder || [])
        .map((s) => resolveSyllabusSubject(s))
        .filter((s) => s.toLowerCase() !== 'current affairs');

      const numSubjects = selectedSubjects.length;
      let limits: number[] = [];

      if (numSubjects === 1) {
        limits = [remainingSlots];
      } else if (numSubjects === 2) {
        limits = [Math.min(2, remainingSlots), Math.max(0, remainingSlots - 2)];
      } else if (numSubjects === 3) {
        limits = [
          Math.min(2, remainingSlots),
          Math.min(1, Math.max(0, remainingSlots - 2)),
          Math.max(0, remainingSlots - 3)
        ];
      } else {
        limits = [Math.min(2, remainingSlots), 1, 1, 1];
        while (limits.length < numSubjects) limits.push(1);
      }

      const coreTopics: SyllabusItem[] = [];
      selectedSubjects.forEach((subj, idx) => {
        if (coreTopics.length >= remainingSlots) return;
        const limit = limits[idx] || 1;
        if (limit <= 0) return;

        const doneToday = activeItems.filter(
          (it) => it.subj.toLowerCase() === subj.toLowerCase() && state.d[it.id] === todayStr
        );
        doneToday.forEach((item) => {
          if (coreTopics.length < remainingSlots && !coreTopics.some((t) => t.id === item.id)) {
            coreTopics.push(item);
          }
        });

        const needed = limit - doneToday.length;
        if (needed > 0) {
          const unticked = activeItems.filter(
            (it) => it.subj.toLowerCase() === subj.toLowerCase() && !isItemDone(it, state)
          );
          const toTake = unticked.slice(0, needed);
          toTake.forEach((item) => {
            if (coreTopics.length < remainingSlots && !coreTopics.some((t) => t.id === item.id)) {
              coreTopics.push(item);
            }
          });
        }
      });

      coreTopics.forEach((item) => otherTopics.push(item));
    }

    otherTopics.forEach((item) => {
      if (!batch.some((t) => t.id === item.id)) {
        batch.push(item);
      }
    });

    return batch;
  }, [state, todayStr, todayDateFormatted, activeItems]);

  useEffect(() => {
    if (dailyTargetItems.length > 0 && (!state.dailyTargets || state.dailyTargets.date !== todayStr)) {
      onUpdateDailyTargets?.({
        date: todayStr,
        topicIds: dailyTargetItems.map((it) => it.id)
      });
    }
  }, [dailyTargetItems, state.dailyTargets, todayStr, onUpdateDailyTargets]);

  const totalDailyCount = dailyTargetItems.length;
  const doneDailyCount = dailyTargetItems.filter((it) => isItemDone(it, state)).length;
  const isAllDailyDone = totalDailyCount > 0 && doneDailyCount === totalDailyCount;

  // KPI metrics
  const overallPrepPct = Math.round(calc.syllabusDonePct * 100);
  const perfPct = Math.round(calc.performanceScorePct * 100);
  const weeklyMinutesTotal = calc.dailyVelocityMinutes.reduce((a, b) => a + b[1], 0);
  const maxVelocity = Math.max(120, ...calc.dailyVelocityMinutes.map((v) => v[1]));
  const peakDayMinutes = Math.max(0, ...calc.dailyVelocityMinutes.map((v) => v[1]));

  // Circular SVG Ring constants for Overall Prep card
  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (overallPrepPct / 100) * ringCircumference;

  return (
    <div className="space-y-5">
      {/* Row 1: Top 4 Neumorphic KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* KPI 1: Overall Prep Ring */}
        <div className="neu-card p-4 flex items-center gap-4">
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center rounded-full neu-inset-sm">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="5.5"
                className="text-black/5 dark:text-white/10"
              />
              <circle
                cx="32"
                cy="32"
                r={ringRadius}
                fill="none"
                stroke="#4FA382"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <span className="absolute text-sm font-bold font-mono-num text-[#1B2C47] dark:text-[#F1F5F9]">
              {overallPrepPct}%
            </span>
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#1B2C47] dark:text-[#F1F5F9] truncate">
              Overall Prep
            </div>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Target: 100%
            </div>
            <div className="text-[11px] font-mono-num text-[#4FA382] font-semibold mt-1">
              {calc.doneCoreCount}/{calc.totalCoreCount} modules
            </div>
          </div>
        </div>

        {/* KPI 2: Study Logged */}
        <div className="neu-card p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full neu-inset flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0] shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-xl font-bold font-mono-num text-[#1B2C47] dark:text-[#F1F5F9] leading-tight">
                {calc.totalStudyHours.toFixed(1)} hrs
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                Study Logged ({calc.studyVelocityPerDay.toFixed(1)}/day)
              </div>
            </div>
          </div>
          <div className="w-full h-2 rounded-full neu-inset-sm p-0.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#4FA382] transition-all duration-500"
              style={{
                width: `${
                  weeklyMinutesTotal > 0
                    ? Math.min(100, (weeklyMinutesTotal / (7 * 240)) * 100)
                    : 0
                }%`
              }}
            />
          </div>
        </div>

        {/* KPI 3: Revision Coverage */}
        <div className="neu-card p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full neu-inset flex items-center justify-center shrink-0">
              <span className="w-7 h-7 rounded-full bg-[#1E3554] dark:bg-[#8FB0F0] text-white dark:text-[#141C27] flex items-center justify-center">
                <Check className="w-4 h-4 stroke-[3]" />
              </span>
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-xl font-bold font-mono-num text-[#1B2C47] dark:text-[#F1F5F9] leading-tight">
                {perfPct}%
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                Revision Coverage ({calc.totalRevisionsDone})
              </div>
            </div>
          </div>
          <div className="w-full h-2 rounded-full neu-inset-sm p-0.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1E3554] dark:bg-[#8FB0F0] transition-all duration-500"
              style={{ width: `${perfPct > 0 ? Math.min(100, perfPct) : 0}%` }}
            />
          </div>
        </div>

        {/* KPI 4: Prelims Target (Warm Highlight Card) */}
        <div className="neu-card-warm p-4 flex flex-col justify-between gap-2">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full neu-inset flex items-center justify-center text-[#C8873D] dark:text-[#E0A458] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-xl font-bold font-mono-num text-[#1B2C47] dark:text-[#F1F5F9] leading-tight">
                {calc.daysToExam > 0 ? `${calc.daysToExam} Days` : 'Exam Day'}
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                Prelims · {formatDate(state.exam)}
              </div>
            </div>
          </div>
          <div className="text-[11px] font-medium text-[#9A6525] dark:text-[#E0A458] truncate pt-0.5">
            Projected finish: {calc.projectedFinishDate ? formatDate(calc.projectedFinishDate) : 'Read 1st topic'}
          </div>
        </div>
      </div>

      {/* Revisions Due Warm Alert Banner */}
      {calc.revisionsDue.length > 0 && (
        <div className="neu-card-warm p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full neu-inset flex items-center justify-center text-[#C8873D] dark:text-[#E0A458] shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                {calc.revisionsDue.length} Spaced Revisions Due Today
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Active recall at planned intervals locks core topics into long-term memory.
              </div>
            </div>
          </div>
          <button
            onClick={() => onNavigateToTab('rev')}
            className="neu-btn-navy px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            Open Revision Queue <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Row 2: Today's Plan & Weekly Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Today's Plan */}
        <div className="neu-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl neu-inset-sm flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0] shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9] truncate">
                    Today's Plan
                  </h2>
                </div>
              </div>
              <span className="neu-inset-sm px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-semibold text-[#64748B] dark:text-[#94A3B8] shrink-0">
                {todayDateFormatted}
              </span>
            </div>

            {isAllDailyDone && (
              <div className="neu-inset rounded-xl p-3.5 mb-3.5 text-center border border-[#4FA382]/30">
                <div className="text-sm font-bold text-[#28745A] dark:text-[#4FA582]">
                  All Daily Targets Completed
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                  Outstanding discipline. Tomorrow's batch loads automatically at midnight.
                </p>
              </div>
            )}

            <div className="divide-y divide-black/5 dark:divide-white/5">
              {dailyTargetItems.length === 0 ? (
                <div className="py-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
                  All standard syllabus targets are completed.
                </div>
              ) : (
                dailyTargetItems.map((item) => {
                  const done = isItemDone(item, state);
                  return (
                    <div
                      key={item.id}
                      className={`py-2.5 flex items-center justify-between gap-3 group transition-opacity ${
                        done ? 'opacity-80' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <button
                          onClick={() => onToggleTopic(item.id)}
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer ${
                            done
                              ? 'bg-[#6F8BA8] dark:bg-[#4FA582] text-white shadow-xs'
                              : 'neu-inset-sm text-transparent hover:text-[#1E3554]/50 dark:hover:text-[#8FB0F0]/50'
                          }`}
                          title={done ? 'Completed! Click to uncheck' : 'Click to mark complete'}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-sm font-medium leading-snug ${
                                done
                                  ? 'text-[#64748B] dark:text-[#94A3B8] line-through'
                                  : 'text-[#1B2C47] dark:text-[#F1F5F9]'
                              }`}
                            >
                              {item.topic}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                            {item.subSec && (
                              <span className="neu-inset-sm px-1.5 py-0.5 rounded text-[10px] font-semibold text-[#1E3554] dark:text-[#8FB0F0]">
                                {item.subSec}
                              </span>
                            )}
                            <span
                              className="font-semibold"
                              style={{ color: SUBJECT_COLORS[item.subj] || 'currentColor' }}
                            >
                              {item.sec && item.sec !== item.subj ? `${item.subj} · ${item.sec}` : item.subj}
                            </span>
                            <span>·</span>
                            <span className="font-mono-num">{item.m}m</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => setCompletionItem(item)}
                          className="p-1.5 rounded-lg text-[#64748B] hover:text-[#C8873D] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                          title="Log custom study minutes & notes"
                        >
                          <Clock className="w-3.5 h-3.5" />
                        </button>
                        {(item.k === 'hindu' || item.k === 'tie') && <CATrackerButton />}
                        <YouTubeButton topic={item.topic} subject={item.subj} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-xs">
            <span className="text-[#64748B] dark:text-[#94A3B8] font-mono-num">
              {doneDailyCount} / {totalDailyCount} completed
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateToTab('pib')}
                className="font-semibold text-[var(--accent)] hover:underline flex items-center gap-1 cursor-pointer"
                title="Open PIB Nexus Current Affairs"
              >
                <span>🏛️ PIB Nexus</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateToTab('topics')}
                className="font-semibold text-[#1E3554] dark:text-[#8FB0F0] hover:underline flex items-center gap-1 cursor-pointer"
              >
                View Study Plan <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Weekly Progress Bar Chart */}
        <div className="neu-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl neu-inset-sm flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0]">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                    Weekly Progress
                  </h2>
                </div>
              </div>
              <span className="neu-inset-sm px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                Last 7 Days
              </span>
            </div>

            <div className="mt-6">
              <div className="flex items-end justify-between gap-3 h-40 px-2">
                {calc.dailyVelocityMinutes.map(([date, minutes], idx) => {
                  const heightPct =
                    minutes > 0 ? Math.min(100, Math.max(12, (minutes / maxVelocity) * 100)) : 0;
                  const isPeak = minutes > 0 && minutes === peakDayMinutes;
                  const displayVal =
                    minutes === 0
                      ? '0m'
                      : minutes >= 60
                      ? `${(minutes / 60).toFixed(1).replace(/\.0$/, '')}h`
                      : `${minutes}m`;

                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
                      <span className="text-[11px] font-mono-num font-semibold text-[#64748B] dark:text-[#94A3B8] mb-2">
                        {displayVal}
                      </span>
                      <div className="w-full flex items-end justify-center flex-1">
                        <div
                          className={`w-full max-w-[38px] rounded-t-lg transition-all duration-500 ${
                            minutes === 0
                              ? 'bg-[#D6DFEC]/45 dark:bg-white/5'
                              : isPeak
                              ? 'bg-[#1E3554] dark:bg-[#8FB0F0] shadow-md'
                              : 'bg-[#B5C4D8] dark:bg-[#334663]'
                          }`}
                          style={{ height: `${heightPct}%` }}
                          title={`${date}: ${minutes} mins logged`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="h-px w-full bg-black/10 dark:bg-white/10 mt-1" />

              <div className="flex justify-between gap-3 px-2 mt-2.5">
                {calc.dailyVelocityMinutes.map(([date], idx) => {
                  const dt = new Date(date + 'T00:00:00Z');
                  const dayShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dt.getUTCDay()];
                  return (
                    <div key={idx} className="flex-1 text-center">
                      <span className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                        {dayShort}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3 text-[#64748B] dark:text-[#94A3B8]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#1E3554] dark:bg-[#8FB0F0]" /> Peak Day
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#B5C4D8] dark:bg-[#334663]" /> Regular
              </span>
            </div>
            <span className="font-mono-num font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
              Total: {(weeklyMinutesTotal / 60).toFixed(1)} hrs ({weeklyMinutesTotal}m)
            </span>
          </div>
        </div>
      </div>

      {/* Row 3: Growth Arc (under Today's Plan) & Quick Actions + Revision Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-5">
          <GrowthArcDial score={calc.legacyScorePct * 100} isLegacy={state.mode === 'legacy'} />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          {/* Quick Actions */}
          <div className="neu-card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl neu-inset-sm flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0]">
                  <Zap className="w-4 h-4" />
                </div>
                <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  Quick Actions
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={() => onNavigateToTab('rev')}
                  className="neu-btn px-3 py-3 rounded-xl flex items-center gap-2.5 text-left cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg neu-inset-sm flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0] shrink-0">
                    <RotateCcw className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] leading-tight">
                    Start Revision
                  </span>
                </button>

                <button
                  onClick={() => setShowTimerPanel((prev) => !prev)}
                  className={`neu-btn px-3 py-3 rounded-xl flex items-center gap-2.5 text-left cursor-pointer ${
                    timerRunning || showTimerPanel ? 'ring-1 ring-[#1E3554]/30 dark:ring-[#8FB0F0]/40' : ''
                  }`}
                >
                  <span className="w-8 h-8 rounded-lg neu-inset-sm flex items-center justify-center text-[#C8873D] dark:text-[#E0A458] shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] block leading-tight">
                      Focus Timer
                    </span>
                    {timerSeconds > 0 && (
                      <span className="text-[10px] font-mono-num text-[#4FA382] font-bold">
                        {formatTimerTime(timerSeconds)}
                      </span>
                    )}
                  </span>
                </button>

                <button
                  onClick={() => onNavigateToTab('mocks')}
                  className="neu-btn px-3 py-3 rounded-xl flex items-center gap-2.5 text-left cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg neu-inset-sm flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0] shrink-0">
                    <FileText className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] leading-tight">
                    Mocks & PYQs
                  </span>
                </button>

                <button
                  onClick={onOpenWhatsAppModal}
                  className="neu-btn px-3 py-3 rounded-xl flex items-center gap-2.5 text-left cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg neu-inset-sm flex items-center justify-center text-[#4FA382] shrink-0">
                    <Send className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] leading-tight">
                    Daily Brief
                  </span>
                </button>
              </div>
            </div>

            {/* Interactive Focus Study Timer Drawer (when opened) */}
            {showTimerPanel && (
              <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <select
                    value={timerSubject}
                    onChange={(e) => setTimerSubject(e.target.value)}
                    className="neu-input px-2.5 py-1.5 rounded-lg text-xs font-medium max-w-[140px]"
                    aria-label="Study session subject"
                  >
                    {CORE_SUBJECTS.map((subj) => (
                      <option key={subj} value={subj}>
                        {getShortSubjectLabel(subj)}
                      </option>
                    ))}
                  </select>
                  <span className="neu-inset-sm px-3 py-1.5 rounded-lg text-sm font-mono-num font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                    {formatTimerTime(timerSeconds)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setTimerRunning((prev) => !prev)}
                    className="neu-btn-navy px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {timerRunning ? 'Pause' : 'Start'}
                  </button>
                  {timerSeconds > 0 && (
                    <>
                      <button
                        onClick={handleStopAndLogTimer}
                        className="neu-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#4FA382] cursor-pointer"
                        title="Stop timer and log minutes to Study Velocity"
                      >
                        Log
                      </button>
                      <button
                        onClick={handleResetTimer}
                        className="neu-btn p-1.5 rounded-lg text-[#64748B] cursor-pointer"
                        title="Reset timer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Revision Tracker */}
          <div className="neu-card p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl neu-inset-sm flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0]">
                  <RotateCcw className="w-4 h-4" />
                </div>
                <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  Revision Tracker
                </h2>
              </div>
              <span className="text-xs font-mono-num font-bold text-[#C8873D] dark:text-[#E0A458]">
                {calc.revisionsDue.length} Due
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div>
                <div className="text-lg font-bold font-mono-num text-[#1B2C47] dark:text-[#F1F5F9]">
                  {calc.totalRevisionsDone} Rounds
                </div>
                <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Spaced recall passes
                </div>
              </div>
              <div className="flex-1 h-3 rounded-full neu-inset-sm p-0.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#1E3554] dark:bg-[#8FB0F0] transition-all duration-500"
                  style={{ width: `${perfPct > 0 ? Math.min(100, perfPct) : 0}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-black/5 dark:border-white/5">
              <span className="text-[#64748B] dark:text-[#94A3B8]">
                Retention Index: <strong className="font-mono-num text-[#1B2C47] dark:text-[#F1F5F9]">{perfPct}%</strong>
              </span>
              <button
                onClick={() => onNavigateToTab('rev')}
                className="font-semibold text-[#1E3554] dark:text-[#8FB0F0] hover:underline flex items-center gap-1 cursor-pointer"
              >
                View Details <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Full Subject Focus Grid (All 16 Subjects) */}
      <div className="neu-card p-5">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl neu-inset-sm flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0]">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                Subject Focus
              </h2>
            </div>
          </div>
          <span className="neu-inset-sm px-3 py-1 rounded-lg text-[11px] font-mono-num font-semibold text-[#64748B] dark:text-[#94A3B8]">
            All {ALL_SUBJECTS.length} Subjects
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
          {ALL_SUBJECTS.map((subj) => {
            const stat = calc.subjectStats[subj] || { total: 0, done: 0, pct: 0 };
            const pct = Math.round(stat.pct * 100);
            const Icon = getSubjectIcon(subj);

            return (
              <button
                key={subj}
                onClick={() => onNavigateToTab('topics')}
                className="neu-card-sm p-3 flex flex-col items-center text-center justify-between gap-2 hover:scale-[1.02] transition-transform cursor-pointer"
                title={`${subj}: ${stat.done}/${stat.total} topics completed`}
              >
                <div className="w-9 h-9 rounded-xl neu-inset-sm flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0]">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="w-full min-w-0">
                  <div className="text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] truncate">
                    {getShortSubjectLabel(subj)}
                  </div>
                  <div className="text-sm font-bold font-mono-num text-[#1B2C47] dark:text-[#F1F5F9] mt-0.5">
                    {pct}%
                  </div>
                  <div className="text-[10px] font-mono-num text-[#64748B] dark:text-[#94A3B8]">
                    {stat.done}/{stat.total}
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full neu-inset-sm overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: SUBJECT_COLORS[subj] || '#1E3554'
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* BMC Bare Minimum Effort Tracker */}
      <BmcTrackerCard />

      {/* Row 5: Motivational Quote Card */}
      <div className="neu-card-warm p-5 relative overflow-hidden flex flex-col justify-between">
        <div className="relative z-10 flex items-start gap-3.5 max-w-[85%]">
          <div className="w-9 h-9 rounded-full neu-inset flex items-center justify-center text-[#C8873D] dark:text-[#E0A458] shrink-0 mt-0.5">
            <Quote className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm sm:text-base italic font-reading text-[#1B2C47] dark:text-[#F1F5F9] leading-relaxed">
              “{MOTIVATIONAL_QUOTES[quoteIndex].text}”
            </p>
            <div className="mt-2 flex items-center gap-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span className="font-medium">— {MOTIVATIONAL_QUOTES[quoteIndex].author}</span>
              <button
                onClick={() => setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length)}
                className="font-semibold text-[#C8873D] dark:text-[#E0A458] hover:underline cursor-pointer"
              >
                Next Quote
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Decorative Mountain Peak + Flag Illustration */}
        <svg
          viewBox="0 0 180 95"
          className="w-36 sm:w-44 h-auto absolute right-2 bottom-0 text-[#CBD5E1] dark:text-white/10 pointer-events-none select-none"
          aria-hidden="true"
        >
          <path d="M10 95 L62 42 L98 76 L132 22 L175 95 Z" fill="currentColor" opacity="0.55" />
          <path d="M68 95 L112 45 L146 95 Z" fill="currentColor" opacity="0.35" />
          <line x1="132" y1="22" x2="132" y2="8" stroke="#C8873D" strokeWidth="1.6" />
          <path d="M132 8 L144 12 L132 16 Z" fill="#C8873D" />
        </svg>
      </div>

      {/* Completion Modal */}
      {completionItem &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
            <div className="neu-card w-full max-w-md p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-3.5">
                <div className="min-w-0 pr-2">
                  <h3 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                    Mark Module Complete
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                    {completionItem.topic} ({completionItem.subj})
                  </p>
                </div>
                <button
                  onClick={() => {
                    setCompletionItem(null);
                    setUploadError(null);
                  }}
                  className="neu-btn p-1.5 rounded-lg text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                    Actual Study Duration (Minutes)
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-2.5 w-4 h-4 text-[#64748B]" />
                    <input
                      type="number"
                      value={completionMinutes}
                      onChange={(e) => setCompletionMinutes(parseInt(e.target.value, 10) || 0)}
                      className="neu-input w-full pl-9 pr-4 py-2 rounded-xl text-sm font-mono-num font-semibold"
                      placeholder="e.g. 60"
                    />
                  </div>
                  <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-1">
                    Updates your logged hours and growth arc momentum.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                    Attach Study Notes (PDF, Image, Text)
                  </label>
                  {!completionAttachment ? (
                    <label className="neu-inset flex flex-col items-center justify-center w-full h-24 rounded-xl cursor-pointer group">
                      <Upload className="w-5 h-5 text-[#64748B] group-hover:text-[#C8873D] transition-colors mb-1.5" />
                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                        <span className="font-semibold text-[#C8873D]">Click to upload</span> study note
                      </p>
                      <input
                        type="file"
                        className="hidden"
                        onChange={handleFileUpload}
                        disabled={isUploading}
                      />
                    </label>
                  ) : (
                    <div className="neu-inset-sm flex items-center justify-between p-3 rounded-xl">
                      <div className="flex items-center gap-2.5 truncate">
                        <FileText className="w-5 h-5 text-[#4FA382] shrink-0" />
                        <div className="truncate">
                          <div className="text-xs font-bold text-[#1B2C47] dark:text-[#F1F5F9] truncate">
                            {completionAttachment.name}
                          </div>
                          <div className="text-[10px] font-mono-num text-[#4FA382]">
                            {(completionAttachment.size / 1024).toFixed(1)} KB Ready
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => setCompletionAttachment(null)}
                        className="p-1 text-[#64748B] hover:text-[#C05654] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {uploadError && (
                    <p className="text-xs text-[#C05654] mt-1.5">{uploadError}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  onClick={() => {
                    setCompletionItem(null);
                    setUploadError(null);
                  }}
                  className="neu-btn flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#64748B] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFinishCompletion}
                  className="neu-btn-navy flex-2 px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" /> Confirm & Log
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
