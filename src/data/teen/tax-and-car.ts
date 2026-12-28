/**
 * ATO Division 6AA Minor Unearned Income Tax Rates (FY 2024–27).
 * Source: ATO — ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-you-must-declare/your-income-if-you-are-under-18-years-old
 */
export const MINOR_UNEARNED_TAX_RATES = {
  taxFreeLimit: 416,
  threshold66: 1307,
  shadeInRate: 0.66,
  topRate: 0.45,
} as const;

/**
 * Centrelink Youth Allowance & Student Assistance Rates (2026-27 current; source: Services Australia).
 * Student personal income test: $539/fn free, then 50c per $ ($539–$646) and 60c above $646.
 * Verified 6 November 2026.
 */
export const CENTRELINK_YOUTH_ALLOWANCE_RATES = {
  singleUnder18AtHome: 418.90,
  single18PlusAtHome: 482.40,
  singleAwayFromHome: 677.20,
  incomeFreeFortnight: 539,
  incomeTaperUpperFortnight: 646,
  taperRateLow: 0.50,
  taperRateHigh: 0.60,
  studentStartUpLoan: 1349,
  abstudyAwayFromHome: 677.20,
  abstudyAway22Plus: 799.70,
  incomeBankCap: 13500,
  parentalIncomeFree: 66722,
} as const;

/** Car Cost Defaults for 16-20yo Drivers (QLD 2026-27, source: qld.gov.au / RACQ) */
export const TEEN_CAR_COST_DEFAULTS = {
  averagePurchasePrice: 5000,
  ppsrCheckFee: 2.00,                      // Official PPSR register check at ppsr.gov.au
  qldTransferFee: 33.65,                   // TMR vehicle title transfer fee (2026-27)
  qldStampDutyPer100: 3.00,                // 1-4 cyl/hybrid/EV ($3 per $100 dutiable value)
  regoAnnual: 450.00,                      // QLD 4-cyl: rego + traffic improvement fee (~$450/yr)
  ctpGreenSlipAnnual: 400.00,              // QLD CTP Class 1 scheme average (~$400/yr, total rego + CTP ~$850/yr)
  comprehensiveInsuranceUnder25: 2000.00,  // Under-25 young driver comprehensive policy avg (~$2,000/yr)
  thirdPartyPropertyUnder25: 550.00,       // Third-party property damage only (for low-value cash cars)
  fuelWeekly: 55.00,                       // ~$55/wk based on ~15,000km/yr at 7.5L/100km @ $2.38/L
  servicingAnnual: 450.00,                 // Annual logbook minor service + fluid changes
  tiresAndRepairsAnnual: 350.00,           // Tyres amortised over life + minor repairs ($800/yr combined servicing & tyres)
  roadsideAssistanceAnnual: 125.00,        // RACQ Standard Roadside Cover
  annualDepreciationRate: 0.15,            // Typical ~15%/yr depreciation on used vehicles
};
