import { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import { AGE_PROFILE_DEFAULTS } from '@/data/teen-age-defaults';

export interface TeenProfile {
  name: string;
  age: number; // 14..20
  location: string; // e.g. "Brisbane, QLD"
  jobType: 'casual_retail' | 'casual_fast_food' | 'casual_hospitality' | 'part_time' | 'apprentice' | 'none';
  hourlyRate: number; // effective junior rate: $13.90 for 15yo casual (40% x $27.81 adult base x 1.25)
  hoursPerWeek: number; // e.g. 8 for 15yo, 12 for 16yo
  claimsTaxFreeThreshold: boolean; // default true
  hasSuperFund: boolean;
  superFundName: string;
  savingsGoalName: string;
  savingsGoalTarget: number;
  currentSavings: number;
  weeklyBoardPaid: number;
  phoneContractMonthly: number;
  hasPartTimeJob: boolean;
  weeklyHours: number;
}

export const DEFAULT_LOCATION = 'Brisbane, QLD';

export const AU_LOCATIONS: string[] = [
  'Brisbane, QLD',
  'Sydney, NSW',
  'Melbourne, VIC',
  'Gold Coast, QLD',
  'Sunshine Coast, QLD',
  'Adelaide, SA',
  'Perth, WA',
  'Hobart, TAS',
  'Canberra, ACT',
  'Darwin, NT',
  'Townsville, QLD',
  'Toowoomba, QLD',
];

const DEFAULT_PROFILE: TeenProfile = {
  name: 'Issy',
  age: 15,
  location: DEFAULT_LOCATION,
  jobType: 'casual_retail',
  hourlyRate: 13.90,
  hoursPerWeek: 8,
  claimsTaxFreeThreshold: true,
  hasSuperFund: true,
  superFundName: 'AustralianSuper (Default MySuper)',
  savingsGoalName: 'First Phone & Savings',
  savingsGoalTarget: 1200,
  currentSavings: 350,
  weeklyBoardPaid: 0,
  phoneContractMonthly: 35,
  hasPartTimeJob: true,
  weeklyHours: 8,
};

interface TeenProfileContextType {
  profile: TeenProfile;
  updateProfile: (updates: Partial<TeenProfile>) => void;
  applyAgePreset: (age: number) => void;
  resetProfile: () => void;
  weeklyGrossIncome: number;
  annualGrossIncome: number;
  estimatedTaxWithheldWeekly: number;
  weeklyNetPay: number;
  superEligible: boolean;
  weeklySuperContribution: number;
}

let memoryProfile: TeenProfile = DEFAULT_PROFILE;
let lastRawProfile: string | null = null;

function readStoredProfile(saved: string | null): TeenProfile {
  if (!saved) return DEFAULT_PROFILE;
  try {
    const parsed = JSON.parse(saved) as Partial<TeenProfile>;
    const merged: TeenProfile = { ...DEFAULT_PROFILE, ...parsed };
    if (parsed.hoursPerWeek !== undefined && parsed.weeklyHours === undefined) {
      merged.weeklyHours = parsed.hoursPerWeek;
    } else if (parsed.weeklyHours !== undefined && parsed.hoursPerWeek === undefined) {
      merged.hoursPerWeek = parsed.weeklyHours;
    }
    return merged;
  } catch {
    return DEFAULT_PROFILE;
  }
}

if (typeof window !== 'undefined') {
  try {
    lastRawProfile = window.localStorage.getItem('aus_teen_profile');
    memoryProfile = readStoredProfile(lastRawProfile);
  } catch {}
}

const subscribers = new Set<() => void>();

function subscribe(callback: () => void) {
  subscribers.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === 'aus_teen_profile' || e.key === null) {
      getClientSnapshot();
      callback();
    }
  };
  const handleCustom = () => {
    getClientSnapshot();
    callback();
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
    window.addEventListener('aus:profile-change', handleCustom);
  }
  return () => {
    subscribers.delete(callback);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('aus:profile-change', handleCustom);
    }
  };
}

function getClientSnapshot(): TeenProfile {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem('aus_teen_profile');
      if (raw !== lastRawProfile) {
        lastRawProfile = raw;
        memoryProfile = readStoredProfile(raw);
      }
    } catch {}
  }
  return memoryProfile;
}

function notifySubscribers() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('aus:profile-change', { detail: memoryProfile }));
  } else {
    for (const sub of subscribers) {
      try {
        sub();
      } catch {
        // ignore
      }
    }
  }
}

export function updateStoredProfile(updates: Partial<TeenProfile>): TeenProfile {
  const synchronized: Partial<TeenProfile> = { ...updates };
  if (updates.hoursPerWeek !== undefined && updates.weeklyHours === undefined) {
    synchronized.weeklyHours = updates.hoursPerWeek;
  } else if (updates.weeklyHours !== undefined && updates.hoursPerWeek === undefined) {
    synchronized.hoursPerWeek = updates.weeklyHours;
  }
  const current = typeof window !== 'undefined' ? getClientSnapshot() : memoryProfile;
  memoryProfile = { ...current, ...synchronized };
  const serialized = JSON.stringify(memoryProfile);
  lastRawProfile = serialized;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('aus_teen_profile', serialized);
    } catch {
      // ignore
    }
    notifySubscribers();
  }
  return memoryProfile;
}

export function resetStoredProfile(): TeenProfile {
  memoryProfile = { ...DEFAULT_PROFILE };
  lastRawProfile = null;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem('aus_teen_profile');
    } catch {
      // ignore
    }
    notifySubscribers();
  }
  return memoryProfile;
}

export function applyStoredAgePreset(targetAge: number): TeenProfile {
  const preset = AGE_PROFILE_DEFAULTS[targetAge] || AGE_PROFILE_DEFAULTS[15];
  return updateStoredProfile({
    age: preset.age,
    hourlyRate: preset.hourlyRate,
    hoursPerWeek: preset.hoursPerWeek,
    claimsTaxFreeThreshold: preset.claimsTaxFreeThreshold,
    savingsGoalName: preset.savingsGoalName,
    savingsGoalTarget: preset.savingsGoalTarget,
    currentSavings: preset.currentSavings,
    hasPartTimeJob: true,
    weeklyHours: preset.hoursPerWeek,
  });
}

function computeDerived(profile: TeenProfile) {
  const weeklyGrossIncome = profile.hourlyRate * profile.hoursPerWeek;
  const annualGrossIncome = weeklyGrossIncome * 52;

  let estimatedTaxWithheldWeekly = 0;
  if (!profile.claimsTaxFreeThreshold) {
    estimatedTaxWithheldWeekly = weeklyGrossIncome * 0.15;
  } else if (weeklyGrossIncome > 350) {
    const taxableWeeklyExcess = weeklyGrossIncome - 350;
    estimatedTaxWithheldWeekly = taxableWeeklyExcess * 0.15;
  }

  const weeklyNetPay = Math.max(0, weeklyGrossIncome - estimatedTaxWithheldWeekly);
  const superEligible = profile.age >= 18 || profile.hoursPerWeek > 30;
  const superRate = 0.12;
  const weeklySuperContribution = superEligible ? weeklyGrossIncome * superRate : 0;

  return {
    weeklyGrossIncome,
    annualGrossIncome,
    estimatedTaxWithheldWeekly,
    weeklyNetPay,
    superEligible,
    weeklySuperContribution,
  };
}

const TeenProfileContext = createContext<TeenProfileContextType | undefined>(undefined);

export function TeenProfileProvider({ children }: { children: React.ReactNode }) {
  const profile = useSyncExternalStore(subscribe, getClientSnapshot, () => DEFAULT_PROFILE);

  const updateProfile = useCallback((updates: Partial<TeenProfile>) => {
    updateStoredProfile(updates);
  }, []);

  const applyAgePreset = useCallback((targetAge: number) => {
    applyStoredAgePreset(targetAge);
  }, []);

  const resetProfile = useCallback(() => {
    resetStoredProfile();
  }, []);

  const derived = computeDerived(profile);

  return (
    <TeenProfileContext.Provider
      value={{
        profile,
        updateProfile,
        applyAgePreset,
        resetProfile,
        ...derived,
      }}
    >
      {children}
    </TeenProfileContext.Provider>
  );
}

export function useTeenProfile(): TeenProfileContextType {
  const ctx = useContext(TeenProfileContext);
  const syncedProfile = useSyncExternalStore(subscribe, getClientSnapshot, () => DEFAULT_PROFILE);

  if (ctx) return ctx;

  const derived = computeDerived(syncedProfile);
  return {
    profile: syncedProfile,
    updateProfile: updateStoredProfile,
    applyAgePreset: applyStoredAgePreset,
    resetProfile: resetStoredProfile,
    ...derived,
  };
}
