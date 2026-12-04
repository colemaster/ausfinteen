import { stripBasePath } from '@/lib/router';

/**
 * Intelligent Route & Module Prefetching Utility
 * Preloads page chunk JS modules on hover/focus for 0ms perceived navigation latency.
 */

const prefetchedRoutes = new Set<string>();

const ROUTE_IMPORTS: Record<string, () => Promise<unknown>> = {
  '/': () => import('../views/Landing'),
  '/profile': () => import('../views/TeenProfile'),
  '/portfolio': () => import('../views/Portfolio'),
  '/money-and-you': () => import('../views/MoneyAndYou'),
  '/careers-employment': () => import('../views/CareersEmployment'),
  '/super-retirement': () => import('../views/SuperRetirement'),
  '/tax-guide': () => import('../views/TaxGuide'),
  '/teen-budgeting': () => import('../views/TeenBudgeting'),
  '/spending-saving': () => import('../views/SpendingSavingRealWorld'),
  '/investing-shares': () => import('../views/InvestingShares'),
  '/interest-products': () => import('../views/InterestFinancialProducts'),
  '/dealing-with-debt': () => import('../views/DealingWithDebt'),
  '/car-driving': () => import('../views/CarDriving'),
  '/brisbane-qld': () => import('../views/BrisbaneQLD'),
  '/calculators': () => import('../views/CalculatorsHub'),
  '/hecs-payoff': () => import('../views/HECSPayoff'),
  '/super-drawdown': () => import('../views/SuperDrawdown'),
  '/ev-novated-lease': () => import('../views/EVNovatedLease'),
  '/cgt-engine': () => import('../views/CGTEngine'),
  '/financial-stress-test': () => import('../views/FinancialStressTest'),
  '/fire': () => import('../calculators/fire/FIREDashboard'),
  '/house-affordability': () => import('../calculators/house-affordability/HouseAffordability'),
  '/investment-compare': () => import('../calculators/investment-compare/InvestmentCompare'),
  '/offset-vs-debt-recycling': () => import('../calculators/offset-vs-dr/OffsetVsDR'),
  '/direct-vs-debt-recycling': () => import('../calculators/direct-vs-dr/DirectVsDR'),
  '/property-research': () => import('../calculators/property-research/PropertyResearch'),
  '/savings-rate': () => import('../calculators/savings-rate/SavingsRate'),
  '/tax-savings': () => import('../calculators/tax-savings/TaxSavingsGuide'),
};

export function prefetchRoute(path: string): void {
  if (typeof window === 'undefined') return;
  const cleanPath = stripBasePath(path.split('?')[0].split('#')[0]);
  if (prefetchedRoutes.has(cleanPath)) return;

  const importer = ROUTE_IMPORTS[cleanPath];
  if (importer) {
    prefetchedRoutes.add(cleanPath);
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => void importer());
    } else {
      setTimeout(() => void importer(), 50);
    }
  }
}
