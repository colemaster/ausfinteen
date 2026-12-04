import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from 'react';

export interface PortfolioData {
  // Income & Tax
  grossSalary: number;
  margTax: number;
  // Cash & Savings
  savingsBalance: number;
  monthlySavingsContrib: number;
  // Property & Mortgage
  propertyValue: number;
  mortgageBalance: number;
  mortgageRate: number;
  mortgageYearsRemaining: number;
  // Investments (ETF / shares)
  etfValue: number;
  monthlyEtfContrib: number;
  etfReturn: number;
  // Superannuation
  superBalance: number;
  monthlySuperContrib: number;
  // Living expenses — itemised (monthly $)
  expRent: number;
  expGroceries: number;
  expDining: number;
  expUtilities: number;
  expInternet: number;
  expTransport: number;
  expHealth: number;
  expInsurance: number;
  expEntertainment: number;
  expClothing: number;
  expEducation: number;
  expChildcare: number;
  expTravel: number;
  expGym: number;
  expHomeMaint: number;
  expPets: number;
  expMisc: number;
}

export const PORTFOLIO_EMPTY: PortfolioData = {
  grossSalary: 0, margTax: 0,
  savingsBalance: 0, monthlySavingsContrib: 0,
  propertyValue: 0, mortgageBalance: 0, mortgageRate: 0, mortgageYearsRemaining: 0,
  etfValue: 0, monthlyEtfContrib: 0, etfReturn: 0,
  superBalance: 0, monthlySuperContrib: 0,
  expRent: 0, expGroceries: 0, expDining: 0, expUtilities: 0,
  expInternet: 0, expTransport: 0, expHealth: 0, expInsurance: 0,
  expEntertainment: 0, expClothing: 0, expEducation: 0, expChildcare: 0,
  expTravel: 0, expGym: 0, expHomeMaint: 0, expPets: 0, expMisc: 0,
};

const PORTFOLIO_STORAGE_KEY = 'aus_portfolio_data';
const PORTFOLIO_CHANGE_EVENT = 'aus:portfolio-change';

let memoryPortfolio: PortfolioData = PORTFOLIO_EMPTY;
let lastRawPortfolio: string | null = null;
const subscribers = new Set<() => void>();

function readStoredPortfolio(raw: string | null): PortfolioData {
  if (!raw) return PORTFOLIO_EMPTY;
  try {
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return { ...PORTFOLIO_EMPTY, ...parsed };
  } catch {
    return PORTFOLIO_EMPTY;
  }
}

export function getStoredPortfolio(): PortfolioData {
  if (typeof window === 'undefined') return PORTFOLIO_EMPTY;
  try {
    return readStoredPortfolio(window.localStorage.getItem(PORTFOLIO_STORAGE_KEY));
  } catch {
    return PORTFOLIO_EMPTY;
  }
}

if (typeof window !== 'undefined') {
  try {
    lastRawPortfolio = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    memoryPortfolio = readStoredPortfolio(lastRawPortfolio);
  } catch {}
}

function subscribe(callback: () => void): () => void {
  subscribers.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === PORTFOLIO_STORAGE_KEY || e.key === null) {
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
    window.addEventListener(PORTFOLIO_CHANGE_EVENT, handleCustom);
  }
  return () => {
    subscribers.delete(callback);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(PORTFOLIO_CHANGE_EVENT, handleCustom);
    }
  };
}

function getClientSnapshot(): PortfolioData {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
      if (raw !== lastRawPortfolio) {
        lastRawPortfolio = raw;
        memoryPortfolio = readStoredPortfolio(raw);
      }
    } catch {}
  }
  return memoryPortfolio;
}

export function updateStoredPortfolio(updates: Partial<PortfolioData>): PortfolioData {
  const current = typeof window !== 'undefined' ? getClientSnapshot() : memoryPortfolio;
  const next: PortfolioData = { ...current, ...updates };
  const serialized = JSON.stringify(next);
  memoryPortfolio = next;
  lastRawPortfolio = serialized;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota errors
    }
    // Dispatches synchronously to all active subscribers via handleCustom
    window.dispatchEvent(new CustomEvent(PORTFOLIO_CHANGE_EVENT, { detail: next }));
  } else {
    subscribers.forEach(cb => cb());
  }
  return next;
}

export function resetStoredPortfolio(): PortfolioData {
  memoryPortfolio = PORTFOLIO_EMPTY;
  lastRawPortfolio = null;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
    } catch {}
    window.dispatchEvent(new CustomEvent(PORTFOLIO_CHANGE_EVENT, { detail: PORTFOLIO_EMPTY }));
  } else {
    subscribers.forEach(cb => cb());
  }
  return PORTFOLIO_EMPTY;
}

export function totalAnnualExpenses(p: PortfolioData): number {
  return (
    p.expRent + p.expGroceries + p.expDining + p.expUtilities +
    p.expInternet + p.expTransport + p.expHealth + p.expInsurance +
    p.expEntertainment + p.expClothing + p.expEducation + p.expChildcare +
    p.expTravel + p.expGym + p.expHomeMaint + p.expPets + p.expMisc
  ) * 12;
}

interface PortfolioContextType {
  portfolio: PortfolioData;
  setPortfolio: (updates: Partial<PortfolioData>) => void;
}

const PortfolioContext = createContext<PortfolioContextType | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const portfolio = useSyncExternalStore(subscribe, getClientSnapshot, () => PORTFOLIO_EMPTY);

  const setPortfolio = useCallback((updates: Partial<PortfolioData>) => {
    updateStoredPortfolio(updates);
  }, []);

  return (
    <PortfolioContext.Provider value={{ portfolio, setPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextType {
  const ctx = useContext(PortfolioContext);
  const syncedPortfolio = useSyncExternalStore(subscribe, getClientSnapshot, () => PORTFOLIO_EMPTY);

  const setPortfolio = useCallback((updates: Partial<PortfolioData>) => {
    updateStoredPortfolio(updates);
  }, []);

  if (ctx) return ctx;
  return { portfolio: syncedPortfolio, setPortfolio };
}
