import React, { useState } from 'react';
import {
  User,
  Lock,
  Globe,
  Smartphone,
  ShieldCheck,
  Download,
  Upload,
  Copy,
  Check,
  Sparkles,
  Send
} from 'lucide-react';
import { AppState, CalcResult, UserProfile } from '../types';
import { exportToCsv } from '../utils/calc';
import { PWAInstallModal } from './PWAInstallModal';
import { UserAccountButton } from './UserAccountButton';
import { FirebaseUser } from '../utils/firebase';
import { type ActiveTheme, THEME_OPTIONS } from '../../theme';
import { LanguageToggle } from '../../components/LanguageToggle';
import { useTranslation } from '../../contexts/TranslationContext';

interface DataSettingsProps {
  calc: CalcResult;
  state: AppState;
  activeTheme: ActiveTheme;
  onSelectTheme: (theme: ActiveTheme) => void;
  onUpdateState: (newState: Partial<AppState>) => void;
  onLoadSampleData: () => void;
  onResetAllData: () => void;
  onOpenWhatsAppModal: () => void;
  currentUser?: FirebaseUser | null;
  isSyncing?: boolean;
  lastSyncTime?: string | null;
}

export const DataSettings: React.FC<DataSettingsProps> = ({
  calc,
  state,
  activeTheme,
  onSelectTheme,
  onUpdateState,
  onLoadSampleData,
  onResetAllData,
  onOpenWhatsAppModal,
  currentUser = null,
  isSyncing = false,
  lastSyncTime = null
}) => {
  const { t } = useTranslation();
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [importText, setImportText] = useState<string>('');
  const [importMessage, setImportMessage] = useState<{ text: string; isError?: boolean } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isPwaModalOpen, setIsPwaModalOpen] = useState(false);
  const [syncUrlCopied, setSyncUrlCopied] = useState(false);

  const profile: UserProfile = state.userProfile || {
    fullName: 'IAS Aspirant',
    username: 'mussoorie_2027',
    aspirantId: 'MM-2027-IAS',
    optionalSubject: 'Public Administration',
    targetCadre: 'Home Cadre',
    motto: 'LBSNAA Mussoorie 2027 • Rank 1 Mission',
    isPinEnabled: false,
    passcodePin: ''
  };

  const [fullName, setFullName] = useState(profile.fullName || '');
  const [username, setUsername] = useState(profile.username || '');
  const [aspirantId, setAspirantId] = useState(profile.aspirantId || '');
  const [optionalSubject, setOptionalSubject] = useState(profile.optionalSubject || '');
  const [targetCadre, setTargetCadre] = useState(profile.targetCadre || '');
  const [motto, setMotto] = useState(profile.motto || '');
  const [isPinEnabled, setIsPinEnabled] = useState(Boolean(profile.isPinEnabled));
  const [passcodePin, setPasscodePin] = useState(profile.passcodePin || '');
  const [profileSaved, setProfileSaved] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile: UserProfile = {
      fullName,
      username,
      aspirantId,
      optionalSubject,
      targetCadre,
      motto,
      isPinEnabled,
      passcodePin
    };
    onUpdateState({ userProfile: updatedProfile });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const getSyncUrl = () => {
    try {
      const compactState = {
        x: state.x,
        d: state.d,
        r: state.r,
        u: state.userProfile
      };
      const encoded = btoa(encodeURIComponent(JSON.stringify(compactState)));
      const baseUrl = window.location.href.split('?')[0];
      return `${baseUrl}?sync=${encoded}`;
    } catch {
      return window.location.href;
    }
  };

  const handleCopySyncUrl = () => {
    const url = getSyncUrl();
    navigator.clipboard.writeText(url).then(() => {
      setSyncUrlCopied(true);
      setTimeout(() => setSyncUrlCopied(false), 2500);
    });
  };

  const handleCopy = (type: 'json' | 'csv') => {
    const text = type === 'json' ? JSON.stringify(state, null, 2) : exportToCsv(state);
    navigator.clipboard.writeText(text).then(() => {
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2500);
    });
  };

  const handleDownload = (type: 'json' | 'csv') => {
    const text = type === 'json' ? JSON.stringify(state, null, 2) : exportToCsv(state);
    const mimeType = type === 'json' ? 'application/json' : 'text/csv';
    const filename = `mission_mussoorie_backup_${calc.todayStr}.${type}`;
    const blob = new Blob([text], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = () => {
    try {
      let textToParse = importText.trim();
      if (!textToParse) {
        setImportMessage({
          text: 'Please paste valid backup JSON text or a Sync Link into the box.',
          isError: true
        });
        return;
      }

      if (textToParse.includes('?sync=')) {
        const syncParam = new URLSearchParams(textToParse.split('?')[1]).get('sync');
        if (syncParam) {
          textToParse = decodeURIComponent(atob(syncParam));
        }
      }

      const parsed = JSON.parse(textToParse);
      if (!parsed || typeof parsed.x !== 'object') {
        throw new Error('Missing completion data object');
      }
      onUpdateState({
        theme: parsed.theme || state.theme,
        mode: parsed.mode || state.mode,
        exam: parsed.exam || state.exam,
        x: parsed.x || {},
        d: parsed.d || {},
        r: parsed.r || {},
        starred: parsed.starred || {},
        notes: parsed.notes || {},
        attachments: parsed.attachments || {},
        topicMinutes: parsed.topicMinutes || {},
        mockScores: parsed.mockScores || {},
        studySessions: parsed.studySessions || [],
        userProfile: parsed.u || parsed.userProfile || state.userProfile
      });
      setImportMessage({ text: 'Progress & profile data restored successfully!' });
      setImportText('');
    } catch {
      setImportMessage({
        text: 'Invalid JSON format or Sync Key. Please verify the structure.',
        isError: true
      });
    }
  };

  return (
    <div className="space-y-5">
      {/* 1. Personal Account & Aspirant Profile */}
      <div className="neu-card p-5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0] shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                Aspirant Personalization & Profile
              </h2>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Customize your name, aspirant roll ID, optional subject, and passcode PIN.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            {profileSaved && (
              <span className="neu-inset-sm text-xs font-bold text-[#4FA382] px-3 py-1 rounded-full flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Saved
              </span>
            )}
            <UserAccountButton
              currentUser={currentUser}
              isSyncing={isSyncing}
              lastSyncTime={lastSyncTime}
            />
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                Full Name / Title
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. IAS Raj Sharma"
                className="neu-input w-full px-3 py-2 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                Username / Call Sign
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. mussoorie_2027"
                className="neu-input w-full px-3 py-2 rounded-xl text-xs font-mono-num font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                Aspirant Roll / Cadre ID
              </label>
              <input
                type="text"
                value={aspirantId}
                onChange={(e) => setAspirantId(e.target.value)}
                placeholder="e.g. MM-2027-IAS"
                className="neu-input w-full px-3 py-2 rounded-xl text-xs font-mono-num font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                Optional Subject Choice
              </label>
              <input
                type="text"
                value={optionalSubject}
                onChange={(e) => setOptionalSubject(e.target.value)}
                placeholder="e.g. Public Administration"
                className="neu-input w-full px-3 py-2 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                Preferred State / Home Cadre
              </label>
              <input
                type="text"
                value={targetCadre}
                onChange={(e) => setTargetCadre(e.target.value)}
                placeholder="e.g. Gujarat / AGMUT"
                className="neu-input w-full px-3 py-2 rounded-xl text-xs font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
              Personal Goal Motto
            </label>
            <input
              type="text"
              value={motto}
              onChange={(e) => setMotto(e.target.value)}
              placeholder="e.g. LBSNAA Mussoorie 2027 • Rank 1 Mission"
              className="neu-input w-full px-3 py-2 rounded-xl text-xs font-medium"
            />
          </div>

          <div className="pt-3 border-t border-black/5 dark:border-white/5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <input
                type="checkbox"
                id="pinEnabledToggle"
                checked={isPinEnabled}
                onChange={(e) => setIsPinEnabled(e.target.checked)}
                className="w-4 h-4 rounded accent-[#1E3554]"
              />
              <label
                htmlFor="pinEnabledToggle"
                className="text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] cursor-pointer flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5 text-[#C8873D]" /> Enable Passcode PIN Protection
              </label>
            </div>

            {isPinEnabled && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">4-Digit PIN:</span>
                <input
                  type="password"
                  maxLength={4}
                  value={passcodePin}
                  onChange={(e) => setPasscodePin(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="1234"
                  className="neu-input w-20 px-2.5 py-1 text-center font-mono-num font-bold rounded-xl text-xs"
                />
              </div>
            )}

            <button
              type="submit"
              className="neu-btn-navy px-4 py-2 text-xs font-semibold rounded-xl ml-auto cursor-pointer"
            >
              Save Profile Preferences
            </button>
          </div>
        </form>
      </div>

      {/* 2. Real-Time Cross-Device Data Sync */}
      <div className="neu-card p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#1E3554] dark:text-[#8FB0F0] shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  Cross-Device Sync Link
                </h2>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full neu-inset-sm text-[#1E3554] dark:text-[#8FB0F0]">
                  Instant Sync
                </span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                Bookmark or open this Sync URL on another browser to carry your topics and revisions over immediately.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="neu-inset-sm flex items-center gap-2 rounded-xl p-2">
            <input
              type="text"
              readOnly
              value={getSyncUrl()}
              className="bg-transparent text-xs font-mono-num text-[#1B2C47] dark:text-[#F1F5F9] flex-1 outline-hidden truncate px-1 select-all"
            />
            <button
              type="button"
              onClick={handleCopySyncUrl}
              className="neu-btn-navy px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              {syncUrlCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {syncUrlCopied ? 'Copied!' : 'Copy Sync URL'}
            </button>
          </div>

          <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#4FA382] shrink-0" />
            Merges topics, revisions, and profile seamlessly on open.
          </p>
        </div>
      </div>

      {/* 3. Lighthouse Default Appearance & Language */}
      <div className="neu-card p-5 space-y-5">
        <div>
          <h2 className="text-base font-bold text-[var(--fg)] mb-1">
            {t('Color Theme')}
          </h2>
          <p className="text-xs text-[var(--muted)] mb-4">
            {t('Customize theme appearance and display language.')}
          </p>

          <div className="theme-grid">
            {THEME_OPTIONS.map((opt) => {
              const selected = activeTheme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`theme-card${selected ? ' is-active' : ''}`}
                  aria-pressed={selected}
                  onClick={() => onSelectTheme(opt.id)}
                >
                  <span
                    className={`theme-swatch theme-swatch--${opt.id}`}
                    aria-hidden="true"
                  >
                    <span className="theme-swatch-card">
                      <span className="theme-swatch-accent" />
                      <span className="theme-swatch-lines">
                        <span />
                        <span />
                      </span>
                    </span>
                  </span>
                  <span className="theme-card-meta">
                    <span className="theme-card-name">
                      {t(opt.label)}
                      {selected && <Check size={15} className="theme-card-check" aria-hidden="true" />}
                    </span>
                    <span className="theme-card-desc">{t(opt.description)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--line)]">
          <h3 className="text-sm font-bold text-[var(--fg)] mb-1">
            {t('Language')}
          </h3>
          <p className="text-xs text-[var(--muted)] mb-3">
            {t('Choose display language for interface and headings.')}
          </p>
          <div className="settings-lang-slot">
            <LanguageToggle />
          </div>
        </div>
      </div>

      {/* 4. Immediate Target Section */}
      <div className="neu-card p-5">
        <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9] mb-1">
          Today's Plan Priority Settings
        </h2>
        <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-4">
          Configure priority subjects and weekly schedules for your daily targets.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-2">
              Priority Subjects
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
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
              ].map((subj) => {
                const selected = state.targetsConfig?.subjectOrder?.includes(subj);
                return (
                  <button
                    key={subj}
                    onClick={() => {
                      const currentOrder = state.targetsConfig?.subjectOrder || [];
                      const newOrder = currentOrder.includes(subj)
                        ? currentOrder.filter((s) => s !== subj)
                        : [...currentOrder, subj];
                      onUpdateState({
                        targetsConfig: { ...state.targetsConfig, subjectOrder: newOrder }
                      });
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left truncate ${
                      selected
                        ? 'neu-card-warm text-[#C8873D] dark:text-[#E0A458] ring-1 ring-[#C8873D]/40'
                        : 'neu-btn text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {subj}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { id: 'english', label: 'English', key: 'englishDays' as const },
              { id: 'csat', label: 'CSAT', key: 'aptitudeDays' as const }
            ].map(({ id, label, key }) => {
              const currentDays: number[] = Array.isArray(state.targetsConfig?.[key])
                ? (state.targetsConfig[key] as any[])
                    .map((d) => (typeof d === 'number' ? d : Number(d)))
                    .filter((d) => !isNaN(d))
                : [];

              return (
                <div key={id}>
                  <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                    {label} Allotted Days
                  </label>
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => {
                      const active = currentDays.includes(i);
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => {
                            const newDays = active
                              ? currentDays.filter((day) => day !== i)
                              : [...currentDays, i];
                            onUpdateState({
                              targetsConfig: { ...state.targetsConfig, [key]: newDays }
                            });
                          }}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            active
                              ? 'neu-btn-navy text-white'
                              : 'neu-btn text-[#64748B] dark:text-[#94A3B8]'
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {['VisionIAS', 'PIB'].map((item) => (
              <div key={item}>
                <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1.5">
                  {item} Day of Month
                </label>
                <select
                  value={state.targetsConfig[item === 'VisionIAS' ? 'visionDay' : 'pibDay']}
                  onChange={(e) =>
                    onUpdateState({
                      targetsConfig: {
                        ...state.targetsConfig,
                        [item === 'VisionIAS' ? 'visionDay' : 'pibDay']: parseInt(e.target.value, 10)
                      }
                    })
                  }
                  className="neu-input w-full px-3 py-2 rounded-xl text-xs font-mono-num font-semibold"
                >
                  {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="neu-inset-sm p-3.5 rounded-xl text-xs text-[#64748B] dark:text-[#94A3B8] space-y-1">
            <p>
              <span className="font-semibold text-[#C8873D]">PYQs Rule:</span> Unlocked after first reading of every subject is 100% complete.
            </p>
            <p>
              <span className="font-semibold text-[#C8873D]">Mock Test Rule:</span> Unlocked after the first cycle of the full syllabus is done.
            </p>
          </div>
        </div>
      </div>

      {/* 5. WhatsApp Daily Reminder Integration */}
      <div className="neu-card p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#25D366] shrink-0">
              <Send className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  WhatsApp Daily Study Reminders
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full neu-inset-sm text-[#4FA382]">
                  Active
                </span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                Formats today's topic list, revision queue ({calc.revisionsDue.length} due), and mock targets into an instant briefing.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenWhatsAppModal}
            className="px-4 py-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-sm shrink-0 transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 fill-current" />
            <span>Open WhatsApp Dispatcher</span>
          </button>
        </div>

        <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="neu-inset-sm p-3 rounded-xl">
            <span className="text-[#64748B] dark:text-[#94A3B8] block">Saved Target Phone:</span>
            <span className="font-mono-num font-semibold text-[#1B2C47] dark:text-[#F1F5F9]">
              {state.whatsAppConfig?.phone || 'Not set'}
            </span>
          </div>

          <div className="neu-inset-sm p-3 rounded-xl">
            <span className="text-[#64748B] dark:text-[#94A3B8] block">WATI API Endpoint:</span>
            <span
              className="font-mono-num font-semibold text-[#4FA382] truncate block"
              title={state.whatsAppConfig?.watiEndpoint || 'https://live-mt-server.wati.io/10265277'}
            >
              {state.whatsAppConfig?.watiEndpoint || 'https://live-mt-server.wati.io/10265277'}
            </span>
          </div>

          <div className="neu-inset-sm p-3 rounded-xl">
            <span className="text-[#64748B] dark:text-[#94A3B8] block">WATI Method:</span>
            <span className="font-mono-num font-semibold text-[#1B2C47] dark:text-[#F1F5F9] truncate block">
              sendTemplateMessage ({state.whatsAppConfig?.watiTemplateName || 'mission_mussoorie_reminder'})
            </span>
          </div>
        </div>
      </div>

      {/* 6. Export & Backup Section */}
      <div className="neu-card p-5">
        <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9] mb-1">
          Data Export & Backup
        </h2>
        <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-4">
          Export preparation progress as JSON or CSV for Excel and Google Sheets.
        </p>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => handleCopy('json')}
            className="neu-btn-navy px-3.5 py-2 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            {copiedType === 'json' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedType === 'json' ? 'JSON Copied!' : 'Copy JSON'}
          </button>

          <button
            onClick={() => handleDownload('json')}
            className="neu-btn px-3.5 py-2 text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Download .json
          </button>

          <button
            onClick={() => handleCopy('csv')}
            className="neu-btn px-3.5 py-2 text-xs font-semibold text-[#4FA382] rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            {copiedType === 'csv' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedType === 'csv' ? 'CSV Copied!' : 'Copy CSV'}
          </button>

          <button
            onClick={() => handleDownload('csv')}
            className="neu-btn px-3.5 py-2 text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Download .csv
          </button>
        </div>

        <div className="mt-5 pt-5 border-t border-black/5 dark:border-white/5">
          <h3 className="text-sm font-bold text-[#1B2C47] dark:text-[#F1F5F9] mb-1">
            Restore Backup or Sync Code
          </h3>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-2">
            Paste JSON content or a Sync Link exported from another device:
          </p>

          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='Paste Sync Link or {"x": {...}, "d": {...}} here...'
            className="neu-input w-full h-24 p-3 rounded-xl text-xs font-mono-num leading-relaxed"
          />

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={handleImportJson}
              className="neu-btn-navy px-4 py-2 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" /> Restore Progress
            </button>

            {importMessage && (
              <span
                className={`text-xs font-medium ${
                  importMessage.isError ? 'text-[#C05654]' : 'text-[#4FA382]'
                }`}
              >
                {importMessage.text}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 7. Mobile App & APK Installation */}
      <div className="neu-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
              Mobile App & Standalone APK
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Install directly onto your Android/iOS phone or build a standalone <code>.apk</code> package.
            </p>
          </div>
          <button
            onClick={() => setIsPwaModalOpen(true)}
            className="neu-btn-navy px-4 py-2.5 text-xs font-semibold rounded-xl flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-[#E0A458]" /> Install / Get APK
          </button>
        </div>
      </div>

      {/* 8. Demo Data & Reset Safety */}
      <div className="neu-card p-5">
        <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9] mb-1">
          Demo Preset & Reset
        </h2>
        <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mb-4">
          Populate sample study records to explore features, or clear local progress.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onLoadSampleData}
            className="neu-card-warm px-4 py-2.5 text-xs font-semibold text-[#C8873D] dark:text-[#E0A458] rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> Load Sample Progress (~35% Complete)
          </button>

          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="neu-btn px-4 py-2 text-xs font-semibold text-[#C05654] rounded-xl cursor-pointer"
            >
              Reset All Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#C05654] font-semibold">Are you sure?</span>
              <button
                onClick={() => {
                  onResetAllData();
                  setShowResetConfirm(false);
                }}
                className="px-3 py-1.5 text-xs font-semibold bg-[#C05654] text-white hover:bg-[#A33937] rounded-xl cursor-pointer"
              >
                Yes, Clear All
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="neu-btn px-3 py-1.5 text-xs font-semibold text-[#64748B] rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <PWAInstallModal isOpen={isPwaModalOpen} onClose={() => setIsPwaModalOpen(false)} />
    </div>
  );
};
