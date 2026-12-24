import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  CloudCheck,
  Compass,
  HelpCircle,
  Info,
  LayoutDashboard,
  LogIn,
  LogOut,
  Settings,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { get, set } from "idb-keyval";
import { AutoTranslate, useTranslation } from "../contexts/TranslationContext";
import { type ActiveTheme, THEME_OPTIONS } from "../theme";
import { LanguageToggle } from "./LanguageToggle";
import {
  auth,
  onAuthStateChanged,
  signOut,
  type FirebaseUser,
} from "../mussoorie/utils/firebase";
import { UserAuthModal } from "../mussoorie/components/UserAuthModal";
import type { UserProfile } from "../mussoorie/types";

type MenuSection = "menu" | "profile" | "setting" | "help" | "about";

const STORAGE_KEY = "mm27_state_v2";

const DEFAULT_PROFILE: UserProfile = {
  fullName: "IAS Aspirant",
  username: "mussoorie_2027",
  aspirantId: "MM-2027-IAS",
  optionalSubject: "Public Administration",
  targetCadre: "Home Cadre",
  motto: "LBSNAA Mussoorie 2027 • Rank 1 Mission",
  isPinEnabled: false,
  passcodePin: "",
};

interface AppSideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ActiveTheme;
  onSelectTheme: (theme: ActiveTheme) => void;
}

export const AppSideMenu: React.FC<AppSideMenuProps> = ({
  isOpen,
  onClose,
  theme,
  onSelectTheme,
}) => {
  const { lang, t } = useTranslation();
  const [section, setSection] = useState<MenuSection>("menu");
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setSection("menu");
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const saved = await get(STORAGE_KEY);
        if (!cancelled && saved?.userProfile) {
          setProfile({ ...DEFAULT_PROFILE, ...saved.userProfile });
        }
      } catch {
        // Ignore IndexedDB read errors
      }
    })();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !authModalOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelled = true;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, authModalOpen]);

  if (!isOpen) return null;

  const activeThemeLabel =
    THEME_OPTIONS.find((opt) => opt.id === theme)?.label || "Neomorphism";
  const langLabel =
    lang === "hi" ? "हिंदी" : lang === "gu" ? "ગુજરાતી" : "English";

  const displayName =
    currentUser?.displayName ||
    profile.fullName ||
    currentUser?.email?.split("@")[0] ||
    "IAS Aspirant";

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const existing = (await get(STORAGE_KEY)) || {};
      await set(STORAGE_KEY, {
        ...existing,
        userProfile: profile,
      });
      window.dispatchEvent(
        new CustomEvent("mm27-profile-updated", { detail: profile })
      );
      setProfileSaved(true);
      setTimeout(() => setProfileSaved(false), 2200);
    } catch {
      // Ignore storage error
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore sign out error
    }
  };

  const sectionTitle =
    section === "profile"
      ? t("User Profile")
      : section === "setting"
        ? t("Setting")
        : section === "help"
          ? t("Help")
          : section === "about"
            ? t("About")
            : t("Menu");

  return (
    <>
      <div
        className="settings-backdrop settings-backdrop--left no-print"
        role="presentation"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <AutoTranslate enabled>
          <aside
            className="settings-dialog settings-dialog--left"
            role="dialog"
            aria-modal="true"
            aria-labelledby="side-menu-title"
          >
            {/* Panel Header */}
            <div className="settings-head">
              <div className="flex items-center gap-2.5 min-w-0">
                {section !== "menu" ? (
                  <button
                    type="button"
                    className="settings-close-btn"
                    onClick={() => setSection("menu")}
                    aria-label={t("Back to menu")}
                  >
                    <ArrowLeft size={17} aria-hidden="true" />
                  </button>
                ) : (
                  <img
                    src="/assets/aistudio/pwa-512x512_dc81b359.png"
                    alt="Mission Mussoorie 2027"
                    className="w-9 h-9 rounded-lg border border-[var(--line)] bg-white p-0.5 object-contain shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <h2 id="side-menu-title" className="settings-title truncate">
                    {sectionTitle}
                  </h2>
                  <p className="settings-sub truncate" data-no-translate>
                    {section === "menu"
                      ? "Mission Mussoorie 2027"
                      : displayName}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="settings-close-btn"
                onClick={onClose}
                aria-label={t("Close")}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Panel Body */}
            <div className="settings-body">
              {section === "menu" && (
                <nav className="side-menu-list" aria-label={t("App menu")}>
                  <button
                    type="button"
                    className="side-menu-item"
                    onClick={() => setSection("profile")}
                  >
                    <span className="side-menu-icon">
                      <User size={18} aria-hidden="true" />
                    </span>
                    <span className="side-menu-text">
                      <span className="side-menu-label">{t("User Profile")}</span>
                      <span className="side-menu-hint">
                        {currentUser?.email || displayName}
                      </span>
                    </span>
                    <ChevronRight
                      size={16}
                      className="side-menu-chevron"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    className="side-menu-item"
                    onClick={() => setSection("setting")}
                  >
                    <span className="side-menu-icon">
                      <Settings size={18} aria-hidden="true" />
                    </span>
                    <span className="side-menu-text">
                      <span className="side-menu-label">{t("Setting")}</span>
                      <span className="side-menu-hint">
                        {t(activeThemeLabel)} · {langLabel}
                      </span>
                    </span>
                    <ChevronRight
                      size={16}
                      className="side-menu-chevron"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    className="side-menu-item"
                    onClick={() => setSection("help")}
                  >
                    <span className="side-menu-icon">
                      <HelpCircle size={18} aria-hidden="true" />
                    </span>
                    <span className="side-menu-text">
                      <span className="side-menu-label">{t("Help")}</span>
                      <span className="side-menu-hint">
                        {t("Workspace guide & shortcuts")}
                      </span>
                    </span>
                    <ChevronRight
                      size={16}
                      className="side-menu-chevron"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    className="side-menu-item"
                    onClick={() => setSection("about")}
                  >
                    <span className="side-menu-icon">
                      <Info size={18} aria-hidden="true" />
                    </span>
                    <span className="side-menu-text">
                      <span className="side-menu-label">{t("About")}</span>
                      <span className="side-menu-hint">
                        {t("Mission Mussoorie 2027 suite")}
                      </span>
                    </span>
                    <ChevronRight
                      size={16}
                      className="side-menu-chevron"
                      aria-hidden="true"
                    />
                  </button>
                </nav>
              )}

              {section === "profile" && (
                <div className="space-y-5">
                  <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[var(--cnt-bg)] text-[var(--cnt-fg)] flex items-center justify-center font-bold text-base shrink-0 uppercase">
                      {displayName[0] || "A"}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className="text-sm font-bold text-[var(--fg)] truncate"
                        data-no-translate
                      >
                        {displayName}
                      </div>
                      <div
                        className="text-xs text-[var(--muted)] truncate"
                        data-no-translate
                      >
                        {currentUser?.email || profile.aspirantId || "MM-2027-IAS"}
                      </div>
                      {currentUser && (
                        <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ok-fg)]">
                          <CloudCheck size={13} aria-hidden="true" />
                          <span>{t("Cloud Sync Active")}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {currentUser ? (
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full py-2.5 px-4 rounded-xl border border-[var(--err-line)] bg-[var(--err-bg)] text-[var(--err-fg)] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:opacity-90"
                    >
                      <LogOut size={15} aria-hidden="true" />
                      <span>{t("Sign Out")}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAuthModalOpen(true)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[var(--cnt-bg)] text-[var(--cnt-fg)] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:opacity-95"
                    >
                      <LogIn size={15} aria-hidden="true" />
                      <span>{t("Sign In / Sync Account")}</span>
                    </button>
                  )}

                  <form onSubmit={handleSaveProfile} className="space-y-3 pt-1">
                    <div>
                      <label className="block text-xs font-semibold text-[var(--fg)] mb-1">
                        {t("Full Name")}
                      </label>
                      <input
                        type="text"
                        value={profile.fullName}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, fullName: e.target.value }))
                        }
                        className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--fg)] mb-1">
                        {t("Optional Subject")}
                      </label>
                      <input
                        type="text"
                        value={profile.optionalSubject || ""}
                        onChange={(e) =>
                          setProfile((p) => ({
                            ...p,
                            optionalSubject: e.target.value,
                          }))
                        }
                        className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--fg)] mb-1">
                        {t("Target Cadre")}
                      </label>
                      <input
                        type="text"
                        value={profile.targetCadre || ""}
                        onChange={(e) =>
                          setProfile((p) => ({
                            ...p,
                            targetCadre: e.target.value,
                          }))
                        }
                        className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--fg)] mb-1">
                        {t("Motto")}
                      </label>
                      <input
                        type="text"
                        value={profile.motto || ""}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, motto: e.target.value }))
                        }
                        className="neu-input w-full px-3 py-2 text-xs rounded-xl"
                      />
                    </div>
                    <button
                      type="submit"
                      className="neu-btn-navy w-full py-2.5 px-4 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {profileSaved ? (
                        <>
                          <Check size={15} aria-hidden="true" />
                          <span>{t("Profile Saved")}</span>
                        </>
                      ) : (
                        <span>{t("Save Profile")}</span>
                      )}
                    </button>
                  </form>
                </div>
              )}

              {section === "setting" && (
                <>
                  <section
                    className="settings-section"
                    aria-labelledby="settings-theme-heading"
                  >
                    <div className="settings-section-head">
                      <h3
                        id="settings-theme-heading"
                        className="settings-section-title"
                      >
                        {t("Color Theme")}
                      </h3>
                      <span className="settings-section-hint">
                        {t("Choose your visual theme.")}
                      </span>
                    </div>

                    <div
                      className="theme-grid"
                      role="group"
                      aria-label={t("Color Theme")}
                    >
                      {THEME_OPTIONS.map((opt) => {
                        const selected = theme === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            className={`theme-card${selected ? " is-active" : ""}`}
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
                                {selected && (
                                  <Check
                                    size={15}
                                    className="theme-card-check"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                              <span className="theme-card-desc">
                                {t(opt.description)}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  <section
                    className="settings-section"
                    aria-labelledby="settings-lang-heading"
                  >
                    <div className="settings-section-head">
                      <h3
                        id="settings-lang-heading"
                        className="settings-section-title"
                      >
                        {t("Language")}
                      </h3>
                      <span className="settings-section-hint">
                        {t("Choose display language for interface and headings.")}
                      </span>
                    </div>
                    <div className="settings-lang-slot">
                      <LanguageToggle />
                    </div>
                  </section>
                </>
              )}

              {section === "help" && (
                <div className="space-y-3.5">
                  <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--fg)]">
                      <LayoutDashboard size={15} aria-hidden="true" />
                      <span>{t("Dashboard · Mission Mussoorie 2027")}</span>
                    </div>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {t(
                        "Track daily study targets, complete syllabus topics, schedule spaced revisions, log mock tests, and sync progress across devices."
                      )}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--fg)]">
                      <Compass size={15} aria-hidden="true" />
                      <span>{t("Lighthouse · PYQ Hub")}</span>
                    </div>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {t(
                        "Explore UPSC Prelims GS & CSAT questions (2011–2026), Mains papers, Optional Public Administration, and Interview DAF resources."
                      )}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--fg)]">
                      <BookOpen size={15} aria-hidden="true" />
                      <span>{t("Atlas · Syllabus Companion")}</span>
                    </div>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {t(
                        "Browse GS I–IV, Essay, and CSAT chapters with high-yield notes, prelims traps, topic completion checkboxes, and printable diagram plates."
                      )}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-[var(--warm-line)] bg-[var(--warm-bg)] text-xs text-[var(--warm-fg)] leading-relaxed">
                    {t(
                      "Tip: Themes and display language chosen in Setting apply across Dashboard, Lighthouse, and Atlas automatically. Press Esc anytime to close this menu."
                    )}
                  </div>
                </div>
              )}

              {section === "about" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] flex items-center gap-3.5">
                    <img
                      src="/assets/aistudio/pwa-512x512_dc81b359.png"
                      alt="Mission Mussoorie 2027"
                      className="w-12 h-12 rounded-xl border border-[var(--line)] bg-white p-1 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold text-[var(--fg)]">
                        Mission Mussoorie 2027
                      </h3>
                      <p className="text-xs text-[var(--muted)]">
                        {t("Unified UPSC CSE Preparation Suite")}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {t(
                      "Mission Mussoorie 2027 brings together daily syllabus execution, Previous Year Question analytics in Lighthouse, and structured subject mastery in Atlas under one cohesive workspace."
                    )}
                  </p>

                  <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--row-alt)] flex items-start gap-2.5">
                    <ShieldCheck
                      size={16}
                      className="text-[var(--ok-fg)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {t(
                        "Your study progress is stored locally in your browser for instant offline access, with optional Firebase cloud sync when signed in."
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Panel Footer */}
            <div className="settings-foot">
              <button
                type="button"
                className="settings-done-btn"
                onClick={onClose}
              >
                {t("Done")}
              </button>
            </div>
          </aside>
        </AutoTranslate>
      </div>

      <UserAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        currentUser={currentUser}
      />
    </>
  );
};
