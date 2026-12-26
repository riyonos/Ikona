import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import type { Bi, SaintEntry } from '../data/types';
import { todayJdn } from '../engine/dates';
import type { FastInfo } from '../engine/fasting';
import type { MoonInfo } from '../engine/moon';
import { localizeBi, type AppScript } from '../i18n/transliterate';
import { syncLocalNotifications } from '../services/NotificationService';
import { syncNativeThemePreference, syncWidgetData } from '../services/WidgetBridge';
import { DARK_THEME, LIGHT_THEME, type ThemeColors, type ThemeMode, type ThemePreference } from '../theme/theme';

export interface TaggedSlavaGuest {
  id: string;
  contactName: string;
  saintId: string;
  note?: string;
}

export interface SlavaChecklistState {
  zito: boolean;
  kolac: boolean;
  sveca: boolean;
  tamjan: boolean;
  vino: boolean;
  spisak: boolean;
}

export type MorningBriefingFilter = 'EVERY_DAY' | 'CRVENA_AND_FASTS' | 'MAJOR_ONLY';

export interface NotificationSettings {
  morningEnabled: boolean;
  morningHour: number;
  morningMinute: number;
  morningFilter: MorningBriefingFilter;
  eveningPrepEnabled: boolean;
  eveningHour: number;
  eveningMinute: number;
  suppressTrapaveSedmice: boolean;
  slavaAndZadusniceAlerts: boolean;
}

interface PersistedState {
  hasCompletedOnboarding: boolean;
  script: AppScript;
  themeMode: ThemeMode;
  themePreference: ThemePreference;
  mySlavaId: string;
  myNameDayId: string;
  checklist: SlavaChecklistState;
  checklistCycleJdn?: number;
  taggedSlave: TaggedSlavaGuest[];
  bookmarkedPrayers: string[];
  savedEvents: string[];
  readerFontSize: number;
  readerWarmContrast: boolean;
  notifications: NotificationSettings;
}

const STORAGE_KEY = '@ikona/state/v1';

const DEFAULT_STATE: PersistedState = {
  hasCompletedOnboarding: false,
  script: 'en',
  themeMode: 'dark',
  themePreference: 'system',
  mySlavaId: '',
  myNameDayId: '',
  checklist: {
    zito: false,
    kolac: false,
    sveca: false,
    tamjan: false,
    vino: false,
    spisak: false,
  },
  taggedSlave: [],
  bookmarkedPrayers: [],
  savedEvents: [],
  readerFontSize: 20,
  readerWarmContrast: false,
  notifications: {
    morningEnabled: true,
    morningHour: 7,
    morningMinute: 30,
    morningFilter: 'CRVENA_AND_FASTS',
    eveningPrepEnabled: true,
    eveningHour: 20,
    eveningMinute: 0,
    suppressTrapaveSedmice: true,
    slavaAndZadusniceAlerts: true,
  },
};

export interface FastingSheetPayload {
  jdn: number;
  fast: FastInfo;
}

interface AppContextValue extends PersistedState {
  theme: ThemeColors;
  selectedJdn: number;
  setSelectedJdn: (jdn: number) => void;
  detailDayJdn: number | null;
  openDayDetail: (jdn: number) => void;
  closeDayDetail: () => void;
  setScript: (script: AppScript) => void;
  cycleScript: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  setThemePreference: (pref: ThemePreference) => void;
  toggleThemeMode: () => void;
  completeOnboarding: () => void;
  t: (bi: Bi) => string;
  setMySlavaId: (saintId: string) => void;
  setMyNameDayId: (saintId: string) => void;
  toggleChecklistItem: (key: keyof SlavaChecklistState) => void;
  syncChecklistCycle: (nextSlavaJdn: number) => void;
  addTaggedSlava: (contactName: string, saintId: string, note?: string) => void;
  removeTaggedSlava: (id: string) => void;
  toggleBookmarkPrayer: (prayerId: string) => void;
  toggleSavedEvent: (eventId: string) => void;
  setReaderFontSize: (size: number) => void;
  setReaderWarmContrast: (warm: boolean) => void;
  updateNotifications: (patch: Partial<NotificationSettings>) => void;
  activeFastingSheet: FastingSheetPayload | null;
  openFastingSheet: (payload: FastingSheetPayload) => void;
  closeFastingSheet: () => void;
  activeTone: number | null;
  toneSheetOpen: boolean;
  openToneSheet: (tone: number | null) => void;
  closeToneSheet: () => void;
  activeMoon: MoonInfo | null;
  moonSheetOpen: boolean;
  openMoonSheet: (moon: MoonInfo) => void;
  closeMoonSheet: () => void;
  profileOpen: boolean;
  openProfile: () => void;
  closeProfile: () => void;
  selectedSaintDetail: { saint: SaintEntry; jdn: number } | null;
  openSaintDetail: (saint: SaintEntry, jdn?: number) => void;
  closeSaintDetail: () => void;
  isHydrated: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [selectedJdn, setSelectedJdn] = useState<number>(() => todayJdn());
  const [detailDayJdn, setDetailDayJdn] = useState<number | null>(null);
  const [activeFastingSheet, setActiveFastingSheet] = useState<FastingSheetPayload | null>(null);
  const [toneSheetOpen, setToneSheetOpen] = useState<boolean>(false);
  const [activeTone, setActiveTone] = useState<number | null>(null);
  const [moonSheetOpen, setMoonSheetOpen] = useState<boolean>(false);
  const [activeMoon, setActiveMoon] = useState<MoonInfo | null>(null);
  const [profileOpen, setProfileOpen] = useState<boolean>(false);
  const [selectedSaintDetail, setSelectedSaintDetail] = useState<{ saint: SaintEntry; jdn: number } | null>(null);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          setState((prev) => ({
            ...prev,
            ...parsed,
            themePreference: (parsed.themePreference ?? (parsed.themeMode ? (parsed.themeMode === 'light' ? 'light' : 'dark') : 'system')) as ThemePreference,
            checklist: { ...prev.checklist, ...(parsed.checklist ?? {}) },
            notifications: { ...prev.notifications, ...(parsed.notifications ?? {}) },
          }));
        }
      })
      .catch(() => {})
      .finally(() => {
        setIsHydrated(true);
      });
  }, []);

  const persist = useCallback((updater: (prev: PersistedState) => PersistedState) => {
    setState((prev) => {
      const next = updater(prev);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const setScript = useCallback((script: AppScript) => persist((p) => ({ ...p, script })), [persist]);
  const cycleScript = useCallback(() => {
    persist((p) => ({
      ...p,
      script: p.script === 'sr-Cyrl' ? 'sr-Latn' : p.script === 'sr-Latn' ? 'en' : 'sr-Cyrl',
    }));
  }, [persist]);

  const setThemePreference = useCallback(
    (themePreference: ThemePreference) => persist((p) => ({ ...p, themePreference })),
    [persist],
  );
  const setThemeMode = useCallback(
    (themeMode: ThemeMode) => persist((p) => ({ ...p, themeMode, themePreference: themeMode })),
    [persist],
  );
  const toggleThemeMode = useCallback(
    () =>
      persist((p) => {
        const next: ThemePreference = p.themePreference === 'dark' ? 'light' : 'dark';
        return { ...p, themeMode: next, themePreference: next };
      }),
    [persist],
  );

  const completeOnboarding = useCallback(() => {
    persist((p) => {
      const next = { ...p, hasCompletedOnboarding: true };
      syncLocalNotifications(next.notifications, next.script, next.mySlavaId, next.myNameDayId, next.taggedSlave).catch(
        () => {},
      );
      return next;
    });
  }, [persist]);

  const t = useCallback((bi: Bi) => localizeBi(bi, state.script), [state.script]);

  const setMySlavaId = useCallback(
    (mySlavaId: string) =>
      persist((p) => {
        const next = { ...p, mySlavaId };
        if (next.hasCompletedOnboarding) {
          syncLocalNotifications(next.notifications, next.script, next.mySlavaId, next.myNameDayId, next.taggedSlave).catch(
            () => {},
          );
        }
        return next;
      }),
    [persist],
  );

  const setMyNameDayId = useCallback(
    (myNameDayId: string) =>
      persist((p) => {
        const next = { ...p, myNameDayId };
        if (next.hasCompletedOnboarding) {
          syncLocalNotifications(next.notifications, next.script, next.mySlavaId, next.myNameDayId, next.taggedSlave).catch(
            () => {},
          );
        }
        return next;
      }),
    [persist],
  );

  const toggleChecklistItem = useCallback(
    (key: keyof SlavaChecklistState) =>
      persist((p) => ({ ...p, checklist: { ...p.checklist, [key]: !p.checklist[key] } })),
    [persist],
  );

  // Automatically resets the Slava prep checklist once the tracked Slava date has passed
  const syncChecklistCycle = useCallback(
    (nextSlavaJdn: number) =>
      persist((p) => {
        if (p.checklistCycleJdn === nextSlavaJdn) return p;
        const shouldReset =
          typeof p.checklistCycleJdn === 'number' && p.checklistCycleJdn < nextSlavaJdn;
        return {
          ...p,
          checklistCycleJdn: nextSlavaJdn,
          checklist: shouldReset
            ? {
                zito: false,
                kolac: false,
                sveca: false,
                tamjan: false,
                vino: false,
                spisak: false,
              }
            : p.checklist,
        };
      }),
    [persist],
  );

  const addTaggedSlava = useCallback(
    (contactName: string, saintId: string, note?: string) => {
      const trimmed = contactName.trim();
      if (!trimmed) return;
      persist((p) => ({
        ...p,
        taggedSlave: [
          ...p.taggedSlave,
          { id: `tag-${Date.now()}`, contactName: trimmed, saintId, note: note?.trim() },
        ],
      }));
    },
    [persist],
  );

  const removeTaggedSlava = useCallback(
    (id: string) => persist((p) => ({ ...p, taggedSlave: p.taggedSlave.filter((item) => item.id !== id) })),
    [persist],
  );

  const toggleBookmarkPrayer = useCallback(
    (prayerId: string) =>
      persist((p) => ({
        ...p,
        bookmarkedPrayers: p.bookmarkedPrayers.includes(prayerId)
          ? p.bookmarkedPrayers.filter((id) => id !== prayerId)
          : [...p.bookmarkedPrayers, prayerId],
      })),
    [persist],
  );

  const toggleSavedEvent = useCallback(
    (eventId: string) =>
      persist((p) => {
        const current = p.savedEvents ?? [];
        const exists = current.includes(eventId);
        return {
          ...p,
          savedEvents: exists
            ? current.filter((id) => id !== eventId)
            : [...current, eventId],
        };
      }),
    [persist],
  );

  const setReaderFontSize = useCallback(
    (size: number) => persist((p) => ({ ...p, readerFontSize: Math.min(28, Math.max(15, size)) })),
    [persist],
  );

  const setReaderWarmContrast = useCallback(
    (readerWarmContrast: boolean) => persist((p) => ({ ...p, readerWarmContrast })),
    [persist],
  );

  const updateNotifications = useCallback(
    (patch: Partial<NotificationSettings>) =>
      persist((p) => {
        const next = { ...p, notifications: { ...p.notifications, ...patch } };
        if (next.hasCompletedOnboarding) {
          syncLocalNotifications(next.notifications, next.script, next.mySlavaId, next.myNameDayId, next.taggedSlave).catch(
            () => {},
          );
        }
        return next;
      }),
    [persist],
  );

  const openFastingSheet = useCallback((payload: FastingSheetPayload) => setActiveFastingSheet(payload), []);
  const closeFastingSheet = useCallback(() => setActiveFastingSheet(null), []);
  const openToneSheet = useCallback((tone: number | null) => {
    setActiveTone(tone);
    setToneSheetOpen(true);
  }, []);
  const closeToneSheet = useCallback(() => {
    setToneSheetOpen(false);
    setActiveTone(null);
  }, []);
  const openMoonSheet = useCallback((moon: MoonInfo) => {
    setActiveMoon(moon);
    setMoonSheetOpen(true);
  }, []);
  const closeMoonSheet = useCallback(() => {
    setMoonSheetOpen(false);
    setActiveMoon(null);
  }, []);
  const openProfile = useCallback(() => setProfileOpen(true), []);
  const closeProfile = useCallback(() => setProfileOpen(false), []);
  const openDayDetail = useCallback((jdn: number) => setDetailDayJdn(jdn), []);
  const closeDayDetail = useCallback(() => setDetailDayJdn(null), []);
  const openSaintDetail = useCallback((saint: SaintEntry, jdn?: number) => {
    setSelectedSaintDetail({ saint, jdn: jdn ?? todayJdn() });
  }, []);
  const closeSaintDetail = useCallback(() => setSelectedSaintDetail(null), []);

  const systemScheme = useColorScheme();
  const activeThemeMode: ThemeMode =
    state.themePreference === 'system'
      ? (systemScheme === 'light' ? 'light' : 'dark')
      : state.themePreference;

  const theme = activeThemeMode === 'light' ? LIGHT_THEME : DARK_THEME;

  // Synchronize native Android widgets & native splash screen night mode
  useEffect(() => {
    syncWidgetData(state.script, activeThemeMode).catch(() => {});
  }, [state.script, activeThemeMode]);

  useEffect(() => {
    if (isHydrated) {
      syncNativeThemePreference(state.themePreference);
    }
  }, [isHydrated, state.themePreference]);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      theme,
      themeMode: activeThemeMode,
      selectedJdn,
      setSelectedJdn,
      detailDayJdn,
      openDayDetail,
      closeDayDetail,
      selectedSaintDetail,
      openSaintDetail,
      closeSaintDetail,
      setScript,
      cycleScript,
      setThemeMode,
      setThemePreference,
      toggleThemeMode,
      completeOnboarding,
      t,
      setMySlavaId,
      setMyNameDayId,
      toggleChecklistItem,
      syncChecklistCycle,
      addTaggedSlava,
      removeTaggedSlava,
      toggleBookmarkPrayer,
      toggleSavedEvent,
      setReaderFontSize,
      setReaderWarmContrast,
      updateNotifications,
      activeFastingSheet,
      openFastingSheet,
      closeFastingSheet,
      activeTone,
      toneSheetOpen,
      openToneSheet,
      closeToneSheet,
      activeMoon,
      moonSheetOpen,
      openMoonSheet,
      closeMoonSheet,
      profileOpen,
      openProfile,
      closeProfile,
      isHydrated,
    }),
    [
      state,
      theme,
      isHydrated,
      selectedJdn,
      detailDayJdn,
      openDayDetail,
      closeDayDetail,
      selectedSaintDetail,
      openSaintDetail,
      closeSaintDetail,
      setScript,
      cycleScript,
      activeThemeMode,
      setThemeMode,
      setThemePreference,
      toggleThemeMode,
      completeOnboarding,
      t,
      setMySlavaId,
      setMyNameDayId,
      toggleChecklistItem,
      syncChecklistCycle,
      addTaggedSlava,
      removeTaggedSlava,
      toggleBookmarkPrayer,
      toggleSavedEvent,
      setReaderFontSize,
      setReaderWarmContrast,
      updateNotifications,
      activeFastingSheet,
      openFastingSheet,
      closeFastingSheet,
      activeTone,
      toneSheetOpen,
      openToneSheet,
      closeToneSheet,
      activeMoon,
      moonSheetOpen,
      openMoonSheet,
      closeMoonSheet,
      profileOpen,
      openProfile,
      closeProfile,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
