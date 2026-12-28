/**
 * Junior Award Percentage Rates under Modern Awards (2026-27).
 * Adult base rates reflect the 2026-27 Fair Work Commission Annual Wage Review (from 1 July 2026).
 * From 1 December 2026 the FWC ([2026] FWCFB 75) phases 18-20s up to the full adult rate
 * after 6 months with the same employer (Retail, Fast Food & Pharmacy awards). Under-18 rates are unchanged.
 */
export const JUNIOR_AWARD_RATES = {
  fast_food: {
    code: 'MA000003',
    name: 'Fast Food Industry Award 2020 [MA000003]',
    adultBaseRate: 27.81, // Level 1, 2026-27
    rates: [
      { age: 'Under 16', pct: 0.40, label: '40% of Adult Rate — $11.12/hr (Casual: $13.90/hr)' },
      { age: '16 years', pct: 0.50, label: '50% of Adult Rate — $13.91/hr (Casual: $17.39/hr)' },
      { age: '17 years', pct: 0.60, label: '60% of Adult Rate — $16.69/hr (Casual: $20.86/hr)' },
      { age: '18 years', pct: 0.70, label: '70% of Adult Rate — $19.47/hr (Casual: $24.34/hr)' },
      { age: '19 years', pct: 0.80, label: '80% of Adult Rate — $22.25/hr (Casual: $27.81/hr)' },
      { age: '20 years (≤6 months)', pct: 0.90, label: '90% — $25.03/hr (≤6 months with employer)' },
      { age: '20 years (>6 months)', pct: 1.00, label: '100% — $27.81/hr (>6 months; from 1 Dec 2026 [2026] FWCFB 75)' },
      { age: '21+ years', pct: 1.00, label: '100% (Adult Rate) — $27.81/hr (Casual: $34.76/hr)' },
    ],
    note: '3-hour minimum shift for casuals. 25% casual loading. Saturday: 125% perm / 150% casual; Sunday Level 1: 150% perm / 150% casual (Level 2: 160% casual, Level 3: 175% casual); Public Holiday: 225% perm / 250% casual. Late evening (Mon–Fri 10pm–midnight): 110% perm (+10% loading). Night (Mon–Fri midnight–6am): 115% perm (+15% loading). Transport reimbursement applies if shift finishes after 10pm or starts before 7am when regular transport is unavailable.',
  },
  retail: {
    code: 'MA000004',
    name: 'General Retail Industry Award 2020 [MA000004]',
    adultBaseRate: 27.81, // Level 1, 2026-27 ($1,056.80/wk)
    rates: [
      { age: 'Under 16', pct: 0.45, label: '45% of Adult Rate — $12.51/hr (Casual: $15.64/hr)' },
      { age: '16 years', pct: 0.50, label: '50% of Adult Rate — $13.91/hr (Casual: $17.39/hr)' },
      { age: '17 years', pct: 0.60, label: '60% of Adult Rate — $16.69/hr (Casual: $20.86/hr)' },
      { age: '18 years', pct: 0.70, label: '70% of Adult Rate — $19.47/hr (Casual: $24.34/hr)' },
      { age: '19 years', pct: 0.80, label: '80% of Adult Rate — $22.25/hr (Casual: $27.81/hr)' },
      { age: '20 years (≤6 months)', pct: 0.90, label: '90% — $25.03/hr (≤6 months with employer)' },
      { age: '20 years (>6 months)', pct: 1.00, label: '100% — $27.81/hr (>6 months; from 1 Dec 2026 [2026] FWCFB 75)' },
      { age: '21+ years', pct: 1.00, label: '100% (Adult Rate) — $27.81/hr (Casual: $34.76/hr)' },
    ],
    note: 'Junior rates apply to Levels 1–3 only; Levels 4+ always adult rate. 3-hour minimum shift (1.5-hour minimum for secondary school students working between 3:00pm–6:30pm on school days with written parental consent under clause 11.3). Saturday: 125% perm / 150% casual; Sunday: 150% perm / 175% casual; Public Holiday: 225% perm / 250% casual. Weekday evenings (Mon–Fri after 6:00pm): 125% perm / 150% casual (+25% evening penalty).',
  },
  restaurant: {
    code: 'MA000119',
    name: 'Restaurant Industry Award 2020 [MA000119]',
    adultBaseRate: 26.44, // Level 1 Introductory / Base 2026-27
    rates: [
      { age: 'Under 17', pct: 0.50, label: '50% of Adult Rate — $13.22/hr (Casual: $16.53/hr)' },
      { age: '17 years', pct: 0.60, label: '60% of Adult Rate — $15.86/hr (Casual: $19.83/hr)' },
      { age: '18 years', pct: 0.70, label: '70% of Adult Rate — $18.51/hr (Casual: $23.14/hr)' },
      { age: '19 years', pct: 0.85, label: '85% of Adult Rate — $22.47/hr (Casual: $28.09/hr)' },
      { age: '20+ years', pct: 1.00, label: '100% (Adult Rate) — $26.44/hr (Casual: $33.05/hr)' },
    ],
    note: '2-hour minimum shift for casuals (4-hour minimum engagement on public holidays!). Liquor service exception (Clause 13.5/18.4): juniors serving liquor MUST be paid 100% full adult rate regardless of age. Saturday: 125% perm / 150% casual; Sunday (Intro–Level 2): 150% casual (Level 3+: 175% casual); Public Holiday: 225% perm / 250% casual. Late night allowances: Mon–Fri 10pm–midnight (~$2.95/hr extra), midnight–6am (~$4.42/hr extra).',
  },
  hospitality: {
    code: 'MA000009',
    name: 'Hospitality Industry (General) Award 2020 [MA000009]',
    adultBaseRate: 26.44, // Level 1 Base 2026-27
    rates: [
      { age: 'Under 17', pct: 0.50, label: '50% of Adult Rate — $13.22/hr (Casual: $16.53/hr)' },
      { age: '17 years', pct: 0.60, label: '60% of Adult Rate — $15.86/hr (Casual: $19.83/hr)' },
      { age: '18 years', pct: 0.70, label: '70% of Adult Rate — $18.51/hr (Casual: $23.14/hr)' },
      { age: '19 years', pct: 0.85, label: '85% of Adult Rate — $22.47/hr (Casual: $28.09/hr)' },
      { age: '20+ years', pct: 1.00, label: '100% (Adult Rate) — $26.44/hr (Casual: $33.05/hr)' },
    ],
    note: '2-hour minimum shift for casuals. Liquor service exception (Clause 18.4): juniors serving liquor MUST be paid 100% full adult rate regardless of age. Trade qualification exception: full adult rate. Saturday: 125% perm / 150% casual; Sunday: 150% perm / 175% casual; Public Holiday: 225% perm / 250% casual. Late night allowances: Mon–Fri 7pm–midnight (~$2.95/hr extra), midnight–7am (~$4.42/hr extra).',
  },
  clubs: {
    code: 'MA000058',
    name: 'Registered and Licensed Clubs Award 2020 [MA000058]',
    adultBaseRate: 26.44, // Level 1 Adult Base 2026-27 ($1,004.72/wk)
    rates: [
      { age: 'Under 18', pct: 0.60, label: '60% of Adult Rate — $15.86/hr (Casual: $19.83/hr)' },
      { age: '18 years', pct: 0.70, label: '70% of Adult Rate — $18.51/hr (Casual: $23.14/hr)' },
      { age: '19 years', pct: 0.85, label: '85% of Adult Rate — $22.47/hr (Casual: $28.09/hr)' },
      { age: '20+ years', pct: 1.00, label: '100% (Adult Rate) — $26.44/hr (Casual: $33.05/hr)' },
    ],
    note: 'Clause 13.1 liquor service exception: juniors employed as liquor service employees MUST be paid 100% full adult rate ($26.44/hr base / $33.05/hr casual) regardless of age. State liquor licensing laws generally restrict alcohol service to age 18+ with an RSA. 2-hour minimum casual shift.',
  },
  pharmacy: {
    code: 'MA000012',
    name: 'Pharmacy Industry Award 2020 [MA000012]',
    adultBaseRate: 27.81, // Pharmacy Assistant Level 1, 2026-27 ($1,056.80/wk)
    rates: [
      { age: 'Under 16', pct: 0.45, label: '45% of Adult Rate — $12.51/hr (Casual: $15.64/hr)' },
      { age: '16 years', pct: 0.50, label: '50% of Adult Rate — $13.91/hr (Casual: $17.39/hr)' },
      { age: '17 years', pct: 0.60, label: '60% of Adult Rate — $16.69/hr (Casual: $20.86/hr)' },
      { age: '18 years', pct: 0.70, label: '70% of Adult Rate — $19.47/hr (Casual: $24.34/hr)' },
      { age: '19 years', pct: 0.80, label: '80% of Adult Rate — $22.25/hr (Casual: $27.81/hr)' },
      { age: '20 years (≤6 months)', pct: 0.90, label: '90% — $25.03/hr (≤6 months with employer)' },
      { age: '20 years (>6 months)', pct: 1.00, label: '100% — $27.81/hr (>6 months; from 1 Dec 2026 [2026] FWCFB 75)' },
      { age: '21+ years', pct: 1.00, label: '100% (Adult Rate) — $27.81/hr (Casual: $34.76/hr)' },
    ],
    note: 'Junior rates apply strictly to Pharmacy Assistant Levels 1 & 2 only (dispensary technician Level 3+ pays 100% full adult rate). Note: MA000108 is the Diving Award; MA000012 is the official Pharmacy Industry Award. 3-hour minimum casual shift. Saturday: 125% perm / 150% casual; Sunday: 150% perm / 175% casual (200% perm / 225% casual outside 7:00am–9:00pm); Public Holiday: 225% perm / 250% casual.',
  },
  fitness: {
    code: 'MA000094',
    name: 'Fitness Industry Award 2020 [MA000094]',
    adultBaseRate: 27.81, // Level 1–2 Adult Base benchmark (Level 1: $25.74/hr, Level 2: $26.44/hr, Level 3: $27.97/hr)
    rates: [
      { age: 'Under 17', pct: 0.55, label: '55% of Adult Rate — $15.30/hr (Casual: $19.13/hr)' },
      { age: '17 years', pct: 0.65, label: '65% of Adult Rate — $18.08/hr (Casual: $22.60/hr)' },
      { age: '18 years', pct: 0.75, label: '75% of Adult Rate — $20.86/hr (Casual: $26.08/hr)' },
      { age: '19 years', pct: 0.85, label: '85% of Adult Rate — $23.64/hr (Casual: $29.55/hr)' },
      { age: '20+ years', pct: 1.00, label: '100% (Adult Rate) — $27.81/hr (Casual: $34.76/hr)' },
    ],
    note: 'Clause 15.2 junior percentages apply across the classification appropriate to the work performed (Level 1 attendant $25.74/hr, Level 2 customer service $26.44/hr, Level 3 gym/swim instructor $27.97/hr, Level 4A PT $32.13/hr). 20-year-olds receive 100% full adult rate. 3-hour minimum casual shift. Casuals receive 25% loading for ordinary hours, or 130% flat on weekends/public holidays. Permanent staff: Saturday 125%, Sunday 150%, Public Holiday 250%.',
  },
  hair_beauty: {
    code: 'MA000005',
    name: 'Hair and Beauty Industry Award 2020 [MA000005]',
    adultBaseRate: 27.81, // Level 1 Salon Assistant, 2026-27 ($1,056.80/wk)
    rates: [
      { age: 'Under 17', pct: 0.50, label: '50% of Adult Rate — $13.91/hr (Casual: $17.39/hr)' },
      { age: '17 years', pct: 0.75, label: '75% of Adult Rate — $20.86/hr (Casual: $26.08/hr)' },
      { age: '18+ years', pct: 1.00, label: '100% (Adult Rate) — $27.81/hr (Casual: $34.76/hr)' },
    ],
    note: 'Salon assistants and receptionists (Level 1). Under Clause 17.2, Table 5: Under 17 = 50%, 17yo = 75%, 18+ = 100% (full adult rate from age 18 — no junior discount for 18–20s!). Apprentices progress over 4 stages based on Year 12 completion (Year 12: 55%/65%/77%/90%; non-Year 12: 50%/60%/77%/90% of Level 3 standard trade rate). Trade-qualified juniors get 100% adult rate. 3-hour minimum casual shift.',
  },
  cleaning: {
    code: 'MA000022',
    name: 'Cleaning Services Award 2020 [MA000022]',
    adultBaseRate: 27.81, // Full adult rate applies to standard cleaners regardless of age! (CSE Level 1: $27.08/hr; Level 2: $27.97/hr)
    rates: [
      { age: 'Under 16 (General Cleaner)', pct: 1.00, label: '100% Adult Rate — $27.81/hr (No Junior Scale for Cleaners!)' },
      { age: '16–20 years (General Cleaner)', pct: 1.00, label: '100% Adult Rate — $27.81/hr (Casual: $34.76/hr)' },
      { age: 'Under 16 (Trolley Collector)', pct: 0.45, label: '45% — $12.51/hr (Shopping Trolley Collection only)' },
      { age: '16 years (Trolley Collector)', pct: 0.50, label: '50% — $13.91/hr (Shopping Trolley Collection only)' },
      { age: '17 years (Trolley Collector)', pct: 0.60, label: '60% — $16.69/hr (Shopping Trolley Collection only)' },
      { age: '18 years (Trolley Collector)', pct: 0.70, label: '70% — $19.47/hr (Shopping Trolley Collection only)' },
      { age: '19 years (Trolley Collector)', pct: 0.80, label: '80% — $22.25/hr (Shopping Trolley Collection only)' },
      { age: '20+ years (Trolley Collector)', pct: 1.00, label: '100% Adult Rate — $27.81/hr' },
    ],
    note: 'CRITICAL RULE: General cleaning staff have NO junior rates — any teen working as a cleaner receives 100% full adult wages ($27.08–$27.81/hr base / $33.85–$34.76/hr casual)! Trolley collection contractor juniors scale under Clause 15.2 (45% <16, 50% 16yo, 60% 17yo, 70% 18yo, 80% 19yo, 100% 20+). Casual minimum shift is tiered by site floor area (1 hr ≤300m², 2 hrs ≤2000m², 3 hrs 2000–5000m², 4 hrs 5000m²+). High penalty rates: Saturday casual 150%, Sunday casual 200%, Public Holiday casual 250%.',
  },
  amusement: {
    code: 'MA000080',
    name: 'Amusement, Events and Recreation Award 2020 [MA000080]',
    adultBaseRate: 27.81, // Grade 1–2 Adult Base benchmark (Grade 1: $26.44/hr, Grade 2: $27.81/hr)
    rates: [
      { age: 'Under 17', pct: 0.55, label: '55% of Adult Rate — $15.30/hr (Casual: $19.13/hr)' },
      { age: '17 years', pct: 0.65, label: '65% of Adult Rate — $18.08/hr (Casual: $22.60/hr)' },
      { age: '18 years', pct: 0.75, label: '75% of Adult Rate — $20.86/hr (Casual: $26.08/hr)' },
      { age: '19 years', pct: 0.85, label: '85% of Adult Rate — $23.64/hr (Casual: $29.55/hr)' },
      { age: '20+ years', pct: 1.00, label: '100% (Adult Rate) — $27.81/hr (Casual: $34.76/hr)' },
    ],
    note: 'Theme parks, sports stadiums, arenas, bowling alleys, showgrounds, and recreation centers (Grade 1 ride/event attendant base $26.44/hr; Grade 2 $27.81/hr). 3-hour minimum casual shift. NOTE: Dedicated commercial cinemas (Hoyts, Event Cinemas, Village) fall under the Broadcasting, Recorded Entertainment and Cinemas Award 2020 [MA000091], where junior percentages off Cinema Worker Level 4 are: ≤16yo: 45%, 17yo: 55%, 18yo: 65%, 19yo: 75%, 20yo: 85%, 21+: 100%.',
  },
  cinema: {
    code: 'MA000091',
    name: 'Broadcasting, Recorded Entertainment and Cinemas Award 2020 [MA000091]',
    adultBaseRate: 27.81, // Cinema Worker Level 4 benchmark rate, 2026-27
    rates: [
      { age: 'Under 17', pct: 0.45, label: '45% of Adult Rate — $12.51/hr (Casual: $15.64/hr)' },
      { age: '17 years', pct: 0.55, label: '55% of Adult Rate — $15.30/hr (Casual: $19.13/hr)' },
      { age: '18 years', pct: 0.65, label: '65% of Adult Rate — $18.08/hr (Casual: $22.60/hr)' },
      { age: '19 years', pct: 0.75, label: '75% of Adult Rate — $20.86/hr (Casual: $26.08/hr)' },
      { age: '20 years', pct: 0.85, label: '85% of Adult Rate — $23.64/hr (Casual: $29.55/hr)' },
      { age: '21+ years', pct: 1.00, label: '100% (Adult Rate) — $27.81/hr (Casual: $34.76/hr)' },
    ],
    note: 'Cinema workers (box office, candy bar, ushering, customer service). Under Clause 13.5(b), junior rates are calculated off Cinema Worker Level 4. 3-hour minimum casual shift. Distinct from theme parks/amusements under MA000080.',
  },
  children_services: {
    code: 'MA000120',
    name: 'Children\'s Services Award 2010 [MA000120]',
    adultBaseRate: 27.81, // Support Worker Level 1 (2026-27)
    rates: [
      { age: 'Under 17', pct: 0.70, label: '70% of Adult Rate — $19.47/hr (Casual: $24.34/hr)' },
      { age: '17 years', pct: 0.80, label: '80% of Adult Rate — $22.25/hr (Casual: $27.81/hr)' },
      { age: '18 years', pct: 0.90, label: '90% of Adult Rate — $25.03/hr (Casual: $31.29/hr)' },
      { age: '19+ years', pct: 1.00, label: '100% (Adult Rate) — $27.81/hr (Casual: $34.76/hr)' },
    ],
    note: 'After school care (OSHC) assistants, holiday camp leaders, and junior childcare support staff. 2-hour minimum casual shift.',
  },
  storage_wholesale: {
    code: 'MA000084',
    name: 'Storage Services and Wholesale Award 2020 [MA000084]',
    adultBaseRate: 27.08, // Storeworker Grade 1 (2026-27)
    rates: [
      { age: 'Under 16', pct: 0.40, label: '40% of Adult Rate — $10.83/hr (Casual: $13.54/hr)' },
      { age: '16 years', pct: 0.50, label: '50% of Adult Rate — $13.54/hr (Casual: $16.93/hr)' },
      { age: '17 years', pct: 0.60, label: '60% of Adult Rate — $16.25/hr (Casual: $20.31/hr)' },
      { age: '18 years', pct: 0.70, label: '70% of Adult Rate — $18.96/hr (Casual: $23.70/hr)' },
      { age: '19 years', pct: 0.80, label: '80% of Adult Rate — $21.66/hr (Casual: $27.08/hr)' },
      { age: '20 years', pct: 0.90, label: '90% of Adult Rate — $24.37/hr (Casual: $30.46/hr)' },
      { age: '21+ years', pct: 1.00, label: '100% (Adult Rate) — $27.08/hr (Casual: $33.85/hr)' },
    ],
    note: 'Warehouse junior storeworkers, order picking, and wholesale logistics assistants. 4-hour minimum casual shift.',
  },
};

/** Penalty Rate Multipliers under Australian Awards */
export const PENALTY_RATES = {
  ordinary: { label: 'Ordinary Weekday Shift', multiplier: 1.00, icon: '📅' },
  saturday: { label: 'Saturday Shift (+25% to +50%)', multiplier: 1.25, icon: '⚡️' },
  sunday: { label: 'Sunday Shift (+50% to +75%)', multiplier: 1.50, icon: '🔥' },
  public_holiday_perm: { label: 'Public Holiday (permanent, 225%–250% total)', multiplier: 2.50, icon: '🎉' },
  public_holiday_casual: { label: 'Public Holiday (casual, 250%–275% incl. loading)', multiplier: 2.75, icon: '🎉' },
  night_shift: { label: 'Night / Evening Loading (+15%)', multiplier: 1.15, icon: '🌙' },
};

/** Allowances (indexed 1 July 2026 — award-specific, check PACT) */
export const WORKPLACE_ALLOWANCES = {
  mealAllowance: 18.15,
  uniformAllowancePerShift: 1.85,
  travelAllowancePerKm: 0.98,
};
