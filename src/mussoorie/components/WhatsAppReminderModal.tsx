import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Send,
  Copy,
  Check,
  X,
  Phone,
  Settings2,
  Sparkles,
  ExternalLink,
  Globe,
  Eye,
  EyeOff
} from 'lucide-react';
import { AppState, CalcResult, WhatsAppConfig } from '../types';
import {
  formatWhatsAppMessage,
  getWhatsAppUrl,
  sendWatiTemplateMessage,
  DEFAULT_WATI_ENDPOINT,
  DEFAULT_WATI_TOKEN,
  DEFAULT_WATI_TEMPLATE
} from '../utils/whatsapp';

interface WhatsAppReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  calc: CalcResult;
  state: AppState;
  onUpdateWhatsAppConfig: (config: WhatsAppConfig) => void;
}

export const WhatsAppReminderModal: React.FC<WhatsAppReminderModalProps> = ({
  isOpen,
  onClose,
  calc,
  state,
  onUpdateWhatsAppConfig
}) => {
  const [copied, setCopied] = useState(false);
  const [customNote, setCustomNote] = useState('');
  const [activeTab, setActiveTab] = useState<'preview' | 'watiSettings'>('preview');
  const [isSendingWati, setIsSendingWati] = useState(false);
  const [watiResult, setWatiResult] = useState<{ text: string; isError?: boolean } | null>(null);
  const [showToken, setShowToken] = useState(false);

  const config = state.whatsAppConfig || {
    phone: '',
    watiEndpoint: DEFAULT_WATI_ENDPOINT,
    watiToken: DEFAULT_WATI_TOKEN,
    watiTemplateName: DEFAULT_WATI_TEMPLATE,
    watiBroadcastName: 'Mission_Mussoorie_Daily_Brief',
    sendTime: '07:00',
    includeMocks: true,
    includeCsat: true,
    includeEnglish: true,
    maxTopicsCount: 5
  };

  const [phone, setPhone] = useState(config.phone || '');
  const [watiEndpoint, setWatiEndpoint] = useState(config.watiEndpoint || DEFAULT_WATI_ENDPOINT);
  const [watiToken, setWatiToken] = useState(config.watiToken || DEFAULT_WATI_TOKEN);
  const [watiTemplateName, setWatiTemplateName] = useState(config.watiTemplateName || DEFAULT_WATI_TEMPLATE);
  const [watiBroadcastName, setWatiBroadcastName] = useState(
    config.watiBroadcastName || 'Mission_Mussoorie_Daily_Brief'
  );
  const [sendTime, setSendTime] = useState(config.sendTime || '07:00');
  const [includeMocks, setIncludeMocks] = useState(config.includeMocks);
  const [includeCsat, setIncludeCsat] = useState(config.includeCsat);
  const [includeEnglish, setIncludeEnglish] = useState(config.includeEnglish);
  const [maxTopicsCount, setMaxTopicsCount] = useState(config.maxTopicsCount || 5);

  if (!isOpen) return null;

  const formattedMessage = formatWhatsAppMessage(
    {
      ...state,
      whatsAppConfig: {
        phone,
        watiEndpoint,
        watiToken,
        watiTemplateName,
        watiBroadcastName,
        sendTime,
        includeMocks,
        includeCsat,
        includeEnglish,
        maxTopicsCount
      }
    },
    calc,
    customNote
  );

  const whatsAppUrl = getWhatsAppUrl(phone, formattedMessage);

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedMessage).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleSaveConfig = () => {
    const updatedCfg: WhatsAppConfig = {
      phone,
      watiEndpoint,
      watiToken,
      watiTemplateName,
      watiBroadcastName,
      sendTime,
      includeMocks,
      includeCsat,
      includeEnglish,
      maxTopicsCount
    };
    onUpdateWhatsAppConfig(updatedCfg);
    setWatiResult({ text: 'WATI dispatch settings saved to your profile!' });
  };

  const handleSendViaWati = async () => {
    if (!phone.replace(/[^0-9]/g, '')) {
      setWatiResult({
        text: 'Please enter a target WhatsApp phone number with country code (e.g. 919876543210).',
        isError: true
      });
      return;
    }
    if (!watiEndpoint || !watiToken) {
      setWatiResult({
        text: 'Please provide both WATI API Endpoint and Access Token.',
        isError: true
      });
      return;
    }

    setIsSendingWati(true);
    setWatiResult(null);

    onUpdateWhatsAppConfig({
      phone,
      watiEndpoint,
      watiToken,
      watiTemplateName,
      watiBroadcastName,
      sendTime,
      includeMocks,
      includeCsat,
      includeEnglish,
      maxTopicsCount
    });

    const res = await sendWatiTemplateMessage({
      endpoint: watiEndpoint,
      token: watiToken,
      phone,
      templateName: watiTemplateName,
      broadcastName: watiBroadcastName,
      state,
      calc,
      customNotes: customNote
    });

    setIsSendingWati(false);
    setWatiResult({
      text: res.message,
      isError: !res.success
    });
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-md">
      <div className="neu-card w-full max-w-2xl flex flex-col max-h-[92vh] overflow-hidden z-[10000]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-black/5 dark:border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#25D366]">
              <Send className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  WhatsApp Daily Study Briefing
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full neu-inset-sm text-[#1E3554] dark:text-[#8FB0F0]">
                  WATI API
                </span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Send today's syllabus targets, spaced revisions & mocks directly
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="neu-btn p-2 rounded-full text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="px-5 pt-3">
          <div className="neu-inset-sm p-1 rounded-xl inline-flex items-center gap-1">
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeTab === 'preview'
                  ? 'neu-btn-navy text-white'
                  : 'text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white'
              }`}
            >
              Briefing Preview
            </button>
            <button
              onClick={() => setActiveTab('watiSettings')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'watiSettings'
                  ? 'neu-btn-navy text-white'
                  : 'text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white'
              }`}
            >
              <Settings2 className="w-3.5 h-3.5" /> WATI API Settings
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-4">
          {activeTab === 'preview' ? (
            <>
              <div className="neu-inset-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 rounded-xl">
                <div className="flex items-center gap-2 text-xs text-[#1B2C47] dark:text-[#F1F5F9] font-semibold shrink-0">
                  <Phone className="w-4 h-4 text-[#25D366]" />
                  <span>Target WhatsApp Number:</span>
                </div>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    onUpdateWhatsAppConfig({ ...config, phone: e.target.value });
                  }}
                  placeholder="e.g. 919876543210 (Country code + Phone)"
                  className="neu-input flex-1 px-3 py-1.5 rounded-lg text-xs font-mono-num"
                />
              </div>

              {watiResult && (
                <div
                  className={`neu-inset-sm p-3 rounded-xl text-xs flex items-center justify-between gap-2 ${
                    watiResult.isError ? 'text-[#C05654]' : 'text-[#4FA382]'
                  }`}
                >
                  <span className="font-medium">{watiResult.text}</span>
                  <button onClick={() => setWatiResult(null)} className="opacity-70 hover:opacity-100 cursor-pointer">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-1">
                  Add Personal Focus Note (Optional):
                </label>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g. Solve 50 Modern History MCQs & revise Articles 14 to 32..."
                  className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    Formatted Message Preview:
                  </span>
                  <span className="text-[11px] text-[#4FA382] font-semibold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Ready for Dispatch
                  </span>
                </div>

                <div className="neu-inset p-4 rounded-xl text-[#1B2C47] dark:text-[#E9EDEF] font-reading text-xs leading-relaxed whitespace-pre-wrap select-all font-mono-num">
                  {formattedMessage}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="neu-inset-sm p-4 rounded-xl space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#4FA382]" />
                    <span className="text-sm font-bold text-[#4FA382]">
                      WATI API Configuration
                    </span>
                  </div>
                  <span className="text-[11px] font-mono-num text-[#4FA382] font-semibold">
                    Tenant: 10265277
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1">
                    WATI API Endpoint:
                  </label>
                  <input
                    type="text"
                    value={watiEndpoint}
                    onChange={(e) => setWatiEndpoint(e.target.value)}
                    placeholder="https://live-mt-server.wati.io/10265277"
                    className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono-num"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9]">
                      WATI Access Token:
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowToken(!showToken)}
                      className="text-[11px] text-[#4FA382] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      {showToken ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      <span>{showToken ? 'Hide' : 'Show'}</span>
                    </button>
                  </div>
                  <input
                    type={showToken ? 'text' : 'password'}
                    value={watiToken}
                    onChange={(e) => setWatiToken(e.target.value)}
                    placeholder="Bearer eyJhbGciOiJIUzI1Ni..."
                    className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono-num"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1">
                      Template Name
                    </label>
                    <input
                      type="text"
                      value={watiTemplateName}
                      onChange={(e) => setWatiTemplateName(e.target.value)}
                      className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] mb-1">
                      Broadcast Label
                    </label>
                    <input
                      type="text"
                      value={watiBroadcastName}
                      onChange={(e) => setWatiBroadcastName(e.target.value)}
                      className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                    />
                  </div>
                </div>
              </div>

              <div className="neu-inset-sm p-4 rounded-xl space-y-3">
                <h3 className="text-sm font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                  Recipient & Schedule Preferences
                </h3>

                <div>
                  <label className="block text-xs font-medium text-[#64748B] dark:text-[#94A3B8] mb-1">
                    Recipient WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="919876543210"
                    className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono-num"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-xs font-medium text-[#64748B] dark:text-[#94A3B8] mb-1">
                      Max Primary Topics
                    </label>
                    <select
                      value={maxTopicsCount}
                      onChange={(e) => setMaxTopicsCount(parseInt(e.target.value, 10))}
                      className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                    >
                      <option value={3}>Top 3 Topics</option>
                      <option value={5}>Top 5 Topics</option>
                      <option value={7}>Top 7 Topics</option>
                      <option value={10}>Top 10 Topics</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#64748B] dark:text-[#94A3B8] mb-1">
                      Daily Target Time
                    </label>
                    <input
                      type="time"
                      value={sendTime}
                      onChange={(e) => setSendTime(e.target.value)}
                      className="neu-input w-full px-3 py-2 text-xs rounded-xl font-mono-num"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-black/5 dark:border-white/5 flex flex-wrap gap-4 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeMocks}
                      onChange={(e) => setIncludeMocks(e.target.checked)}
                      className="rounded accent-[#4FA382]"
                    />
                    <span>Mock Tests (1–100)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCsat}
                      onChange={(e) => setIncludeCsat(e.target.checked)}
                      className="rounded accent-[#4FA382]"
                    />
                    <span>CSAT Modules</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeEnglish}
                      onChange={(e) => setIncludeEnglish(e.target.checked)}
                      className="rounded accent-[#4FA382]"
                    />
                    <span>English & Essay</span>
                  </label>
                </div>
              </div>

              {watiResult && (
                <div
                  className={`neu-inset-sm text-xs p-3 rounded-xl ${
                    watiResult.isError ? 'text-[#C05654]' : 'text-[#4FA382]'
                  }`}
                >
                  {watiResult.text}
                </div>
              )}

              <div className="flex gap-2.5">
                <button
                  onClick={handleSaveConfig}
                  className="neu-btn-navy flex-1 py-2.5 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Save Configuration
                </button>
                <button
                  onClick={handleSendViaWati}
                  disabled={isSendingWati}
                  className="px-4 py-2.5 bg-[#25D366] text-white hover:bg-[#20BD5A] text-xs font-semibold rounded-xl shadow-sm transition-colors disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 fill-current" />
                  <span>{isSendingWati ? 'Sending...' : 'Test Send'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Action Footer */}
        <div className="p-4 sm:p-5 border-t border-black/5 dark:border-white/5 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleCopy}
            className="neu-btn px-4 py-2.5 text-xs font-semibold text-[#1B2C47] dark:text-[#F1F5F9] rounded-xl flex items-center gap-2 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#4FA382]" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Formatted Text'}
          </button>

          <div className="flex items-center gap-2">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-btn px-3.5 py-2.5 text-xs font-semibold text-[#25D366] rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <span>Open in WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleSendViaWati}
              disabled={isSendingWati}
              className="px-5 py-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-sm transition-all disabled:opacity-50 shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4 fill-current" />
              <span>{isSendingWati ? 'Sending...' : 'Dispatch via WATI'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
