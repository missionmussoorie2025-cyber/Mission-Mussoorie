import React, { useState } from 'react';
import { Target, Check, Clock, ChevronDown, ChevronUp } from 'lucide-react';

interface BmcRow {
  no: number;
  activity: string;
  target: string;
}

const BMC_ITEMS: BmcRow[] = [
  { no: 1, activity: 'Static GS', target: '3 hours' },
  { no: 2, activity: 'Revision', target: '1.5 hours' },
  { no: 3, activity: 'Current Affairs', target: '1 hour' },
  { no: 4, activity: 'PYQs', target: '20 questions / 30 minutes' },
  { no: 5, activity: 'Optional (Public Administration)', target: '2 hours' },
  { no: 6, activity: 'Answer Writing', target: '2 answers' },
  { no: 7, activity: 'Terminology', target: '20 words' },
  { no: 8, activity: 'Newspaper', target: '1 newspaper' },
  { no: 9, activity: 'PIB', target: '2 important articles' },
];

export const BmcTrackerCard: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [completedMap, setCompletedMap] = useState<Record<number, boolean>>({});

  const toggleItem = (no: number) => {
    setCompletedMap((prev) => ({
      ...prev,
      [no]: !prev[no],
    }));
  };

  const completedCount = BMC_ITEMS.filter((item) => completedMap[item.no]).length;
  const progressPct = Math.round((completedCount / BMC_ITEMS.length) * 100);

  return (
    <div className="neu-card p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl neu-inset-sm flex items-center justify-center text-[#1B2C47] dark:text-[#F1F5F9] shrink-0">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                BMC Bare Minimum Effort
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-mono-num font-bold bg-[var(--row-alt)] text-[var(--fg)] border border-[var(--line)]">
                {completedCount}/{BMC_ITEMS.length} Done
              </span>
            </div>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Daily mandatory foundation targets for UPSC CSE preparation
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="neu-btn p-2 rounded-xl text-[#64748B] hover:text-[#1B2C47] dark:hover:text-[#F1F5F9] cursor-pointer"
            aria-label={isOpen ? 'Collapse BMC checklist' : 'Expand BMC checklist'}
          >
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 rounded-full neu-inset-sm p-0.5 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#1B2C47] dark:bg-[#8FB0F0] transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {isOpen && (
        <div className="overflow-x-auto pt-1">
          <table className="w-full border-collapse text-xs sm:text-[13px] text-left">
            <thead>
              <tr className="border-b border-[var(--line)] text-[#64748B] dark:text-[#94A3B8] font-semibold">
                <th className="py-2.5 px-3 text-center w-12">No.</th>
                <th className="py-2.5 px-3">Activity</th>
                <th className="py-2.5 px-3 text-right">Daily Minimum Target</th>
                <th className="py-2.5 px-3 text-center w-16">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {BMC_ITEMS.map((item) => {
                const isDone = Boolean(completedMap[item.no]);
                return (
                  <tr
                    key={item.no}
                    onClick={() => toggleItem(item.no)}
                    className={`transition-colors cursor-pointer hover:bg-[var(--row-alt)] ${
                      isDone ? 'bg-black/5 dark:bg-white/5 opacity-75' : ''
                    }`}
                  >
                    <td className="py-2.5 px-3 text-center font-mono-num font-bold text-[#64748B]">
                      {item.no}
                    </td>
                    <td className={`py-2.5 px-3 font-medium text-[#1B2C47] dark:text-[#F1F5F9] ${isDone ? 'line-through' : ''}`}>
                      {item.activity}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono-num font-semibold text-[#1B2C47] dark:text-[#F1F5F9]">
                      {item.target}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <button
                        type="button"
                        className={`w-6 h-6 rounded-lg inline-flex items-center justify-center transition-all ${
                          isDone
                            ? 'bg-[#1B2C47] dark:bg-[#8FB0F0] text-white dark:text-[#141C27] shadow-xs'
                            : 'neu-inset-sm text-transparent hover:border-[#1B2C47]'
                        }`}
                        aria-label={`Mark ${item.activity} complete`}
                      >
                        <Check className={`w-3.5 h-3.5 stroke-[3] ${isDone ? 'text-white dark:text-[#141C27]' : 'opacity-0'}`} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
