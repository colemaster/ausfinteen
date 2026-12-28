/**
 * Barrel re-export for Official Australian Teen Financial Reference Data (2026-27).
 * Runtime modules should import from narrow sub-modules under @/data/teen/* for optimal code-splitting.
 */
export { type WebLink, STATUTORY_LINKS as OFFICIAL_WEB_LINKS, STATUTORY_LINKS } from "./statutory-links";
export {
  type AgePreset,
  type AgeMilestone,
  type AgeChecklistItem,
  type AgeWarningFlag,
  type TypicalWeeklyBudget,
  type SupportedPresetAge,
  SUPPORTED_PRESET_AGES,
  AGE_PRESETS,
  getAgePreset,
} from "./teen-age-presets";
export {
  type Brisbane15yoAwardComparison,
  type BrisbaneHiringPrecinct,
  type BrisbaneHeadspaceCentre,
  QLD_15YO_BRISBANE_FIRST_JOB_DEEP_ANALYSIS,
} from "./brisbane-data";
export {
  MINOR_UNEARNED_TAX_RATES,
  CENTRELINK_YOUTH_ALLOWANCE_RATES,
  TEEN_CAR_COST_DEFAULTS,
} from "./teen/tax-and-car";
export {
  JUNIOR_AWARD_RATES,
  PENALTY_RATES,
  WORKPLACE_ALLOWANCES,
  type StateWorkingHoursRule,
  AU_STATE_WORKING_HOURS_RULES,
  MINIMUM_SHIFT_LENGTHS,
  MEAL_AND_REST_BREAKS,
  type TeenIdDocument,
  TEEN_ID_CHECKLIST_15YO,
  TOP_TEEN_EMPLOYERS_AU,
} from "./teen/work";
export { type TeenSavingsAccount, TEEN_SAVINGS_ACCOUNTS } from "./teen/hisa";
export { type RoadmapMilestone, FIFTEEN_YO_ROADMAP_MILESTONES } from "./teen/roadmap";
export {
  type StudentDiscountItem,
  STUDENT_DISCOUNTS_AU,
  STUDENT_SAVINGS_SUMMARY,
} from "./teen/discounts";
export { SAVINGS_GOALS_FRAMEWORKS } from "./teen/goals";
