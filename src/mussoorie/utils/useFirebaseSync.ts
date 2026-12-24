import { useEffect, useRef, useState } from 'react';
import { 
  auth, 
  db, 
  onAuthStateChanged, 
  doc, 
  setDoc, 
  onSnapshot, 
  FirebaseUser,
  handleFirestoreError,
  OperationType
} from './firebase';
import { AppState } from '../types';

// Deterministic fingerprint of app progress data (ignoring transient timestamps)
const getNormalizedFingerprint = (s: {
  x?: Record<string, number>;
  d?: Record<string, string>;
  r?: Record<string, number[]>;
  starred?: Record<string, boolean>;
  notes?: Record<string, string>;
  topicMinutes?: Record<string, number>;
  mockScores?: Record<string, any>;
  studySessions?: any[];
  targetsConfig?: any;
  dailyTargets?: any;
  userProfile?: any;
}) => {
  return JSON.stringify({
    x: s.x || {},
    d: s.d || {},
    r: s.r || {},
    starred: s.starred || {},
    notes: s.notes || {},
    topicMinutes: s.topicMinutes || {},
    mockScores: s.mockScores || {},
    studySessions: s.studySessions || [],
    targetsConfig: s.targetsConfig || {},
    dailyTargets: s.dailyTargets || null,
    userProfile: s.userProfile || null
  });
};

export function useFirebaseSync(
  state: AppState,
  setState: React.Dispatch<React.SetStateAction<AppState>>,
  isLoaded: boolean
) {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);

  const lastSyncedFingerprintRef = useRef<string>('');
  const lastLocalFingerprintRef = useRef<string>('');
  const lastLocalEditTimeRef = useRef<number>(0);
  const hasUnsavedLocalEditsRef = useRef<boolean>(false);
  const syncTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Helper to extract cloud progress payload
  const createProgressPayload = (s: AppState, uid: string) => {
    return {
      userId: uid,
      updatedAt: new Date().toISOString(),
      x: s.x || {},
      d: s.d || {},
      r: s.r || {},
      starred: s.starred || {},
      notes: s.notes || {},
      topicMinutes: s.topicMinutes || {},
      mockScores: s.mockScores || {},
      studySessions: s.studySessions || [],
      targetsConfig: s.targetsConfig || {},
      dailyTargets: s.dailyTargets || null,
      userProfile: s.userProfile || null
    };
  };

  // 1. Listen for Auth State changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // 2. Real-Time Remote Firestore Listener (Pull live changes from other devices)
  useEffect(() => {
    if (!isAuthReady || !currentUser || !isLoaded) return;

    const progressDocRef = doc(db, 'users', currentUser.uid, 'data', 'progress');

    const unsubscribeSnapshot = onSnapshot(
      progressDocRef,
      (docSnap) => {
        // Guard local user edits & pending zero-reset: do NOT overwrite UI if local changes or reset push are pending
        if (
          docSnap.metadata.hasPendingWrites || 
          hasUnsavedLocalEditsRef.current || 
          localStorage.getItem('mm27_pending_cloud_zero_reset') === '1' ||
          (Date.now() - lastLocalEditTimeRef.current < 2000)
        ) {
          return;
        }

        if (docSnap.exists()) {
          const remoteData = docSnap.data();
          const remoteFingerprint = getNormalizedFingerprint(remoteData);

          // If remote data matches what this device already holds, skip re-render
          if (
            remoteFingerprint === lastSyncedFingerprintRef.current ||
            remoteFingerprint === lastLocalFingerprintRef.current
          ) {
            return;
          }

          // Genuine external update from another logged-in device
          lastSyncedFingerprintRef.current = remoteFingerprint;
          lastLocalFingerprintRef.current = remoteFingerprint;

          setState((prev) => ({
            ...prev,
            x: remoteData.x !== undefined ? remoteData.x : prev.x,
            d: remoteData.d !== undefined ? remoteData.d : prev.d,
            r: remoteData.r !== undefined ? remoteData.r : prev.r,
            starred: remoteData.starred !== undefined ? remoteData.starred : prev.starred,
            notes: remoteData.notes !== undefined ? remoteData.notes : prev.notes,
            topicMinutes: remoteData.topicMinutes !== undefined ? remoteData.topicMinutes : prev.topicMinutes,
            mockScores: remoteData.mockScores !== undefined ? remoteData.mockScores : prev.mockScores,
            studySessions: remoteData.studySessions !== undefined ? remoteData.studySessions : prev.studySessions,
            targetsConfig: remoteData.targetsConfig !== undefined ? remoteData.targetsConfig : prev.targetsConfig,
            dailyTargets: remoteData.dailyTargets !== undefined ? remoteData.dailyTargets : prev.dailyTargets,
            userProfile: remoteData.userProfile !== undefined ? remoteData.userProfile : prev.userProfile
          }));

          setLastSyncTime(new Date().toLocaleTimeString());
        }
      },
      (error) => {
        const code = (error as { code?: string })?.code;
        const msg = error instanceof Error ? error.message : String(error);
        if (
          code === 'unavailable' || 
          code === 'not-found' ||
          msg.includes('the client is offline') ||
          msg.includes('Could not reach Cloud Firestore') ||
          msg.includes('Backend didn\'t respond')
        ) {
          console.warn('Firestore snapshot temporarily offline; retaining local data.');
          return;
        }
        handleFirestoreError(error, OperationType.GET, `users/${currentUser.uid}/data/progress`);
      }
    );

    return () => unsubscribeSnapshot();
  }, [isAuthReady, currentUser, isLoaded]);

  // 3. Outgoing Sync to Firestore (Push local changes live to cloud)
  useEffect(() => {
    if (!isAuthReady || !currentUser || !isLoaded) return;

    const currentFingerprint = getNormalizedFingerprint(state);

    // If state matches what we already pushed/synced, skip pushing
    if (currentFingerprint === lastSyncedFingerprintRef.current) {
      return;
    }

    // Mark active local user edit
    lastLocalFingerprintRef.current = currentFingerprint;
    hasUnsavedLocalEditsRef.current = true;
    lastLocalEditTimeRef.current = Date.now();

    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
    }

    syncTimerRef.current = setTimeout(async () => {
      try {
        setIsSyncing(true);
        const progressDocRef = doc(db, 'users', currentUser.uid, 'data', 'progress');
        const profileDocRef = doc(db, 'users', currentUser.uid);

        const progressPayload = createProgressPayload(state, currentUser.uid);
        const profilePayload = {
          userId: currentUser.uid,
          fullName: state.userProfile?.fullName || currentUser.displayName || 'Aspirant',
          username: state.userProfile?.username || 'aspirant_2027',
          aspirantId: state.userProfile?.aspirantId || 'MM-2027',
          email: currentUser.email || '',
          updatedAt: new Date().toISOString()
        };

        // Commit full document to Firestore
        await setDoc(progressDocRef, progressPayload);
        await setDoc(profileDocRef, profilePayload, { merge: true });

        localStorage.removeItem('mm27_pending_cloud_zero_reset');
        lastSyncedFingerprintRef.current = currentFingerprint;
        hasUnsavedLocalEditsRef.current = false;
        setLastSyncTime(new Date().toLocaleTimeString());
      } catch (err) {
        const code = (err as { code?: string })?.code;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          code === 'unavailable' || 
          code === 'not-found' ||
          msg.includes('the client is offline') ||
          msg.includes('Could not reach Cloud Firestore') ||
          msg.includes('Backend didn\'t respond')
        ) {
          console.warn('Firestore sync deferred while offline; local IndexedDB saved.');
        } else {
          handleFirestoreError(err, OperationType.WRITE, `users/${currentUser.uid}/data/progress`);
        }
      } finally {
        setIsSyncing(false);
      }
    }, 350);

    return () => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, [state, isAuthReady, currentUser, isLoaded]);

  return {
    currentUser,
    isAuthReady,
    isSyncing,
    lastSyncTime
  };
}
