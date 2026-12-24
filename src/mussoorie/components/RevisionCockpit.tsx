import React, { useState } from 'react';
import { RotateCcw, AlertCircle, CheckCircle2, Clock, Check } from 'lucide-react';
import { AppState, CalcResult } from '../types';
import { SUBJECT_COLORS } from '../data/syllabus';
import { getRevisionOffsets } from '../utils/calc';
import { YouTubeButton } from './YouTubeButton';

interface RevisionCockpitProps {
  calc: CalcResult;
  state: AppState;
  onLogRevision: (id: string, revIndex: number) => void;
  onLogAllDueRevisions: () => void;
}

export const RevisionCockpit: React.FC<RevisionCockpitProps> = ({
  calc,
  state,
  onLogRevision,
  onLogAllDueRevisions
}) => {
  const [filterType, setFilterType] = useState<'all' | 'overdue' | 'today'>('all');
  const offsets = getRevisionOffsets(state.mode);
  const todayStr = calc.todayStr;

  const overdueCount = calc.revisionsDue.filter((r) => r.isOverdue).length;
  const todayCount = calc.revisionsDue.filter((r) => !r.isOverdue).length;

  const displayedList = calc.revisionsDue.filter((rev) => {
    if (filterType === 'overdue') return rev.isOverdue;
    if (filterType === 'today') return !rev.isOverdue;
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Header Info & Strategy Summary */}
      <div className="neu-card p-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl neu-inset-sm flex items-center justify-center text-[#C8873D]">
                <RotateCcw className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                Spaced Repetition Command Center
              </h2>
            </div>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1.5 max-w-2xl">
              Active recall at day +1, +7, +15, +30, +60, +90, +120, and +240 breaks the forgetting curve and secures high marks across Prelims & Mains.
            </p>
          </div>

          {calc.revisionsDue.length > 0 && state.mode !== 'legacy' && (
            <button
              onClick={onLogAllDueRevisions}
              className="neu-btn-navy px-4 py-2.5 text-xs font-semibold rounded-xl flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <Check className="w-4 h-4" /> Mark All Due Done ({calc.revisionsDue.length})
            </button>
          )}
        </div>

        {/* 3 Metric Wells */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 pt-5 border-t border-black/5 dark:border-white/5">
          <div className="neu-inset p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#C05654] dark:text-[#E07A78]">
                Overdue Revisions
              </span>
              <AlertCircle className="w-4 h-4 text-[#C05654]" />
            </div>
            <div className="text-2xl font-bold font-mono-num text-[#C05654] dark:text-[#E07A78] mt-1">
              {overdueCount}
            </div>
            <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Prioritize to prevent memory decay
            </div>
          </div>

          <div className="neu-inset p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#C8873D] dark:text-[#E0A458]">
                Scheduled for Today
              </span>
              <Clock className="w-4 h-4 text-[#C8873D]" />
            </div>
            <div className="text-2xl font-bold font-mono-num text-[#C8873D] dark:text-[#E0A458] mt-1">
              {todayCount}
            </div>
            <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Scheduled recall cycle for {todayStr}
            </div>
          </div>

          <div className="neu-inset p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#4FA382]">
                Total Revision Passes
              </span>
              <CheckCircle2 className="w-4 h-4 text-[#4FA382]" />
            </div>
            <div className="text-2xl font-bold font-mono-num text-[#4FA382] mt-1">
              {calc.totalRevisionsDone}
            </div>
            <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Logged milestone reviews to date
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="neu-inset-sm p-1 rounded-xl flex items-center gap-1">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              filterType === 'all'
                ? 'neu-btn-navy text-white'
                : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#1B2C47] dark:hover:text-[#F1F5F9]'
            }`}
          >
            All Actionable ({calc.revisionsDue.length})
          </button>
          <button
            onClick={() => setFilterType('overdue')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              filterType === 'overdue'
                ? 'bg-[#C05654] text-white shadow-xs'
                : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#1B2C47] dark:hover:text-[#F1F5F9]'
            }`}
          >
            Overdue ({overdueCount})
          </button>
          <button
            onClick={() => setFilterType('today')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              filterType === 'today'
                ? 'bg-[#C8873D] text-white shadow-xs'
                : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#1B2C47] dark:hover:text-[#F1F5F9]'
            }`}
          >
            Today ({todayCount})
          </button>
        </div>

        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] font-mono-num">
          Schedule: +1d, +7d, +15d, +30d, +60d, +90d, +120d, +240d
        </div>
      </div>

      {/* Revision Queue Cards */}
      <div className="space-y-3.5">
        {displayedList.length === 0 ? (
          <div className="neu-card p-12 text-center">
            <div className="w-12 h-12 rounded-full neu-inset mx-auto mb-3 flex items-center justify-center text-[#4FA382]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
              Revision Queue is Clear!
            </h3>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1 max-w-sm mx-auto">
              You are caught up with scheduled spaced repetition. Complete new syllabus topics in Study Plan to feed upcoming cycles.
            </p>
          </div>
        ) : (
          displayedList.map(({ item, dueDate, revIndex, isOverdue }) => {
            const subjectColor = SUBJECT_COLORS[item.subj] || '#1E3554';
            const readingDate = state.d[item.id] || '';
            const revLogs = state.r[item.id] || [0, 0, 0, 0, 0, 0, 0, 0];
            const currentRevNum = revIndex >= 0 ? revIndex + 1 : 1;
            const currentIntervalDays = revIndex >= 0 ? offsets[revIndex] : 7;

            return (
              <div
                key={item.id}
                className="neu-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg text-white"
                      style={{ backgroundColor: subjectColor }}
                    >
                      {item.subj}
                    </span>
                    {item.sec && item.sec !== item.subj && (
                      <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {item.sec}
                      </span>
                    )}

                    {isOverdue ? (
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#C05654]/15 text-[#C05654] dark:text-[#E07A78] ml-auto sm:ml-2">
                        Overdue since {dueDate}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#C8873D]/15 text-[#C8873D] dark:text-[#E0A458] ml-auto sm:ml-2">
                        Due Today
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                      {item.topic}
                    </h3>
                    <YouTubeButton topic={item.topic} subject={item.subj} />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] dark:text-[#94A3B8] mt-1.5">
                    <span>
                      Initial reading: <strong className="font-mono-num">{readingDate}</strong>
                    </span>
                    <span>·</span>
                    <span>
                      Target Recall: <strong>R{currentRevNum} (+{currentIntervalDays} days)</strong>
                    </span>
                  </div>

                  {/* 8 Pip Sequence */}
                  <div className="flex items-center gap-1.5 mt-3">
                    <span className="text-xs text-[#64748B] dark:text-[#94A3B8] mr-1">Progress:</span>
                    {offsets.map((off, idx) => {
                      const isDone = Boolean(revLogs[idx]);
                      const isCurrent = idx === revIndex;

                      let pipClass = 'neu-inset-sm text-[#64748B] dark:text-[#94A3B8]';
                      if (isDone) pipClass = 'bg-[#4FA382] text-white shadow-2xs';
                      else if (isCurrent && isOverdue)
                        pipClass = 'bg-[#C05654] text-white animate-pulse';
                      else if (isCurrent) pipClass = 'bg-[#C8873D] text-white';

                      return (
                        <button
                          key={idx}
                          onClick={() => onLogRevision(item.id, idx)}
                          className={`w-6 h-6 rounded-lg text-xs font-mono-num font-semibold flex items-center justify-center transition-all cursor-pointer ${pipClass}`}
                          title={`Revision R${idx + 1} (+${off}d)`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action button */}
                <div className="shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => onLogRevision(item.id, revIndex >= 0 ? revIndex : 0)}
                    className="neu-btn-navy w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Check className="w-3.5 h-3.5" /> Log R{currentRevNum} Complete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
