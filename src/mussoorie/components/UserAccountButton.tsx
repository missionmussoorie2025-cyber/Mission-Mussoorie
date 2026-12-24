import React, { useState } from 'react';
import { LogIn, CloudCheck, RefreshCw } from 'lucide-react';
import { FirebaseUser } from '../utils/firebase';
import { UserAuthModal } from './UserAuthModal';

interface UserAccountButtonProps {
  currentUser: FirebaseUser | null;
  isSyncing: boolean;
  lastSyncTime: string | null;
}

export const UserAccountButton: React.FC<UserAccountButtonProps> = ({
  currentUser,
  isSyncing,
  lastSyncTime
}) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsAuthModalOpen(true)}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
          currentUser
            ? 'neu-btn text-[#28745A] dark:text-[#4FA582]'
            : 'neu-btn text-[#1B2C47] dark:text-[#F1F5F9]'
        }`}
        title={
          currentUser
            ? `Signed in as ${currentUser.email || 'User'}${lastSyncTime ? ` · Synced ${lastSyncTime}` : ''}. Click to manage account.`
            : 'Sign in to access your personal account and sync live across all devices.'
        }
      >
        {currentUser ? (
          <>
            {isSyncing ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#4FA382]" />
            ) : (
              <CloudCheck className="w-3.5 h-3.5 text-[#4FA382]" />
            )}
            <span className="hidden sm:inline font-bold">
              {currentUser.email ? currentUser.email.split('@')[0] : 'Synced'}
            </span>
            <span className="sm:hidden font-bold">Account</span>
          </>
        ) : (
          <>
            <LogIn className="w-3.5 h-3.5 text-[#1E3554] dark:text-[#8FB0F0]" />
            <span className="hidden sm:inline">Sign In / Sync</span>
            <span className="sm:hidden">Sign In</span>
          </>
        )}
      </button>

      <UserAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
      />
    </>
  );
};
