import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  User,
  LogIn,
  LogOut,
  ShieldCheck,
  Mail,
  Lock,
  Check,
  Globe,
  ArrowLeft,
  Send
} from 'lucide-react';
import {
  auth,
  googleProvider,
  signInWithPopup,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  FirebaseUser
} from '../utils/firebase';

interface UserAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: FirebaseUser | null;
  onLoginSuccess?: () => void;
}

export const UserAuthModal: React.FC<UserAuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess
}) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [emailAuthDisabled, setEmailAuthDisabled] = useState(false);
  const [resetSuccessMessage, setResetSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      onLoginSuccess?.();
      onClose();
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      const message = (err as { message?: string })?.message;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(null);
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'Domain authorization needed: Please add this domain in Firebase Console > Authentication > Settings > Authorized Domains.'
        );
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Popup was blocked by your browser. Please allow popups for this site and try again.');
      } else if (code === 'auth/operation-not-allowed') {
        setAuthError('Google Sign-In is not enabled in Firebase Authentication settings for this project.');
      } else {
        setAuthError(message || 'Failed to sign in with Google.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || (!password && authMode !== 'forgot')) {
      setAuthError('Please enter required credentials.');
      return;
    }
    setLoading(true);
    setAuthError(null);
    setResetSuccessMessage(null);

    try {
      if (authMode === 'forgot') {
        await sendPasswordResetEmail(auth, email);
        setResetSuccessMessage(`Password reset link sent to ${email}! Please check your inbox.`);
      } else if (authMode === 'signin') {
        await signInWithEmailAndPassword(auth, email, password);
        onLoginSuccess?.();
        onClose();
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        onLoginSuccess?.();
        onClose();
      }
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      const message = (err as { message?: string })?.message;
      if (code === 'auth/operation-not-allowed') {
        setEmailAuthDisabled(true);
        setAuthError(
          'Email & Password sign-in is disabled for this Firebase project. Please use "Continue with Google Account" above.'
        );
      } else if (code === 'auth/user-not-found' || code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
        setAuthError('Invalid email or password. If you do not have an account, switch to "Create Account" or use Google Sign-In.');
      } else if (code === 'auth/email-already-in-use') {
        setAuthMode('signin');
        setAuthError('An account with this email already exists. Please sign in with your password or use Google Sign-In.');
      } else if (code === 'auth/weak-password') {
        setAuthError('Password must be at least 6 characters long.');
      } else if (code === 'auth/invalid-email') {
        setAuthError('Please enter a valid email address.');
      } else if (code === 'auth/too-many-requests') {
        setAuthError('Too many attempts. Please wait a moment or sign in with Google.');
      } else {
        setAuthError(message || 'Authentication could not be completed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      onClose();
    } catch {
      setAuthError('Failed to sign out');
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] overflow-y-auto bg-black/65 backdrop-blur-md p-3 sm:p-6 flex min-h-full items-start sm:items-center justify-center cursor-pointer"
      onClick={onClose}
    >
      <div
        className="neu-card max-w-md w-full p-5 sm:p-6 relative my-6 sm:my-auto max-h-[88vh] overflow-y-auto cursor-default z-[10000]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="neu-btn absolute top-4 right-4 p-2 rounded-full text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5 pr-8">
          <div className="w-11 h-11 rounded-xl neu-inset flex items-center justify-center text-[var(--accent)] shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--fg)]">
              {currentUser
                ? 'Personal Cloud Account'
                : authMode === 'signup'
                ? 'Create Personal Account'
                : authMode === 'forgot'
                ? 'Reset Password'
                : 'Sign In to Account'}
            </h2>
            <p className="text-xs text-[var(--muted)]">
              {currentUser
                ? 'Your study logs and syllabus progress sync live across devices.'
                : 'Log in on any phone or laptop to sync your preparation data.'}
            </p>
          </div>
        </div>

        {currentUser ? (
          <div className="space-y-4">
            <div className="neu-inset-sm p-4 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full neu-btn-navy text-[var(--cnt-fg)] flex items-center justify-center font-bold uppercase text-sm shrink-0">
                {currentUser.email ? currentUser.email[0] : 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-[var(--fg)] truncate">
                  {currentUser.displayName || currentUser.email || 'Aspirant User'}
                </div>
                <div className="text-[11px] text-[var(--muted)] truncate">
                  {currentUser.email || `UID: ${currentUser.uid}`}
                </div>
                <div className="flex items-center gap-1 mt-1 text-[10px] font-semibold text-[var(--ok-fg)]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Cloud Database Active & Synced</span>
                </div>
              </div>
            </div>

            <div className="neu-inset-sm p-3.5 rounded-xl text-xs text-[var(--ok-fg)] space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> Live Cross-Device Sync Active
              </div>
              <p className="text-[11px] text-[var(--muted)] leading-relaxed">
                All syllabus checks, revision counters, notes, and mock scores stream across your connected devices.
              </p>
            </div>

            <button
              onClick={handleSignOut}
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[var(--err-fg)] hover:opacity-90 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-opacity cursor-pointer disabled:opacity-50"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {!emailAuthDisabled && (
              <div className="neu-inset-sm flex rounded-xl p-1 gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setAuthError(null);
                    setResetSuccessMessage(null);
                  }}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    authMode === 'signin'
                      ? 'neu-btn-navy'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setAuthError(null);
                    setResetSuccessMessage(null);
                  }}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    authMode === 'signup'
                      ? 'neu-btn-navy'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  Create Account
                </button>
              </div>
            )}

            {authMode !== 'forgot' && (
              <>
                <button
                  onClick={handleGoogleSignIn}
                  disabled={loading}
                  className="neu-btn w-full py-2.5 px-4 text-[var(--fg)] text-xs font-semibold rounded-xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google Account</span>
                </button>

                {!emailAuthDisabled && (
                  <div className="flex items-center gap-3 my-2">
                    <div className="h-px bg-[var(--line)] flex-1" />
                    <span className="text-[10px] font-bold text-[var(--muted)] uppercase">OR USE EMAIL</span>
                    <div className="h-px bg-[var(--line)] flex-1" />
                  </div>
                )}
              </>
            )}

            {emailAuthDisabled ? (
              authError && (
                <div className="neu-inset-sm p-3 rounded-xl text-xs text-[var(--warm-fg)] leading-relaxed">
                  {authError}
                </div>
              )
            ) : (
              <form onSubmit={handleEmailAuth} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--fg)] mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[var(--muted)] absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aspirant@missionmussoorie.com"
                      className="neu-input w-full pl-9 pr-3 py-2 text-xs rounded-xl"
                    />
                  </div>
                </div>

              {authMode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-[var(--fg)]">
                      Password
                    </label>
                    {authMode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMode('forgot');
                          setAuthError(null);
                          setResetSuccessMessage(null);
                        }}
                        className="text-[11px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[var(--muted)] absolute left-3 top-2.5" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="neu-input w-full pl-9 pr-3 py-2 text-xs rounded-xl"
                    />
                  </div>
                </div>
              )}

              {authError && (
                <div className="neu-inset-sm p-2.5 rounded-xl text-xs text-[var(--err-fg)] leading-relaxed">
                  {authError}
                </div>
              )}

              {resetSuccessMessage && (
                <div className="neu-inset-sm p-2.5 rounded-xl text-xs text-[var(--ok-fg)] flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{resetSuccessMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="neu-btn-navy w-full py-2.5 px-4 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {authMode === 'forgot' ? (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{loading ? 'Sending...' : 'Send Reset Link'}</span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>
                      {loading
                        ? 'Authenticating...'
                        : authMode === 'signin'
                        ? 'Sign In'
                        : 'Create Account'}
                    </span>
                  </>
                )}
              </button>
            </form>
            )}

            {authMode === 'forgot' && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setAuthError(null);
                    setResetSuccessMessage(null);
                  }}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline flex items-center justify-center gap-1 mx-auto cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
