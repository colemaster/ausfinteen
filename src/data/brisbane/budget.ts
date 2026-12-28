export interface BudgetItem {
  category: string;
  emoji: string;
  weekly: number; // weekly cost in AUD
  note: string;
}

/** Typical weekly living costs for a student / young adult in Brisbane (sharehouse) — 2026-27 */
export const BRISBANE_WEEKLY_BUDGET: BudgetItem[] = [
  { category: 'Rent (sharehouse room)', emoji: '🏠', weekly: 250, note: 'Median shared room inner/middle Brisbane $235–$270/wk (2026 RTA bond medians; $200–$250 middle ring, $320–$450 inner riverfront)' },
  { category: 'Groceries & food', emoji: '🛒', weekly: 100, note: 'Aldi/Woolies specials + Rocklea Sunday and West End markets' },
  { category: 'Public transport (50c Translink fares)', emoji: '🚌', weekly: 5, note: 'Queensland permanent 50-cent flat fare across all SE QLD trains, buses, ferries & light rail ≈ $5/wk (Visa/Mastercard/Go Card; Amex discontinued Dec 2025; Airtrain excluded)' },
  { category: 'Phone + internet', emoji: '📱', weekly: 15, note: 'Budget SIM plans from $15/mo (Boost/Aldi Mobile) + split sharehouse NBN' },
  { category: 'Utilities (electricity, water, gas share)', emoji: '💡', weekly: 25, note: 'Split between sharehouse housemates' },
  { category: 'Eating out & coffee', emoji: '☕', weekly: 50, note: 'Lunch $15–$25, specialty coffee $4.50–$6' },
  { category: 'Entertainment & misc', emoji: '🎬', weekly: 35, note: 'South Bank, uni clubs, student cinema & free cultural events' },
];

export const BRISBANE_BUDGET_TOTAL_WEEKLY = BRISBANE_WEEKLY_BUDGET.reduce((s, i) => s + i.weekly, 0);
