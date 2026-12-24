import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, Check, Edit2, X } from 'lucide-react';
import { AppState, CalcResult, MockScore } from '../types';
import { ALL_ITEMS } from '../data/syllabus';
import { isItemDone } from '../utils/calc';

interface MocksTrackerProps {
  calc: CalcResult;
  state: AppState;
  onToggleTopic: (id: string) => void;
  onSaveMockScore: (id: string, score: MockScore) => void;
}

export const MocksTracker: React.FC<MocksTrackerProps> = ({
  calc,
  state,
  onToggleTopic,
  onSaveMockScore
}) => {
  const [activeTab, setActiveTab] = useState<'mocks' | 'pyq'>('mocks');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editP1, setEditP1] = useState<string>('');
  const [editCsat, setEditCsat] = useState<string>('');
  const [editDate, setEditDate] = useState<string>('');
  const [editNotes, setEditNotes] = useState<string>('');

  const mockItems = ALL_ITEMS.filter((it) => it.k === 'mock');
  const pyqItems = ALL_ITEMS.filter((it) => it.k === 'pyq');
  const activeItems = activeTab === 'mocks' ? mockItems : pyqItems;

  const attemptedMocks = mockItems.filter((it) => isItemDone(it, state));
  const attemptedPYQs = pyqItems.filter((it) => state.x[it.id]);

  let totalP1Score = 0;
  let p1Count = 0;
  let highestP1 = 0;

  mockItems.forEach((it) => {
    const sc = state.mockScores?.[it.id];
    if (sc?.p1Score !== undefined) {
      totalP1Score += sc.p1Score;
      p1Count++;
      if (sc.p1Score > highestP1) highestP1 = sc.p1Score;
    }
  });

  const avgP1Score = p1Count > 0 ? (totalP1Score / p1Count).toFixed(1) : '—';

  const handleOpenEdit = (id: string) => {
    const existing = state.mockScores?.[id] || {};
    setEditingItemId(id);
    setEditP1(existing.p1Score !== undefined ? existing.p1Score.toString() : '');
    setEditCsat(existing.csatScore !== undefined ? existing.csatScore.toString() : '');
    setEditDate(existing.date || state.d[id] || calc.todayStr);
    setEditNotes(existing.notes || '');
  };

  const handleSaveScore = () => {
    if (editingItemId) {
      const p1 = editP1 !== '' ? parseFloat(editP1) : undefined;
      const csat = editCsat !== '' ? parseFloat(editCsat) : undefined;
      onSaveMockScore(editingItemId, {
        p1Score: p1,
        csatScore: csat,
        date: editDate,
        notes: editNotes
      });
      const targetItem =
        mockItems.find((it) => it.id === editingItemId) ||
        pyqItems.find((it) => it.id === editingItemId);
      if (p1 !== undefined && targetItem && !isItemDone(targetItem, state)) {
        onToggleTopic(editingItemId);
      }
      setEditingItemId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Overview Card */}
      <div className="neu-card p-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl neu-inset-sm flex items-center justify-center text-[#C8873D]">
                <Award className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                Mock Tests & PYQ Performance Journal
              </h2>
            </div>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1.5 max-w-2xl">
              100 Full-Length Mocks & 31 Years of UPSC Prelims (1996–2026). Record GS Paper 1 marks and ensure CSAT clears the 66.67 qualifying mark.
            </p>
          </div>
        </div>

        {/* 4 Metric Wells */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-5 pt-5 border-t border-black/5 dark:border-white/5">
          <div className="neu-inset-sm p-3.5 rounded-xl">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">Mocks Attempted</span>
            <div className="text-2xl font-bold font-mono-num text-[#1B2C47] dark:text-[#F1F5F9] mt-1">
              {attemptedMocks.length} / 100
            </div>
            <div className="text-[11px] font-semibold text-[#4FA382] mt-0.5">
              {Math.round((attemptedMocks.length / 100) * 100)}% completed
            </div>
          </div>

          <div className="neu-inset-sm p-3.5 rounded-xl">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">PYQ Papers</span>
            <div className="text-2xl font-bold font-mono-num text-[#1B2C47] dark:text-[#F1F5F9] mt-1">
              {attemptedPYQs.length} / 31
            </div>
            <div className="text-[11px] font-semibold text-[#C8873D] mt-0.5">
              1996–2026 standard
            </div>
          </div>

          <div className="neu-inset-sm p-3.5 rounded-xl">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">Avg GS-1 Score</span>
            <div className="text-2xl font-bold font-mono-num text-[#1E3554] dark:text-[#8FB0F0] mt-1">
              {avgP1Score}
            </div>
            <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Target: 95–105+
            </div>
          </div>

          <div className="neu-inset-sm p-3.5 rounded-xl">
            <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">Highest Mock Score</span>
            <div className="text-2xl font-bold font-mono-num text-[#4FA382] mt-1">
              {highestP1 > 0 ? highestP1 : '—'}
            </div>
            <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Personal Best / 200
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="neu-inset-sm p-1 rounded-xl inline-flex items-center gap-1.5">
        <button
          onClick={() => setActiveTab('mocks')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'mocks'
              ? 'neu-btn-navy text-white'
              : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#1B2C47] dark:hover:text-[#F1F5F9]'
          }`}
        >
          100 Mock Test Series ({attemptedMocks.length}/100)
        </button>
        <button
          onClick={() => setActiveTab('pyq')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'pyq'
              ? 'neu-btn-navy text-white'
              : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#1B2C47] dark:hover:text-[#F1F5F9]'
          }`}
        >
          PYQ Papers 1996–2026 ({attemptedPYQs.length}/31)
        </button>
      </div>

      {/* Grid of Tests */}
      {activeTab === 'pyq' && !calc.isPyqUnlocked ? (
        <div className="neu-card p-12 text-center">
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            PYQs unlock after completing the first reading of all core subjects.
          </p>
        </div>
      ) : activeTab === 'mocks' && !calc.isMockUnlocked ? (
        <div className="neu-card p-12 text-center">
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            Mocks unlock after completing the first cycle of the full syllabus.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {activeItems.map((item) => {
            const done = isItemDone(item, state);
            const score = state.mockScores?.[item.id];
            const hasScore = score?.p1Score !== undefined;
            const csatQualifies = score?.csatScore !== undefined && score.csatScore >= 66.67;

            return (
              <div
                key={item.id}
                className={`neu-card-sm p-4 transition-all ${
                  done ? 'ring-1 ring-[#4FA382]/35' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      onClick={() => onToggleTopic(item.id)}
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer ${
                        done
                          ? 'bg-[#4FA382] text-white shadow-xs'
                          : 'neu-inset-sm text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </button>
                    <span className="text-sm font-semibold text-[#1B2C47] dark:text-[#F1F5F9] truncate">
                      {item.topic}
                    </span>
                  </div>

                  <button
                    onClick={() => handleOpenEdit(item.id)}
                    className="neu-btn p-1.5 rounded-lg text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white shrink-0 cursor-pointer"
                    title="Record / Edit Score"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="mt-3 pt-2.5 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#64748B] dark:text-[#94A3B8]">GS 1: </span>
                    <strong className="font-mono-num text-[#1B2C47] dark:text-[#F1F5F9]">
                      {hasScore ? `${score!.p1Score} / 200` : 'Not recorded'}
                    </strong>
                  </div>

                  {score?.csatScore !== undefined && (
                    <span
                      className={`font-mono-num font-semibold text-[11px] px-2 py-0.5 rounded-full ${
                        csatQualifies
                          ? 'bg-[#4FA382]/15 text-[#4FA382]'
                          : 'bg-[#C05654]/15 text-[#C05654]'
                      }`}
                    >
                      CSAT: {score.csatScore} ({csatQualifies ? 'Pass' : 'Fail'})
                    </span>
                  )}
                </div>

                {score?.notes && (
                  <div className="mt-2 text-xs italic text-[#64748B] dark:text-[#94A3B8] truncate font-reading">
                    "{score.notes}"
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Score Modal */}
      {editingItemId &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
            <div className="neu-card w-full max-w-md p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
                <h3 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  Record Mock Scorecard
                </h3>
                <button
                  onClick={() => setEditingItemId(null)}
                  className="neu-btn p-1.5 rounded-lg text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                    GS Paper 1 (/200)
                  </label>
                  <input
                    type="number"
                    step="0.33"
                    value={editP1}
                    onChange={(e) => setEditP1(e.target.value)}
                    placeholder="e.g. 102.66"
                    className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono-num"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                    CSAT Paper 2 (/200)
                  </label>
                  <input
                    type="number"
                    step="0.33"
                    value={editCsat}
                    onChange={(e) => setEditCsat(e.target.value)}
                    placeholder="Pass >= 66.67"
                    className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono-num"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                  Attempt Date
                </label>
                <input
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono-num"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                  Analysis & Weak Areas Journal
                </label>
                <textarea
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Note conceptual gaps, accuracy traps, or CSAT time management..."
                  className="neu-input w-full h-24 p-3 text-xs rounded-xl"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setEditingItemId(null)}
                  className="neu-btn px-4 py-2 text-xs font-semibold text-[#64748B] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveScore}
                  className="neu-btn-navy px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Save Scorecard
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
