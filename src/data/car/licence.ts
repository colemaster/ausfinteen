export interface QldLicenceStep {
  stage: string;
  plates: string;
  minAge: number;
  holdTime: string;
  fees: string;
  requirements: string;
  restrictions: string;
}

/** QLD graduated licensing pathway (under-25 driver, the standard teen route) — 2026-2027 schedule (qld.gov.au) */
export const QLD_LICENCE_PATH: QldLicenceStep[] = [
  {
    stage: 'Learner (L)',
    plates: 'L plates (yellow with black L)',
    minAge: 16,
    holdTime: '12 months minimum',
    fees: 'PrepL $29.70 + learner licence $80.15 (3 yrs)',
    requirements:
      'Enrol in PrepL online from age 15y11m ($29.70, 12 months access, 100% mastery) or pass the in-person written test ($29.70). Drivers under 25 must log 100 supervised driving hours (at least 10 night hours between sunset and sunrise) in the official Queensland Learner Logbook app or hardcopy book ($25.90). 3-for-1 instructor credit: up to 10 hours of professional lessons count as 30 logbook hours. Submit logbook 12+ business days before booking the practical test.',
    restrictions:
      'Must be supervised by an open licence holder (held for 1+ year). Display L plates on front and rear (visible from 20m; $276 fine + 2 demerit points). Strictly 0.00 BAC (supervisor must be under 0.05 BAC). Zero mobile phone use for learners under 25 (no hands-free, Bluetooth, smartwatch, or loudspeaker — camera fine $1,295 + 4 demerit points).',
  },
  {
    stage: 'Provisional P1 (Red P)',
    plates: 'Red P plates (white with red P)',
    minAge: 17,
    holdTime: '12 months',
    fees: 'HPT $42.70 + practical test $69.40 + P1 licence $94.65 (1 yr)',
    requirements:
      'Hold Ls for 12 months minimum and finish 100 logbook hours. Pass the online Hazard Perception Test (HPT, $42.70, unlocked after 6 months on Ls, valid 12 months), then pass the Q-SAFE 30-minute on-road practical driving test ($69.40).',
    restrictions:
      'Display red P plates front and rear ($276 fine + 2 demerits). Strictly 0.00 BAC. Zero mobile phone use under 25 (no hands-free, wireless audio, smartwatch, or GPS touch — camera fine $1,295 + 4 demerit points). Peer passenger restriction: between 11:00 PM and 5:00 AM, maximum 1 passenger under 21 who is not immediate family (penalty: $518 fine + 3 demerit points). No high-powered vehicles (>130 kW/tonne, exemption fee $51.45). Demerit point cliff: 4 points within 1 year triggers licence suspension. No blanket night curfew.',
  },
  {
    stage: 'Provisional P2 (Green P)',
    plates: 'Green P plates (white with green P)',
    minAge: 18,
    holdTime: '2 years if under 25 (or 1 year if issued at 25+)',
    fees: 'P2 licence $132.00 (2 yrs) — $94.65 (1 yr) option also available',
    requirements:
      'Hold P1 for 12 months with a clean record (no suspensions or disqualifications). Upgrades automatically to P2 without extra driving tests.',
    restrictions:
      'Display green P plates front and rear ($276 fine + 2 demerits). Strictly 0.00 BAC. Hands-free phone use permitted (e.g. phone mounted in an approved cradle for GPS navigation, Bluetooth calls). Peer passenger 11pm–5am restriction lifted. High-powered vehicle ban continues for under-25 drivers. Demerit point threshold remains 4 points within 1 year.',
  },
  {
    stage: 'Open Licence',
    plates: 'No plates required',
    minAge: 20,
    holdTime: 'Unrestricted (renew every 1 to 5 years)',
    fees: 'Open licence $94.65 (1 yr) / $132.00 (2 yrs) / $163.25 (3 yrs) / $188.95 (4 yrs) / $212.00 (5 yrs)',
    requirements:
      'Hold P2 for the required period (minimum open-licence age 20 for under-25 starters; 1 year if P2 was issued at 25+). Automatically upgrades to Open.',
    restrictions:
      'Standard QLD road rules apply. Legal BAC limit under 0.05 (0.00 for heavy vehicles, buses, taxis, rideshare, tow trucks). Demerit point cap increases to 12 points in a 3-year rolling period. High-powered vehicle restrictions lifted.',
  },
];

export interface QldLicenceFee {
  item: string;
  cost: number; // AUD as at 1 July 2026
  note: string;
}

/** QLD licence test & licence fees — 2026-2027 schedule (qld.gov.au/transport/licensing/driver-licensing/fees) */
export const QLD_LICENCE_FEES: QldLicenceFee[] = [
  { item: 'PrepL online road rules test', cost: 29.70, note: 'Sit online from age 15y11m — 100% mastery, 12 months access with unlimited retries' },
  { item: 'Written road rules (knowledge) test', cost: 29.70, note: 'In-person alternative to PrepL at TMR centre — 30 questions, 90% to pass' },
  { item: 'Learner licence (3 years)', cost: 80.15, note: 'Issued from age 16 with photo card' },
  { item: 'Replacement card / logbook / exemptions', cost: 37.40, note: 'Replacement card $37.40; hardcopy logbook $25.90; logbook exemption $51.45; high-powered exemption $51.45' },
  { item: 'Hazard Perception Test (HPT)', cost: 42.70, note: 'Available after 6 months on Ls; result valid 12 months' },
  { item: 'Practical driving test (all classes)', cost: 69.40, note: 'Q-SAFE on-road test, booked through TMR' },
  { item: 'P1 provisional licence (1 year)', cost: 94.65, note: 'Red P stage — $132.00 (2 yrs) and $163.25 (3 yrs) options' },
  { item: 'P2 provisional licence (2 years)', cost: 132.00, note: 'Green P stage — $94.65 (1 yr), $188.95 (4 yrs) and $212.00 (5 yrs) options' },
  { item: 'Open licence (1 year)', cost: 94.65, note: 'Full licence — 5-yr $212.00. Fee set by licence period; 2026-2027 schedule' },
];

/** Minimal mandatory government fees to progress from Ls to first Open licence (PrepL + Learner + HPT + Practical + P1 1-yr + P2 2-yr + Open 1-yr) */
export const QLD_STANDARD_PATHWAY_GOV_COST = 543.25;

/** Standard pathway cost if selecting a 5-year Open licence upfront ($212.00 vs $94.65) */
export const QLD_STANDARD_PATHWAY_5YR_COST = 660.60;

export interface QldLicenceTermOption {
  term: string;
  cost: number;
  costPerYear: number;
  savingsVsOneYearTotal: number;
}

/** Official QLD driver licence terms & pricing (1 to 5 years) — 2026-2027 schedule (qld.gov.au) */
export const QLD_LICENCE_TERM_OPTIONS: QldLicenceTermOption[] = [
  { term: '1 year', cost: 94.65, costPerYear: 94.65, savingsVsOneYearTotal: 0 },
  { term: '2 years', cost: 132.00, costPerYear: 66.00, savingsVsOneYearTotal: 57.30 },
  { term: '3 years', cost: 163.25, costPerYear: 54.42, savingsVsOneYearTotal: 120.70 },
  { term: '4 years', cost: 188.95, costPerYear: 47.24, savingsVsOneYearTotal: 189.65 },
  { term: '5 years', cost: 212.00, costPerYear: 42.40, savingsVsOneYearTotal: 261.25 },
];

export interface QldTrafficFine {
  offence: string;
  fine: number;
  demeritPoints: number;
  appliesTo: string;
  note: string;
}

/** QLD Road Rules, Camera Fines & Demerit Points — 2026-2027 schedule (Transport Operations Regulation & TMR) */
export const QLD_ROAD_RULES_FINES: QldTrafficFine[] = [
  {
    offence: 'Mobile phone use while driving (camera detected or police)',
    fine: 1295,
    demeritPoints: 4,
    appliesTo: 'All drivers (Learner & P1 under 25 have ZERO mobile phone privilege — no hands-free or Bluetooth)',
    note: 'Double demerits (8 pts) for repeat within 12 months. Single fine immediately triggers licence suspension for P-platers (4-point limit)!',
  },
  {
    offence: 'Driver or passenger not wearing seatbelt properly adjusted',
    fine: 1295,
    demeritPoints: 4,
    appliesTo: 'Driver (fined per unbelted passenger) and passengers 16+',
    note: 'AI cameras detect unbuckled belts or belts worn under arm. Double demerits for repeat within 12 months.',
  },
  {
    offence: 'Contravening peer passenger restriction (11:00 PM to 5:00 AM)',
    fine: 518,
    demeritPoints: 3,
    appliesTo: 'P1 provisional drivers under 25',
    note: 'Max 1 peer passenger under 21 (non-immediate family) between 11pm and 5am. 3 penalty units ($172.70/unit). Leaves only 1 demerit margin!',
  },
  {
    offence: 'Drink driving / Zero BAC breach (>0.00% BAC on L, P1, or P2)',
    fine: 2417,
    demeritPoints: 0,
    appliesTo: 'Learner, P1 and P2 drivers (must be strictly 0.00% BAC)',
    note: 'Mandatory Magistrates Court appearance. Immediate 24-hour police suspension, minimum 3 to 9 months licence disqualification, and court fine up to 14 penalty units ($2,417). Demerit points do not apply because criminal court disqualification is mandatory.',
  },
  {
    offence: 'Failing to display L or P plates (or unauthorised display)',
    fine: 276,
    demeritPoints: 2,
    appliesTo: 'Learner, P1 and P2 drivers',
    note: 'Plates must be clearly visible from 20m front and rear. Open drivers must remove plates when driving.',
  },
  {
    offence: 'Running a red traffic light (camera detected or police)',
    fine: 690,
    demeritPoints: 3,
    appliesTo: 'All drivers',
    note: 'Intersection cameras photograph vehicle crossing stop line on red signal and continuing through.',
  },
  {
    offence: 'Speeding 1–10 km/h over limit',
    fine: 345,
    demeritPoints: 1,
    appliesTo: 'All drivers',
    note: 'Lowest speeding tier. Still counts towards provisional 4-point annual cap.',
  },
  {
    offence: 'Speeding 11–20 km/h over limit',
    fine: 518,
    demeritPoints: 3,
    appliesTo: 'All drivers',
    note: '3 penalty units. Puts provisional drivers 1 point away from licence suspension.',
  },
  {
    offence: 'Speeding 21–30 km/h over limit',
    fine: 777,
    demeritPoints: 4,
    appliesTo: 'All drivers',
    note: 'Immediate 4 demerit points — instant licence suspension for P1/P2 drivers in a single offence! Double demerits for repeat in 12 months.',
  },
  {
    offence: 'Speeding 31–40 km/h over limit',
    fine: 1295,
    demeritPoints: 6,
    appliesTo: 'All drivers',
    note: 'Severe speeding offence. Double demerit points for repeat in 12 months.',
  },
  {
    offence: 'Speeding more than 40 km/h over limit',
    fine: 1986,
    demeritPoints: 8,
    appliesTo: 'All drivers',
    note: 'Automatic mandatory 6-month licence suspension plus 8 demerit points.',
  },
];

/** QLD light-vehicle registration & CTP cost components (qld.gov.au/transport/registration/fees — 2026-2027 schedule) */

export const QLD_DRIVING_LESSON_RANGE = { min: 75, max: 95 };

/** Typical lessons a new learner books before the practical test (~10-lesson blocks ≈ $850) */
export const TYPICAL_LESSON_COUNT = 10;

// ============================================================================
// 1. OFFICIAL PPSR SEARCH PARAMETERS & WARNINGS
// ============================================================================
