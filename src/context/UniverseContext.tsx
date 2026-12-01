import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  SEED_DIARY_ENTRIES,
  SEED_LETTERS,
  SEED_MEMORIES,
} from '../data/seedData';
import { ambientMusic } from '../lib/ambientAudio';
import { createSafeId, formatDateTimeLabel, formatFullDateLabel, formatInputDateOnly, formatShortDate, parseUnlockTimestamp } from '../lib/dateUtils';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  DiaryEntryItem,
  DiaryStatus,
  LetterItem,
  LetterStatus,
  MemoryCategory,
  MemoryPinItem,
  MoodOption,
  RouteId,
} from '../types/universe';

const STORAGE_KEYS = {
  letters: 'between-us-letters-v1',
  diary: 'between-us-diary-v1',
  memories: 'between-us-memories-v1',
  seededCloud: 'between-us-cloud-seeded-v1',
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function timestampToMs(val: unknown, fallback: number): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number') return val;
  return fallback;
}

interface NewLetterInput {
  title: string;
  body: string;
  unlockDate: string;
  unlockTime: string;
  status: 'draft' | 'scheduled';
  sealIcon?: LetterItem['sealIcon'];
  author?: string;
  recipient?: 'Dhruv' | 'Addy';
}

interface SaveDiaryInput {
  id?: string;
  title: string;
  body: string;
  mood: MoodOption;
  status: DiaryStatus;
  revealDate: string;
  revealTime: string;
  author?: 'Addy' | 'Dhruv';
}

interface NewMemoryInput {
  category: MemoryCategory;
  title: string;
  summary: string;
  fullNote: string;
  kind: 'polaroid' | 'note';
  imageUrl?: string;
  tapeColor: 'blush' | 'lavender' | 'gold';
  pinnedBy?: string;
}

interface UniverseContextValue {
  route: RouteId;
  navigate: (next: RouteId, hash?: string) => void;
  user: User | null;
  currentPerson: 'Dhruv' | 'Addy';
  authReady: boolean;
  authError: string | null;
  isSyncingCloud: boolean;
  hasSyncedStarterToCloud: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshVerification: () => Promise<boolean>;
  resetPassword: (email: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  syncStarterDataToCloud: () => Promise<void>;
  syncModalOpen: boolean;
  setSyncModalOpen: (open: boolean) => void;
  isPlayingMusic: boolean;
  toggleMusic: () => void;
  nowMs: number;
  letters: LetterItem[];
  unlockedLettersCount: number;
  unlockedLettersForAddyCount: number;
  diaryEntries: DiaryEntryItem[];
  memories: MemoryPinItem[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  createLetter: (input: NewLetterInput) => Promise<LetterItem>;
  promoteDraftLetter: (letterId: string) => Promise<void>;
  saveDiaryEntry: (input: SaveDiaryInput) => Promise<DiaryEntryItem>;
  deleteDiaryEntry: (entryId: string) => Promise<void>;
  createMemoryPin: (input: NewMemoryInput) => Promise<MemoryPinItem>;
  deleteMemoryPin: (memoryId: string) => Promise<void>;
  requestMutualDelete: (kind: 'letters' | 'diaryEntries' | 'memories', id: string) => Promise<void>;
}

const UniverseContext = createContext<UniverseContextValue | null>(null);

const CATEGORY_LABELS: Record<MemoryCategory, string> = {
  know: 'Things I want you to know',
  memories: 'Little memories',
  remind: 'Things that remind me of you',
  jokes: 'Inside jokes',
  thoughts: 'Random thoughts',
};

export const UniverseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteId>('universe');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSyncingCloud, setIsSyncingCloud] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [hasSyncedStarterToCloud, setHasSyncedStarterToCloud] = useState(false);

  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [localLetters, setLocalLetters] = useState<LetterItem[]>(() =>
    readLocal(STORAGE_KEYS.letters, SEED_LETTERS)
  );
  const [localDiary, setLocalDiary] = useState<DiaryEntryItem[]>(() =>
    readLocal(STORAGE_KEYS.diary, SEED_DIARY_ENTRIES)
  );
  const [localMemories, setLocalMemories] = useState<MemoryPinItem[]>(() =>
    readLocal(STORAGE_KEYS.memories, SEED_MEMORIES)
  );

  const [cloudLetters, setCloudLetters] = useState<LetterItem[] | null>(null);
  const [cloudDiary, setCloudDiary] = useState<DiaryEntryItem[] | null>(null);
  const [cloudMemories, setCloudMemories] = useState<MemoryPinItem[] | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const envEmails = [
      import.meta.env.VITE_DHRUV_EMAIL,
      import.meta.env.VITE_ADDY_EMAIL,
    ]
      .filter((e): e is string => Boolean(e && e.trim()))
      .map((e) => e.trim().toLowerCase());
    const allowedEmails =
      envEmails.length > 0
        ? envEmails
        : ['jaindhruv1980@gmail.com', 'aditi68702sd@gmail.com'];

    const unsub = onAuthStateChanged(auth, (nextUser) => {
      if (
        nextUser &&
        allowedEmails.length > 0 &&
        !allowedEmails.includes((nextUser.email || '').toLowerCase())
      ) {
        void signOut(auth);
        setUser(null);
        setAuthError('This little universe belongs only to Dhruv and Addy.');
        setAuthReady(true);
        return;
      }

      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setCloudLetters(null);
        setCloudDiary(null);
        setCloudMemories(null);
      } else {
        setAuthError(null);
        const seededFlag = window.localStorage.getItem(`${STORAGE_KEYS.seededCloud}:${nextUser.uid}`);
        setHasSyncedStarterToCloud(Boolean(seededFlag));
      }
    });
    return unsub;
  }, []);

  const uid = user?.uid ?? null;

  useEffect(() => {
    if (!authReady || !uid) return;

    const lettersPath = `universe/shared/letters`;
    const qLetters = query(
      collection(db, lettersPath),
      where('ownerId', '==', uid),
      limit(50)
    );
    const unsubLetters = onSnapshot(
      qLetters,
      (snap) => {
        const items: LetterItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: String(data.ownerId || uid),
            title: String(data.title || ''),
            body: String(data.body || ''),
            teaser: String(data.teaser || ''),
            status: (data.status as LetterStatus) || 'scheduled',
            author: String(data.author || 'Addy'),
            writtenDateLabel: String(data.writtenDateLabel || ''),
            unlockDate: String(data.unlockDate || ''),
            unlockTime: String(data.unlockTime || '21:00'),
            unlockAtMs: Number(data.unlockAtMs || 0),
            sealIcon: (data.sealIcon as LetterItem['sealIcon']) || 'favorite',
            createdAtMs: timestampToMs(data.createdAt, Date.now()),
            updatedAtMs: timestampToMs(data.updatedAt, Date.now()),
          };
        });
        setCloudLetters(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, lettersPath);
      }
    );

    const diaryPath = `universe/shared/diaryEntries`;
    const qDiary = query(
      collection(db, diaryPath),
      where('ownerId', '==', uid),
      limit(50)
    );
    const unsubDiary = onSnapshot(
      qDiary,
      (snap) => {
        const items: DiaryEntryItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: String(data.ownerId || uid),
            title: String(data.title || ''),
            body: String(data.body || ''),
            mood: (data.mood as MoodOption) || 'Dreamy',
            status: (data.status as DiaryStatus) || 'draft',
            dateLabel: String(data.dateLabel || ''),
            fullDateLabel: String(data.fullDateLabel || ''),
            revealDate: String(data.revealDate || '2026-12-25'),
            revealTime: String(data.revealTime || '21:00'),
            statusLabel: String(data.statusLabel || ''),
            createdAtMs: timestampToMs(data.createdAt, Date.now()),
            updatedAtMs: timestampToMs(data.updatedAt, Date.now()),
          };
        });
        setCloudDiary(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, diaryPath);
      }
    );

    const memoriesPath = `universe/shared/memories`;
    const qMemories = query(
      collection(db, memoriesPath),
      where('ownerId', '==', uid),
      limit(50)
    );
    const unsubMemories = onSnapshot(
      qMemories,
      (snap) => {
        const items: MemoryPinItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: String(data.ownerId || uid),
            category: (data.category as MemoryCategory) || 'memories',
            categoryLabel: String(data.categoryLabel || 'Little memories'),
            title: String(data.title || ''),
            summary: String(data.summary || ''),
            fullNote: String(data.fullNote || ''),
            dateLabel: String(data.dateLabel || ''),
            kind: (data.kind as 'polaroid' | 'note') || 'note',
            imageUrl: String(data.imageUrl || ''),
            imageAlt: String(data.imageAlt || ''),
            tapeColor: (data.tapeColor as MemoryPinItem['tapeColor']) || 'blush',
            tilt: (data.tilt as MemoryPinItem['tilt']) || 'left',
            pinnedBy: String(data.pinnedBy || 'Addy'),
            createdAtMs: timestampToMs(data.createdAt, Date.now()),
            updatedAtMs: timestampToMs(data.updatedAt, Date.now()),
          };
        });
        setCloudMemories(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, memoriesPath);
      }
    );

    return () => {
      unsubLetters();
      unsubDiary();
      unsubMemories();
    };
  }, [authReady, uid]);

  // Compute effective letters: when signed in and cloud has items, show cloud items (plus auto-unlock check);
  // if signed in and cloud is empty, still show starter items until synced or created so the screen never looks blank.
  const letters = useMemo(() => {
    const base = uid && cloudLetters && cloudLetters.length > 0 ? cloudLetters : localLetters;
    return [...base]
      .map((item) => {
        if (item.status === 'scheduled' && item.unlockAtMs > 0 && item.unlockAtMs <= nowMs) {
          return { ...item, status: 'unlocked' as LetterStatus };
        }
        return item;
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [uid, cloudLetters, localLetters, nowMs]);

  const unlockedLettersCount = useMemo(
    () => letters.filter((l) => l.status === 'unlocked' && (l.recipient || 'Dhruv') === 'Dhruv').length,
    [letters]
  );

  const unlockedLettersForAddyCount = useMemo(
    () => letters.filter((l) => l.status === 'unlocked' && l.recipient === 'Addy').length,
    [letters]
  );

  const diaryEntries = useMemo(() => {
    const base = uid && cloudDiary && cloudDiary.length > 0 ? cloudDiary : localDiary;
    return [...base].sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [uid, cloudDiary, localDiary]);

  const memories = useMemo(() => {
    const base = uid && cloudMemories && cloudMemories.length > 0 ? cloudMemories : localMemories;
    return [...base].sort((a, b) => b.createdAtMs - a.createdAtMs);
  }, [uid, cloudMemories, localMemories]);

  const navigate = useCallback((next: RouteId, hash?: string) => {
    setRoute(next);
    window.requestAnimationFrame(() => {
      if (hash) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setIsPlayingMusic((prev) => {
      if (!prev) {
        const ok = ambientMusic.start();
        if (ok) showToast('Ambient twilight chime playing');
        return ok;
      } else {
        ambientMusic.stop();
        showToast('Ambient sound paused');
        return false;
      }
    });
  }, [showToast]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Connected to Between Us Cloud');
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to sign in right now.';
      setAuthError(msg);
    }
  }, [showToast]);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    showToast('Signed out of cloud sync');
  }, [showToast]);

  const isAllowedEmail = useCallback((email: string) => {
    const normalized = email.trim().toLowerCase();
    return ['jaindhruv1980@gmail.com', 'aditi68702sd@gmail.com'].includes(normalized);
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      setAuthError(null);
      if (!isAllowedEmail(email)) {
        setAuthError('This little universe belongs only to Dhruv and Addy.');
        return;
      }
      try {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } catch (error) {
        const msg = error instanceof Error ? error.message : 'Unable to sign in.';
        setAuthError(msg);
      }
    },
    [isAllowedEmail]
  );

  const registerWithEmail = useCallback(
    async (email: string, password: string) => {
      setAuthError(null);
      if (!isAllowedEmail(email)) {
        setAuthError('This little universe belongs only to Dhruv and Addy.');
        return;
      }
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await sendEmailVerification(cred.user);
        showToast('Verification email sent to your Gmail inbox');
      } catch (error) {
        const msg = error instanceof Error ? error.message : 'Unable to create account.';
        setAuthError(msg);
      }
    },
    [isAllowedEmail, showToast]
  );

  const resendVerificationEmail = useCallback(async () => {
    if (!auth.currentUser) return;
    setAuthError(null);
    try {
      await sendEmailVerification(auth.currentUser);
      showToast('Verification email resent to your Gmail inbox');
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to resend verification email.';
      setAuthError(msg);
    }
  }, [showToast]);

  const refreshVerification = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    const updated = auth.currentUser;
    setUser(updated ? ({ ...updated } as User) : null);
    if (updated?.emailVerified) {
      showToast('Gmail verified! Welcome in');
      return true;
    }
    setAuthError('Email not verified yet. Please click the link in your Gmail inbox.');
    return false;
  }, [showToast]);

  const resetPassword = useCallback(
    async (email: string) => {
      setAuthError(null);
      if (!isAllowedEmail(email)) {
        setAuthError('This little universe belongs only to Dhruv and Addy.');
        return;
      }
      try {
        await sendPasswordResetEmail(auth, email.trim());
        showToast('Password reset email sent to your Gmail inbox');
      } catch (error) {
        const msg = error instanceof Error ? error.message : 'Unable to send reset email.';
        setAuthError(msg);
      }
    },
    [isAllowedEmail, showToast]
  );

  const currentPerson: 'Dhruv' | 'Addy' =
    (user?.email || '').toLowerCase() === 'aditi68702sd@gmail.com' ? 'Addy' : 'Dhruv';

  const syncStarterDataToCloud = useCallback(async () => {
    if (!uid) return;
    setIsSyncingCloud(true);
    try {
      const batch = writeBatch(db);
      for (const letter of localLetters.slice(0, 5)) {
        const ref = doc(db, `universe/shared/letters`, letter.id);
        batch.set(ref, {
          ownerId: uid,
          title: letter.title.slice(0, 160),
          body: letter.body.slice(0, 10000),
          teaser: letter.teaser.slice(0, 300),
          status: letter.status,
          author: letter.author.slice(0, 60),
          writtenDateLabel: letter.writtenDateLabel.slice(0, 40),
          unlockDate: letter.unlockDate.slice(0, 20),
          unlockTime: letter.unlockTime.slice(0, 10),
          unlockAtMs: letter.unlockAtMs,
          sealIcon: letter.sealIcon,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const entry of localDiary.slice(0, 5)) {
        const ref = doc(db, `universe/shared/diaryEntries`, entry.id);
        batch.set(ref, {
          ownerId: uid,
          title: entry.title.slice(0, 160),
          body: entry.body.slice(0, 12000),
          mood: entry.mood,
          status: entry.status,
          dateLabel: entry.dateLabel.slice(0, 60),
          fullDateLabel: entry.fullDateLabel.slice(0, 80),
          revealDate: entry.revealDate.slice(0, 20),
          revealTime: entry.revealTime.slice(0, 10),
          statusLabel: entry.statusLabel.slice(0, 80),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const pin of localMemories.slice(0, 6)) {
        const ref = doc(db, `universe/shared/memories`, pin.id);
        batch.set(ref, {
          ownerId: uid,
          category: pin.category,
          categoryLabel: pin.categoryLabel.slice(0, 60),
          title: pin.title.slice(0, 140),
          summary: pin.summary.slice(0, 500),
          fullNote: pin.fullNote.slice(0, 3000),
          dateLabel: pin.dateLabel.slice(0, 40),
          kind: pin.kind,
          imageUrl: pin.imageUrl.slice(0, 1000),
          imageAlt: pin.imageAlt.slice(0, 200),
          tapeColor: pin.tapeColor,
          tilt: pin.tilt,
          pinnedBy: pin.pinnedBy.slice(0, 40),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      window.localStorage.setItem(`${STORAGE_KEYS.seededCloud}:${uid}`, '1');
      setHasSyncedStarterToCloud(true);
      showToast('Starter memories & letters synced to your cloud vault');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
    } finally {
      setIsSyncingCloud(false);
    }
  }, [uid, localLetters, localDiary, localMemories, showToast]);

  const createLetter = useCallback(
    async (input: NewLetterInput): Promise<LetterItem> => {
      const now = new Date();
      const id = createSafeId('letter');
      const title = input.title.trim().slice(0, 160) || 'Untitled letter';
      const body = input.body.trim().slice(0, 10000);
      const unlockAtMs = parseUnlockTimestamp(input.unlockDate, input.unlockTime);
      const effectiveStatus: LetterStatus =
        input.status === 'scheduled' && unlockAtMs <= Date.now() ? 'unlocked' : input.status;
      const authorName = input.author || 'Addy';
      const recipientName = input.recipient || 'Dhruv';
      const teaser =
        effectiveStatus === 'draft'
          ? `Only visible to ${authorName} until scheduled`
          : effectiveStatus === 'scheduled'
          ? "There's something waiting for you. Some words are meant to arrive at the right time."
          : `"${body.slice(0, 110)}${body.length > 110 ? '...' : ''}"`;

      const item: LetterItem = {
        id,
        ownerId: uid || 'local',
        title,
        body,
        teaser: teaser.slice(0, 300),
        status: effectiveStatus,
        author: authorName,
        recipient: recipientName,
        writtenDateLabel: formatShortDate(now),
        unlockDate: input.unlockDate.slice(0, 20),
        unlockTime: input.unlockTime.slice(0, 10),
        unlockAtMs,
        sealIcon: input.sealIcon || 'favorite',
        createdAtMs: now.getTime(),
        updatedAtMs: now.getTime(),
      };

      if (uid) {
        const path = `universe/shared/letters`;
        try {
          await setDoc(doc(db, path, id), {
            ownerId: uid,
            title: item.title,
            body: item.body,
            teaser: item.teaser,
            status: item.status,
            author: item.author,
            recipient: item.recipient,
            writtenDateLabel: item.writtenDateLabel,
            unlockDate: item.unlockDate,
            unlockTime: item.unlockTime,
            unlockAtMs: item.unlockAtMs,
            sealIcon: item.sealIcon,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          console.error('Firestore createLetter failed:', error);
          setLocalLetters((prev) => {
            const next = [item, ...prev];
            writeLocal(STORAGE_KEYS.letters, next);
            return next;
          });
          showToast('Saved locally — deploy firestore.rules for cloud sync');
          return item;
        }
      } else {
        setLocalLetters((prev) => {
          const next = [item, ...prev];
          writeLocal(STORAGE_KEYS.letters, next);
          return next;
        });
      }

      showToast(
        effectiveStatus === 'draft'
          ? 'Letter saved to AddyÃ¢â‚¬â„¢s drafts'
          : effectiveStatus === 'unlocked'
          ? 'Letter delivered to DhruvÃ¢â‚¬â„¢s Vault'
          : 'Letter sealed & scheduled in Time Vault'
      );
      return item;
    },
    [uid, showToast]
  );

  const promoteDraftLetter = useCallback(
    async (letterId: string) => {
      const target = letters.find((l) => l.id === letterId);
      if (!target) return;
      const unlockAtMs = parseUnlockTimestamp(target.unlockDate, target.unlockTime);
      const nextStatus: LetterStatus = unlockAtMs <= Date.now() ? 'unlocked' : 'scheduled';
      const nextTeaser =
        nextStatus === 'unlocked'
          ? `"${target.body.slice(0, 110)}${target.body.length > 110 ? '...' : ''}"`
          : "There's something waiting for you. Some words are meant to arrive at the right time.";

      if (uid && cloudLetters?.some((l) => l.id === letterId)) {
        const path = `universe/shared/letters/${letterId}`;
        try {
          await updateDoc(doc(db, `universe/shared/letters`, letterId), {
            status: nextStatus,
            teaser: nextTeaser,
            unlockAtMs,
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, path);
        }
      } else {
        setLocalLetters((prev) => {
          const next = prev.map((l) =>
            l.id === letterId ? { ...l, status: nextStatus, teaser: nextTeaser, unlockAtMs, updatedAtMs: Date.now() } : l
          );
          writeLocal(STORAGE_KEYS.letters, next);
          return next;
        });
      }
      showToast('Letter sealed and scheduled for Dhruv');
    },
    [letters, uid, cloudLetters, showToast]
  );

  const saveDiaryEntry = useCallback(
    async (input: SaveDiaryInput): Promise<DiaryEntryItem> => {
      const now = new Date();
      const id = input.id && /^[a-zA-Z0-9_-]+$/.test(input.id) ? input.id : createSafeId('diary');
      const existing = diaryEntries.find((e) => e.id === id);
      const title = input.title.trim().slice(0, 160) || 'Untitled diary page';
      const body = input.body.slice(0, 12000);
      const authorName = input.author || existing?.author || 'Addy';
      const recipientName = authorName === 'Addy' ? 'Dhruv' : 'Addy';
      const statusLabel =
        input.status === 'draft'
          ? `Private to ${authorName}`
          : input.status === 'shared'
          ? 'Shared & unlocked'
          : `Scheduled for ${recipientName} Ã‚Â· ${formatInputDateOnly(input.revealDate)}`;

      const entry: DiaryEntryItem = {
        id,
        ownerId: uid || 'local',
        title,
        body,
        mood: input.mood,
        status: input.status,
        author: authorName,
        dateLabel: existing?.dateLabel || formatDateTimeLabel(now),
        fullDateLabel: existing?.fullDateLabel || formatFullDateLabel(now),
        revealDate: input.revealDate.slice(0, 20),
        revealTime: input.revealTime.slice(0, 10),
        statusLabel: statusLabel.slice(0, 80),
        createdAtMs: existing?.createdAtMs || now.getTime(),
        updatedAtMs: now.getTime(),
      };

      if (uid) {
        const path = `universe/shared/diaryEntries`;
        const isUpdate = Boolean(cloudDiary?.some((d) => d.id === id));
        try {
          if (isUpdate) {
            await updateDoc(doc(db, path, id), {
              title: entry.title,
              body: entry.body,
              mood: entry.mood,
              status: entry.status,
              revealDate: entry.revealDate,
              revealTime: entry.revealTime,
              statusLabel: entry.statusLabel,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(doc(db, path, id), {
              ownerId: uid,
              title: entry.title,
              body: entry.body,
              mood: entry.mood,
              status: entry.status,
              dateLabel: entry.dateLabel,
              fullDateLabel: entry.fullDateLabel,
              revealDate: entry.revealDate,
              revealTime: entry.revealTime,
              statusLabel: entry.statusLabel,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (error) {
          handleFirestoreError(
            error,
            isUpdate ? OperationType.UPDATE : OperationType.CREATE,
            `${path}/${id}`
          );
        }
      } else {
        setLocalDiary((prev) => {
          const exists = prev.some((d) => d.id === id);
          const next = exists ? prev.map((d) => (d.id === id ? entry : d)) : [entry, ...prev];
          writeLocal(STORAGE_KEYS.diary, next);
          return next;
        });
      }

      showToast(
        input.status === 'draft'
          ? 'Saved privately in AddyÃ¢â‚¬â„¢s journal'
          : 'Page sealed & scheduled for Dhruv'
      );
      return entry;
    },
    [diaryEntries, uid, cloudDiary, showToast]
  );

  const deleteDiaryEntry = useCallback(
    async (entryId: string) => {
      if (uid && cloudDiary?.some((d) => d.id === entryId)) {
        const path = `universe/shared/diaryEntries/${entryId}`;
        try {
          await deleteDoc(doc(db, `universe/shared/diaryEntries`, entryId));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, path);
        }
      } else {
        setLocalDiary((prev) => {
          const next = prev.filter((d) => d.id !== entryId);
          writeLocal(STORAGE_KEYS.diary, next);
          return next;
        });
      }
      showToast('Diary page removed');
    },
    [uid, cloudDiary, showToast]
  );

  const createMemoryPin = useCallback(
    async (input: NewMemoryInput): Promise<MemoryPinItem> => {
      const now = new Date();
      const id = createSafeId('mem');
      const item: MemoryPinItem = {
        id,
        ownerId: uid || 'local',
        category: input.category,
        categoryLabel: CATEGORY_LABELS[input.category],
        title: input.title.trim().slice(0, 140) || 'A sweet little moment',
        summary: input.summary.trim().slice(0, 500),
        fullNote: input.fullNote.trim().slice(0, 3000),
        dateLabel: formatShortDate(now),
        kind: input.kind,
        imageUrl: (input.imageUrl || '').trim().slice(0, 1000),
        imageAlt: input.title.trim().slice(0, 200),
        tapeColor: input.tapeColor,
        tilt: Math.random() > 0.5 ? 'right' : 'left',
        pinnedBy: (input.pinnedBy || 'Addy').slice(0, 40),
        createdAtMs: now.getTime(),
        updatedAtMs: now.getTime(),
      };

      if (uid) {
        const path = `universe/shared/memories`;
        try {
          await setDoc(doc(db, path, id), {
            ownerId: uid,
            category: item.category,
            categoryLabel: item.categoryLabel,
            title: item.title,
            summary: item.summary,
            fullNote: item.fullNote,
            dateLabel: item.dateLabel,
            kind: item.kind,
            imageUrl: item.imageUrl,
            imageAlt: item.imageAlt,
            tapeColor: item.tapeColor,
            tilt: item.tilt,
            pinnedBy: item.pinnedBy,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, `${path}/${id}`);
        }
      } else {
        setLocalMemories((prev) => {
          const next = [item, ...prev];
          writeLocal(STORAGE_KEYS.memories, next);
          return next;
        });
      }

      showToast('Pinned to Little Things corkboard');
      return item;
    },
    [uid, showToast]
  );

  const deleteMemoryPin = useCallback(
    async (memoryId: string) => {
      if (uid && cloudMemories?.some((m) => m.id === memoryId)) {
        const path = `universe/shared/memories/${memoryId}`;
        try {
          await deleteDoc(doc(db, `universe/shared/memories`, memoryId));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, path);
        }
      } else {
        setLocalMemories((prev) => {
          const next = prev.filter((m) => m.id !== memoryId);
          writeLocal(STORAGE_KEYS.memories, next);
          return next;
        });
      }
      showToast('Unpinned from corkboard');
    },
    [uid, cloudMemories, showToast]
  );

  const requestMutualDelete = useCallback(
    async (kind: 'letters' | 'diaryEntries' | 'memories', id: string) => {
      const list = kind === 'letters' ? letters : kind === 'diaryEntries' ? diaryEntries : memories;
      const item = list.find((x) => x.id === id);
      if (!item) return;

      const existingApprovals = item.deleteApprovals || [];
      if (existingApprovals.includes(currentPerson)) {
        const partner = currentPerson === 'Dhruv' ? 'Addy' : 'Dhruv';
        showToast(`Already confirmed — waiting for ${partner} to click Yes`);
        return;
      }

      const nextApprovals: ('Dhruv' | 'Addy')[] = [...existingApprovals, currentPerson];
      const bothApproved = nextApprovals.includes('Dhruv') && nextApprovals.includes('Addy');

      if (uid) {
        const ref = doc(db, `universe/shared/${kind}`, id);
        if (bothApproved) {
          await deleteDoc(ref);
          showToast('Deleted by mutual agreement');
        } else {
          await updateDoc(ref, {
            deleteApprovals: nextApprovals,
            updatedAt: serverTimestamp(),
          });
          const partner = currentPerson === 'Dhruv' ? 'Addy' : 'Dhruv';
          showToast(`Delete requested — waiting for ${partner} to click Yes`);
        }
      } else {
        const updateLocal = <T extends { id: string; deleteApprovals?: ('Dhruv' | 'Addy')[] }>(
          setter: React.Dispatch<React.SetStateAction<T[]>>,
          key: string
        ) => {
          setter((prev) => {
            const next = bothApproved
              ? prev.filter((x) => x.id !== id)
              : prev.map((x) => (x.id === id ? { ...x, deleteApprovals: nextApprovals } : x));
            writeLocal(key, next);
            return next;
          });
        };
        if (kind === 'letters') updateLocal(setLocalLetters, STORAGE_KEYS.letters);
        else if (kind === 'diaryEntries') updateLocal(setLocalDiary, STORAGE_KEYS.diary);
        else updateLocal(setLocalMemories, STORAGE_KEYS.memories);

        if (bothApproved) {
          showToast('Deleted by mutual agreement');
        } else {
          const partner = currentPerson === 'Dhruv' ? 'Addy' : 'Dhruv';
          showToast(`Delete requested — waiting for ${partner} to click Yes`);
        }
      }
    },
    [letters, diaryEntries, memories, currentPerson, uid, showToast]
  );

  const value: UniverseContextValue = {
    route,
    navigate,
    user,
    currentPerson,
    authReady,
    authError,
    isSyncingCloud,
    hasSyncedStarterToCloud,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
    resendVerificationEmail,
    refreshVerification,
    resetPassword,
    signOutUser,
    syncStarterDataToCloud,
    syncModalOpen,
    setSyncModalOpen,
    isPlayingMusic,
    toggleMusic,
    nowMs,
    letters,
    unlockedLettersCount,
    unlockedLettersForAddyCount,
    diaryEntries,
    memories,
    toastMessage,
    showToast,
    createLetter,
    promoteDraftLetter,
    saveDiaryEntry,
    deleteDiaryEntry,
    createMemoryPin,
    deleteMemoryPin,
    requestMutualDelete,
  };

  return <UniverseContext.Provider value={value}>{children}</UniverseContext.Provider>;
};

export function useUniverse(): UniverseContextValue {
  const ctx = useContext(UniverseContext);
  if (!ctx) throw new Error('useUniverse must be used inside UniverseProvider');
  return ctx;
}


