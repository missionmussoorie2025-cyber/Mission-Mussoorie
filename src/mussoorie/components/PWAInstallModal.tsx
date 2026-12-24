import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Smartphone, Download, Check, Copy, ExternalLink, ShieldCheck, Zap } from 'lucide-react';
import { usePWAInstall } from '../utils/usePWAInstall';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentAppUrl = window.location.href.split('#')[0];

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(currentAppUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black/65 backdrop-blur-md p-3 sm:p-6 flex min-h-full items-start sm:items-center justify-center cursor-pointer"
      onClick={onClose}
    >
      <div
        className="neu-card max-w-lg w-full p-5 sm:p-6 relative my-6 sm:my-auto max-h-[88vh] overflow-y-auto cursor-default z-[10000]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="neu-btn absolute top-4 right-4 z-20 p-2 rounded-full text-[#64748B] hover:text-[#1B2C47] dark:hover:text-white cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-3.5 mb-5 pr-8">
          <div className="w-11 h-11 rounded-xl neu-inset flex items-center justify-center text-[#C8873D] shrink-0">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                Install Mission Mussoorie
              </h2>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full neu-inset-sm text-[#4FA382]">
                Android & iOS
              </span>
            </div>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
              Install directly on your phone with offline support and full-screen cockpit view.
            </p>
          </div>
        </div>

        {isInstalled ? (
          <div className="neu-inset-sm rounded-xl p-4 mb-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#4FA382] text-white flex items-center justify-center shrink-0">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#1B2C47] dark:text-[#F1F5F9]">
                Application Already Installed!
              </h4>
              <p className="text-[11px] text-[#4FA382]">
                You are running the standalone app.
              </p>
            </div>
          </div>
        ) : isInstallable ? (
          <div className="neu-inset-sm rounded-xl p-4 mb-4">
            <span className="text-xs font-bold text-[#1B2C47] dark:text-[#F1F5F9] flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#C8873D]" /> Instant 1-Click Android WebAPK
            </span>
            <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-1">
              Places the app icon on your home screen with offline caching.
            </p>
            <button
              onClick={handleInstallClick}
              className="neu-btn-navy w-full mt-3 py-2.5 px-4 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" /> Install App on this Device
            </button>
          </div>
        ) : (
          <div className="neu-inset-sm rounded-xl p-4 mb-4 text-xs space-y-2.5">
            <span className="font-bold text-[#1B2C47] dark:text-[#F1F5F9] flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#C8873D]" /> How to Install on Mobile:
            </span>
            <div className="space-y-2 text-[#64748B] dark:text-[#94A3B8]">
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full neu-btn-navy text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                  1
                </span>
                <span>
                  Open this link in <strong>Chrome</strong> (Android) or <strong>Safari</strong> (iPhone).
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full neu-btn-navy text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                  2
                </span>
                <span>
                  Tap browser menu <strong>(⋮)</strong> or <strong>Share</strong>.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full neu-btn-navy text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                  3
                </span>
                <span>
                  Select <strong>"Install App"</strong> or <strong>"Add to Home screen"</strong>.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* PWABuilder APK card */}
        <div className="neu-card-sm p-4 mb-4">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-bold text-[#1B2C47] dark:text-[#F1F5F9] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1E3554] dark:text-[#8FB0F0]" /> Generate Standalone .APK
            </span>
            <span className="text-[10px] font-mono-num px-2 py-0.5 rounded-full neu-inset-sm text-[#1E3554] dark:text-[#8FB0F0] font-bold">
              PWABuilder
            </span>
          </div>
          <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mb-3 leading-relaxed">
            Generate a sideloadable <code>.apk</code> package using Microsoft's PWABuilder:
          </p>

          <div className="neu-inset-sm flex items-center gap-2 rounded-xl p-2 mb-3">
            <input
              type="text"
              readOnly
              value={currentAppUrl}
              className="bg-transparent text-[11px] font-mono-num text-[#1B2C47] dark:text-[#F1F5F9] flex-1 outline-hidden select-all"
            />
            <button
              onClick={handleCopyUrl}
              className="neu-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#1B2C47] dark:text-[#F1F5F9] flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-[#4FA382]" /> : <Copy className="w-3 h-3" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a
            href={`https://www.pwabuilder.com/?url=${encodeURIComponent(currentAppUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="neu-btn-navy w-full py-2 px-3 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Open PWABuilder & Download .APK</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between gap-3">
          <p className="text-[10px] text-[#64748B] dark:text-[#94A3B8]">
            Includes offline storage and auto-sync for UPSC 2027.
          </p>
          <button
            onClick={onClose}
            className="neu-btn px-4 py-1.5 text-[#1B2C47] dark:text-[#F1F5F9] text-xs font-semibold rounded-xl shrink-0 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
