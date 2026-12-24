import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  Star,
  FileText,
  Check,
  X,
  Plus,
  Edit2,
  Trash2,
  Upload,
  Eye,
  Download
} from 'lucide-react';
import { AppState, CalcResult, SyllabusItem, TopicAttachment } from '../types';
import { SECTION_CONFIGS, SUBJECT_COLORS } from '../data/syllabus';
import { isItemDone, getRevisionOffsets, addDays, getActiveItems } from '../utils/calc';
import { YouTubeButton } from './YouTubeButton';
import { CATrackerButton } from './CATrackerButton';

interface TopicsListProps {
  calc: CalcResult;
  state: AppState;
  onToggleTopic: (id: string, date?: string) => void;
  onToggleStar: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
  onSaveAttachment?: (id: string, attachment: TopicAttachment | null) => void;
  onLogRevision: (id: string, revIndex: number) => void;
  onUpdateCompletionDate: (id: string, newDate: string) => void;
  onAddTopic?: (item: { subj: string; sec: string; topic: string; m: number }) => void;
  onEditTopic?: (id: string, newTitle: string) => void;
  onDeleteTopic?: (id: string) => void;
  onOpenPib?: () => void;
}

export const TopicsList: React.FC<TopicsListProps> = ({
  calc,
  state,
  onToggleTopic,
  onToggleStar,
  onSaveNote,
  onSaveAttachment,
  onLogRevision,
  onUpdateCompletionDate,
  onAddTopic,
  onEditTopic,
  onDeleteTopic,
  onOpenPib
}) => {
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed' | 'starred' | 'due'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [displayLimit, setDisplayLimit] = useState<number>(60);
  const [activeNoteItem, setActiveNoteItem] = useState<SyllabusItem | null>(null);
  const [noteText, setNoteText] = useState<string>('');

  // Add / Edit / Delete topic modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicSec, setNewTopicSec] = useState('History');
  const [newTopicMinutes, setNewTopicMinutes] = useState(60);

  const [editingTopicItem, setEditingTopicItem] = useState<SyllabusItem | null>(null);
  const [editingTopicTitle, setEditingTopicTitle] = useState('');
  const [deletingTopicItem, setDeletingTopicItem] = useState<SyllabusItem | null>(null);

  // Attachment states for the note modal
  const [activeAttachment, setActiveAttachment] = useState<{
    name: string;
    type: string;
    size: number;
    data: string;
  } | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const todayStr = calc.todayStr;
  const offsets = getRevisionOffsets(state.mode);
  const allActiveItems = useMemo(() => getActiveItems(state), [state]);

  const availableChapters = useMemo(() => {
    const chapters = new Set<string>();
    allActiveItems.forEach((it) => {
      if ((sectionFilter === 'all' || it.k === sectionFilter) && it.subSec) {
        chapters.add(it.subSec);
      }
    });
    return Array.from(chapters);
  }, [allActiveItems, sectionFilter]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return allActiveItems.filter((item) => {
      if (sectionFilter !== 'all' && item.k !== sectionFilter) return false;
      if (chapterFilter !== 'all' && item.subSec !== chapterFilter) return false;

      const done = isItemDone(item, state);
      const isStarred = Boolean(state.starred?.[item.id]);

      if (statusFilter === 'pending' && done) return false;
      if (statusFilter === 'completed' && !done) return false;
      if (statusFilter === 'starred' && !isStarred) return false;
      if (statusFilter === 'due') {
        const isDue = calc.revisionsDue.some((r) => r.item.id === item.id);
        if (!isDue) return false;
      }

      if (q) {
        const matchTopic = item.topic.toLowerCase().includes(q);
        const matchSec = item.sec.toLowerCase().includes(q);
        const matchSubSec = item.subSec ? item.subSec.toLowerCase().includes(q) : false;
        const matchSubj = item.subj.toLowerCase().includes(q);
        const matchRow = item.row.toString() === q;
        if (!matchTopic && !matchSec && !matchSubSec && !matchSubj && !matchRow) {
          return false;
        }
      }

      return true;
    });
  }, [sectionFilter, chapterFilter, statusFilter, searchQuery, state, calc.revisionsDue, allActiveItems]);

  const sectionStats = useMemo(() => {
    if (sectionFilter === 'all') {
      return {
        total: allActiveItems.length,
        done: allActiveItems.filter((it) => isItemDone(it, state)).length
      };
    }
    const secItems = allActiveItems.filter((it) => it.k === sectionFilter);
    return {
      total: secItems.length,
      done: secItems.filter((it) => isItemDone(it, state)).length
    };
  }, [sectionFilter, state, allActiveItems]);

  const handleOpenNote = (item: SyllabusItem) => {
    setActiveNoteItem(item);
    setNoteText(state.notes?.[item.id] || '');
    setActiveAttachment(state.attachments?.[item.id] || null);
  };

  const handleSaveNoteAndClose = () => {
    if (activeNoteItem) {
      onSaveNote(activeNoteItem.id, noteText);
      if (onSaveAttachment) {
        onSaveAttachment(activeNoteItem.id, activeAttachment);
      }
      setActiveNoteItem(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result && activeNoteItem) {
        const extension = file.name.split('.').pop();
        const safeTopicName = activeNoteItem.topic.replace(/[^a-z0-9]/gi, '_').substring(0, 50);
        const newName = `${safeTopicName}.${extension}`;

        setActiveAttachment({
          name: newName,
          type: file.type,
          size: file.size,
          data: event.target.result as string
        });
      }
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    if (!activeAttachment) return;
    const link = document.createElement('a');
    link.href = activeAttachment.data;
    link.download = activeAttachment.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleView = () => {
    if (!activeAttachment) return;
    try {
      const parts = activeAttachment.data.split(',');
      const contentType = activeAttachment.type || parts[0].split(':')[1].split(';')[0];
      const byteCharacters = atob(parts[1]);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: contentType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      handleDownload();
    }
  };

  const handleCreateTopic = () => {
    if (!newTopicTitle.trim()) return;
    const secCfg = SECTION_CONFIGS.find(([_, label]) => label === newTopicSec) || SECTION_CONFIGS[0];
    if (onAddTopic) {
      onAddTopic({
        subj: secCfg[2],
        sec: secCfg[1],
        topic: newTopicTitle.trim(),
        m: newTopicMinutes || 60
      });
    }
    setNewTopicTitle('');
    setIsAddModalOpen(false);
  };

  const handleSaveEditedTitle = () => {
    if (editingTopicItem && editingTopicTitle.trim() && onEditTopic) {
      onEditTopic(editingTopicItem.id, editingTopicTitle.trim());
      setEditingTopicItem(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Filter and Search Controls Bar */}
      <div className="neu-card p-5">
        <div className="flex flex-col md:flex-row gap-3.5">
          {/* Section dropdown */}
          <div className="w-full md:w-56">
            <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1.5">
              Curriculum Section
            </label>
            <select
              value={sectionFilter}
              onChange={(e) => {
                setSectionFilter(e.target.value);
                setChapterFilter('all');
                setDisplayLimit(60);
              }}
              className="neu-input w-full px-3 py-2 rounded-xl text-xs font-medium"
            >
              <option value="all">All Sections ({allActiveItems.length} items)</option>
              {SECTION_CONFIGS.map(([key, label]) => {
                const count = allActiveItems.filter((it) => it.k === key).length;
                return (
                  <option key={key} value={key}>
                    {label} ({count} items)
                  </option>
                );
              })}
            </select>
          </div>

          {/* Chapter / Sub-section filter */}
          {availableChapters.length > 0 && (
            <div className="w-full md:w-64">
              <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1.5">
                Chapter / Paper Sub-topic
              </label>
              <select
                value={chapterFilter}
                onChange={(e) => {
                  setChapterFilter(e.target.value);
                  setDisplayLimit(60);
                }}
                className="neu-input w-full px-3 py-2 rounded-xl text-xs font-medium"
              >
                <option value="all">All Chapters ({availableChapters.length})</option>
                {availableChapters.map((ch) => {
                  const count = allActiveItems.filter((it) => it.subSec === ch).length;
                  return (
                    <option key={ch} value={ch}>
                      {ch} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          {/* Search box */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                Search Topics & Articles
              </label>
              <div className="flex items-center gap-3">
                {onOpenPib && (
                  <button
                    type="button"
                    onClick={onOpenPib}
                    className="text-xs font-semibold text-[var(--accent)] hover:underline flex items-center gap-1 cursor-pointer"
                    title="Open PIB Nexus Current Affairs"
                  >
                    <span>🏛️</span>
                    <span>PIB Nexus</span>
                  </button>
                )}
                {onAddTopic && (
                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="text-xs font-semibold text-[#4FA382] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add New Topic
                  </button>
                )}
              </div>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setDisplayLimit(60);
                }}
                placeholder="Search topics (e.g. Harappa, FRs, Public Admin, Biodiversity)..."
                className="neu-input w-full pl-9 pr-8 py-2 rounded-xl text-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2.5 text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Segmented Status Filters & Metrics */}
        <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="neu-inset-sm p-1 rounded-xl flex items-center gap-1 overflow-x-auto">
            {[
              { id: 'all', label: 'All Topics' },
              { id: 'pending', label: 'Pending' },
              { id: 'completed', label: 'Completed' },
              { id: 'starred', label: 'High Yield' },
              { id: 'due', label: 'Revision Due' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setStatusFilter(tab.id as any);
                  setDisplayLimit(60);
                }}
                className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap font-semibold cursor-pointer ${
                  statusFilter === tab.id
                    ? 'neu-btn-navy text-white'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#1B2C47] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-[#64748B] dark:text-[#94A3B8] font-mono-num">
            <span>
              Showing {Math.min(displayLimit, filteredItems.length)} / {filteredItems.length}
            </span>
            <span>·</span>
            <span>
              {sectionStats.done}/{sectionStats.total} done (
              {Math.round((sectionStats.done / (sectionStats.total || 1)) * 100)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Topics List Card */}
      <div className="neu-card overflow-hidden">
        <div className="divide-y divide-black/5 dark:divide-white/5">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-[#64748B] dark:text-[#94A3B8] text-sm">
              No syllabus topics match the selected filters.
            </div>
          ) : (
            filteredItems.slice(0, displayLimit).map((item) => {
              const done = isItemDone(item, state);
              const isStarred = Boolean(state.starred?.[item.id]);
              const readingDate = state.d?.[item.id] || '';
              const revLogs = state.r?.[item.id] || [0, 0, 0, 0, 0, 0, 0, 0];
              const note = state.notes?.[item.id];
              const subjectColor = SUBJECT_COLORS[item.subj] || '#1E3554';

              return (
                <div
                  key={item.id}
                  className={`p-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                    done ? 'bg-black/[0.015] dark:bg-white/[0.015]' : 'hover:bg-white/40 dark:hover:bg-white/[0.02]'
                  }`}
                >
                  {/* Left: Checkbox & Topic Info */}
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <button
                      onClick={() => onToggleTopic(item.id)}
                      className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer ${
                        done
                          ? 'bg-[#4FA382] text-white shadow-xs'
                          : 'neu-inset-sm text-transparent hover:text-[#1E3554]/50'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </button>

                    <div className="flex-1 min-w-0">
                      {item.subSec && (
                        <div className="mb-1">
                          <span className="neu-inset-sm inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold text-[#1E3554] dark:text-[#8FB0F0] tracking-wide">
                            {item.subSec}
                          </span>
                        </div>
                      )}
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm font-medium leading-snug break-words ${
                            done
                              ? 'text-[#64748B] dark:text-[#94A3B8] line-through'
                              : 'text-[#1B2C47] dark:text-[#F1F5F9]'
                          }`}
                        >
                          {item.topic}
                        </span>

                        <button
                          onClick={() => onToggleStar(item.id)}
                          className={`shrink-0 p-0.5 hover:scale-110 transition-transform cursor-pointer ${
                            isStarred ? 'text-[#C8873D]' : 'text-[#94A3B8] hover:text-[#C8873D]'
                          }`}
                          title={isStarred ? 'Starred High Yield' : 'Mark High Yield'}
                        >
                          <Star className={`w-3.5 h-3.5 ${isStarred ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                        <span className="font-semibold" style={{ color: subjectColor }}>
                          {item.sec && item.sec !== item.subj ? `${item.subj} (${item.sec})` : item.subj}
                        </span>
                        <span>·</span>
                        <span className="font-mono-num">{item.m} mins</span>

                        {readingDate && (
                          <>
                            <span>·</span>
                            <span className="text-[#4FA382] font-medium font-mono-num">
                              Done: {readingDate}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Revision Pips, Date Picker, Edit/Delete & Notes */}
                  <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 self-end sm:self-center pl-8 sm:pl-0">
                    {done && state.mode !== 'legacy' && (
                      <div className="flex items-center gap-1" title="8-Stage Spaced Repetition Pips">
                        {offsets.map((offset, revIdx) => {
                          const isRevDone = Boolean(revLogs[revIdx]);
                          const revDueDate = addDays(readingDate, offset);
                          const isDue = !isRevDone && revDueDate <= todayStr;
                          const isOverdue = !isRevDone && revDueDate < todayStr;

                          let pipClass = 'neu-inset-sm text-[#64748B] dark:text-[#94A3B8]';
                          if (isRevDone) {
                            pipClass = 'bg-[#4FA382] text-white shadow-2xs';
                          } else if (isOverdue) {
                            pipClass = 'bg-[#C05654] text-white animate-pulse';
                          } else if (isDue) {
                            pipClass = 'bg-[#C8873D] text-white';
                          }

                          return (
                            <button
                              key={revIdx}
                              onClick={() => onLogRevision(item.id, revIdx)}
                              className={`w-5 h-5 rounded-md text-[10px] font-mono-num font-semibold flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${pipClass}`}
                              title={`R${revIdx + 1} (+${offset}d): ${
                                isRevDone ? 'Completed' : `Due ${revDueDate}`
                              }`}
                            >
                              {revIdx + 1}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {done && (
                      <input
                        type="date"
                        value={readingDate || todayStr}
                        onChange={(e) => onUpdateCompletionDate(item.id, e.target.value)}
                        className="neu-input text-[11px] font-mono-num px-2 py-1 rounded-lg"
                        title="Change reading completion date"
                      />
                    )}

                    <div className="flex items-center gap-1 ml-auto">
                      {(item.k === 'hindu' || item.k === 'tie') && <CATrackerButton />}
                      <YouTubeButton topic={item.topic} subject={item.subj} />
                    </div>

                    {onEditTopic && (
                      <button
                        onClick={() => {
                          setEditingTopicItem(item);
                          setEditingTopicTitle(item.topic);
                        }}
                        className="p-1.5 rounded-lg text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                        title="Edit topic name"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {onDeleteTopic && (
                      <button
                        onClick={() => setDeletingTopicItem(item)}
                        className="p-1.5 rounded-lg text-[#64748B] hover:text-[#C05654] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                        title="Delete topic from syllabus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      onClick={() => handleOpenNote(item)}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                        state.attachments?.[item.id]
                          ? 'neu-btn-navy text-white'
                          : note
                          ? 'neu-card-warm text-[#C8873D]'
                          : 'text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                      title={
                        state.attachments?.[item.id]
                          ? 'View Attachment & Note'
                          : note
                          ? 'View / Edit Note'
                          : 'Add Note'
                      }
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Load More Button */}
        {filteredItems.length > displayLimit && (
          <div className="p-4 text-center border-t border-black/5 dark:border-white/5">
            <button
              onClick={() => setDisplayLimit((prev) => prev + 60)}
              className="neu-btn-navy px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Show Next 60 Topics ({filteredItems.length - displayLimit} remaining)
            </button>
          </div>
        )}
      </div>

      {/* Confirm Delete Topic Modal */}
      {deletingTopicItem &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="neu-card w-full max-w-md p-6 space-y-4">
              <div className="w-12 h-12 rounded-full neu-inset text-[#C05654] flex items-center justify-center mx-auto">
                <Trash2 className="w-6 h-6" />
              </div>
              <div className="text-center">
                <h3 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  Delete Syllabus Topic?
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1.5 leading-relaxed">
                  "<span className="font-semibold text-[#1B2C47] dark:text-white">{deletingTopicItem.topic}</span>" ({deletingTopicItem.sec}) will be removed from your tracker.
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setDeletingTopicItem(null)}
                  className="neu-btn px-4 py-2 text-xs font-semibold text-[#64748B] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (onDeleteTopic && deletingTopicItem) {
                      onDeleteTopic(deletingTopicItem.id);
                      setDeletingTopicItem(null);
                    }
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-[#C05654] hover:bg-[#A94442] text-white rounded-xl shadow-sm cursor-pointer"
                >
                  Yes, Delete Topic
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Add Custom Topic Modal */}
      {isAddModalOpen &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
            <div className="neu-card w-full max-w-md p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
                <h3 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  Add Custom Topic
                </h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="neu-btn p-1.5 rounded-lg text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                    Section / Subject
                  </label>
                  <select
                    value={newTopicSec}
                    onChange={(e) => setNewTopicSec(e.target.value)}
                    className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                  >
                    {SECTION_CONFIGS.map(([_, label]) => (
                      <option key={label} value={label}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                    Topic Title
                  </label>
                  <input
                    type="text"
                    value={newTopicTitle}
                    onChange={(e) => setNewTopicTitle(e.target.value)}
                    placeholder="e.g. Constitutional Morality & Judicial Doctrines..."
                    className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                    Estimated Minutes
                  </label>
                  <input
                    type="number"
                    value={newTopicMinutes}
                    onChange={(e) => setNewTopicMinutes(parseInt(e.target.value, 10) || 60)}
                    className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono-num"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="neu-btn px-4 py-2 text-xs font-semibold text-[#64748B] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateTopic}
                  className="neu-btn-navy px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Add Topic
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Edit Topic Title Modal */}
      {editingTopicItem &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
            <div className="neu-card w-full max-w-md p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
                <h3 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  Edit Topic Name
                </h3>
                <button
                  onClick={() => setEditingTopicItem(null)}
                  className="neu-btn p-1.5 rounded-lg text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                  Topic Name ({editingTopicItem.sec})
                </label>
                <input
                  type="text"
                  value={editingTopicTitle}
                  onChange={(e) => setEditingTopicTitle(e.target.value)}
                  className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setEditingTopicItem(null)}
                  className="neu-btn px-4 py-2 text-xs font-semibold text-[#64748B] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEditedTitle}
                  className="neu-btn-navy px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Note & Attachment Modal */}
      {activeNoteItem &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
            <div className="neu-card w-full max-w-lg p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
                <div className="min-w-0 pr-2">
                  <h3 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                    Study Notes & Mnemonics
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5 truncate">
                    {activeNoteItem.topic} ({activeNoteItem.sec})
                  </p>
                </div>
                <button
                  onClick={() => setActiveNoteItem(null)}
                  className="neu-btn p-1.5 rounded-lg text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Jot down key articles, case laws, mnemonics, page references..."
                className="neu-input w-full h-40 p-3 rounded-xl text-xs leading-relaxed"
              />

              <div className="pt-2 border-t border-black/5 dark:border-white/5">
                <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-2">
                  Attachment
                </label>

                {!activeAttachment ? (
                  <label className="neu-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isUploading ? 'Uploading...' : 'Upload Study Material (PDF, Image)'}</span>
                    <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                  </label>
                ) : (
                  <div className="neu-inset-sm flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl gap-3">
                    <div className="flex items-center gap-3 truncate">
                      <div className="p-2 rounded-lg neu-card-sm">
                        <FileText className="w-4 h-4 text-[#1E3554] dark:text-[#8FB0F0]" />
                      </div>
                      <div className="truncate">
                        <div className="text-xs font-bold text-[#1B2C47] dark:text-[#F1F5F9] truncate">
                          {activeAttachment.name}
                        </div>
                        <div className="text-[10px] font-mono-num text-[#64748B] dark:text-[#94A3B8]">
                          {(activeAttachment.size / 1024).toFixed(1)} KB
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={handleDownload}
                        className="neu-btn p-2 rounded-lg text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white cursor-pointer"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleView}
                        className="neu-btn p-2 rounded-lg text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white cursor-pointer"
                        title="Open Attachment"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setActiveAttachment(null)}
                        className="neu-btn p-2 rounded-lg text-[#64748B] hover:text-[#C05654] cursor-pointer"
                        title="Remove Attachment"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => setActiveNoteItem(null)}
                  className="neu-btn px-4 py-2 text-xs font-semibold text-[#64748B] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveNoteAndClose}
                  className="neu-btn-navy px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Save Notes
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
