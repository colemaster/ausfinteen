export interface Brisbane15yoAwardComparison {
  id: string;
  awardCode: string;
  awardName: string;
  typicalBrisbaneRoles: string;
  adultLevel1Base: number;
  juniorPercentageAt15: number;
  baseHourlyAt15: number;
  casualWeekdayAt15: number;
  eveningAfter6pmAt15: number;
  saturdayCasualAt15: number;
  sundayCasualAt15: number;
  publicHolidayCasualAt15: number;
  casualAt16Birthday: number;
  minShiftHours: string;
  studentShiftException: string;
  proTipFor15yo: string;
}

export interface BrisbaneHiringPrecinct {
  name: string;
  region: 'Northside' | 'Southside' | 'Eastside' | 'Westside' | 'CBD & Inner' | 'Moreton Bay & Logan';
  suburb: string;
  majorTeenEmployers: string[];
  translinkAccess: string;
  roundTripFare: number;
  safetyAndPickupNote: string;
}

export interface BrisbaneHeadspaceCentre {
  centre: string;
  address: string;
  phone: string;
  corridor: string;
  services: string;
}

export const QLD_15YO_BRISBANE_FIRST_JOB_DEEP_ANALYSIS = {
  lastVerified: '6 November 2026',
  persona: {
    title: '15-Year-Old Brisbane High School Student (Year 9 / Year 10) — First Casual Job Playbook',
    age: 15,
    schoolYearLevel: 'Year 9 or Year 10 (Entering Senior Phase of Learning / SET Plan)',
    location: 'Brisbane Metropolitan Area, South East Queensland (SEQ)',
    legalClassificationQLD: 'School-aged child under the Child Employment Act 2006 (Qld) until turning 16 OR completing Year 10',
    upcomingCatalysts: [
      '1 December 2026 (<4 weeks from 6 Nov 2026): Fair Work Commission [2026] FWCFB 75 junior rate reforms take effect (abolishing under-16/16yo low tiers in Pharmacy and stepping 18–20s with >6mo service toward 100% adult pay).',
      'Age 15 years & 11 months: Eligible to enrol online in QLD TMR PrepL ($29.70) so physical Learner (L) plates ($80.15/3 yrs) can be collected on her exact 16th birthday.',
      '16th Birthday Milestone: Automatic Modern Award pay jump to 50% of adult base ($17.39/hr casual in Fast Food & Retail — a +25.1% pay rise in Fast Food and +11.2% in Retail) plus QLD school-aged child hour caps lift once turning 16 or finishing Year 10.',
    ],
  },
  qldChildEmploymentLaw: {
    legislation: 'Child Employment Act 2006 (Qld) & Child Employment Regulation 2016 (Qld)',
    regulator: 'Office of Industrial Relations (OIR) Queensland — Child Employment Inspectorate',
    inspectoratePhone: '1300 362 128',
    mandatoryConsentForm: {
      code: 'Form CE1',
      officialName: 'Parent’s Consent Form (Form CE1)',
      statutorySection: 'Child Employment Act 2006 (Qld) s 10',
      rules: [
        'An employer MUST NOT employ a school-aged child (under 16 who has not completed Year 10) unless a parent or guardian has signed Form CE1 BEFORE the first shift.',
        'Form CE1 records the student’s date of birth and official required school attendance hours.',
        'If the student’s school hours change, the parent must give the employer an updated Form CE1 within 14 days.',
        'The employer must keep the signed Form CE1 on file for 2 years from the date the child ceases employment.',
      ],
    },
    workingHoursLimits: {
      schoolTermMaxWeeklyHours: 12,
      schoolDayMaxDailyHours: 4,
      nonSchoolDayTermMaxDailyHours: 8,
      schoolHolidaysMaxWeeklyHours: 38,
      schoolHolidaysMaxDailyHours: 8,
      curfewStart: '10:00 PM',
      curfewEnd: '6:00 AM',
      mandatoryBreakAfterContinuousHours: 4,
      mandatoryBreakDurationMinutes: 60,
      minRestGapBetweenShiftsHours: 12,
      combinedEmployersRule: 'The 12-hour school week cap and 38-hour holiday week cap apply across ALL employers combined if a 15-year-old holds two casual jobs.',
    },
    safetyAndDutyOfCare: {
      after6pmSafeTransport: 'Safe Escort & Transport After 6:00 PM: When a school-aged child finishes a shift after 6:00 PM (e.g. Brisbane Thursday 9:00 PM late-night shopping or Friday evening fast food), the employer has a statutory WHS and child-employment duty to ensure safe travel home is arranged (such as parent collection at a well-lit store entrance or supervised walk to a centre pickup zone) and must never leave a 15-year-old waiting alone in dark car parks.',
      workplaceProtection: 'Employers must take deliberate steps to protect school-aged children from workplace bullying, inappropriate customer harassment, and high-risk machinery (unsupervised commercial meat slicers, deep fryers without safety guards, or heavy lifting).',
      prohibitedDuringSchoolHours: 'It is a strict offence in Queensland to employ or permit a school-aged child to work during hours they are required to attend school (typically 8:30 AM – 3:00 PM Mon–Fri, unless under a principal-approved School-Based Apprenticeship/Traineeship or Work Experience agreement).',
    },
  },
  awardPayAndShiftMatrix: [
    {
      id: 'retail',
      awardCode: 'MA000004',
      awardName: 'General Retail Industry Award 2020',
      typicalBrisbaneRoles: 'Kmart, Target, Cotton On, Sportsgirl, Mecca, Sephora, Woolworths, Coles, BIG W, JB Hi-Fi, Rebel, Universal Store',
      adultLevel1Base: 27.81,
      juniorPercentageAt15: 0.45,
      baseHourlyAt15: 12.51,
      casualWeekdayAt15: 15.64,
      eveningAfter6pmAt15: 18.77, // 150% (125% casual + 25% evening penalty after 6pm Mon-Fri)
      saturdayCasualAt15: 18.77,  // 150%
      sundayCasualAt15: 21.89,    // 175%
      publicHolidayCasualAt15: 31.28, // 250%
      casualAt16Birthday: 17.39,  // 50% ($13.91 base x 1.25)
      minShiftHours: '3.0 hours standard (or 1.5 hours under Clause 11.3 / 15.7 student exception)',
      studentShiftException: 'Clause 11.3 / 15.7 Secondary Student Exception: Minimum shift can be reduced to 1.5 hours ONLY on a school day, ONLY between 3:00 PM and 6:30 PM, and ONLY with parent/guardian agreement. If rostered even 1 minute past 6:30 PM (e.g. finishing at 6:45 PM), the 1.5h exception is legally VOID and you must be paid for a full 3.0-hour minimum shift!',
      proTipFor15yo: 'Retail pays 12.5% more than Fast Food at age 15 (45% vs 40% = $15.64/hr vs $13.90/hr) AND pays 150% ($18.77/hr) after 6:00 PM on Thursday late-night shopping plus 175% ($21.89/hr) on Sundays!',
    },
    {
      id: 'fast_food',
      awardCode: 'MA000003',
      awardName: 'Fast Food Industry Award 2020',
      typicalBrisbaneRoles: 'McDonald’s (Maccas), Guzman y Gomez (GYG), Grill’d, Boost Juice, KFC, Hungry Jack’s, Subway, Domino’s, Baskin-Robbins',
      adultLevel1Base: 27.81,
      juniorPercentageAt15: 0.40,
      baseHourlyAt15: 11.12,
      casualWeekdayAt15: 13.90,
      eveningAfter6pmAt15: 13.90, // Fast Food evening penalty (+10%) only starts at 10:00pm (when QLD 15yo curfew applies)
      saturdayCasualAt15: 16.68,  // 150%
      sundayCasualAt15: 16.68,    // 150%
      publicHolidayCasualAt15: 27.80, // 250%
      casualAt16Birthday: 17.39,  // +25.1% birthday pay jump!
      minShiftHours: '3.0 hours strict (NO 1.5-hour student exception exists in Fast Food!)',
      studentShiftException: 'None — every shift in Fast Food (including short induction or training shifts) must be paid for at least 3.0 full hours ($41.70 minimum on a weekday, $50.04 on a weekend).',
      proTipFor15yo: 'Fast Food is the easiest first job to land at 15 with world-class digital roster apps (MyJob / Lifelenz) and 20%–50% crew meal discounts, then gives you a massive +25.1% pay rise on your 16th birthday!',
    },
    {
      id: 'pharmacy',
      awardCode: 'MA000012',
      awardName: 'Pharmacy Industry Award 2020',
      typicalBrisbaneRoles: 'Chemist Warehouse, Priceline Pharmacy, TerryWhite Chemmart, Star Discount Chemist, suburban community pharmacies',
      adultLevel1Base: 27.81,
      juniorPercentageAt15: 0.45,
      baseHourlyAt15: 12.51,
      casualWeekdayAt15: 15.64,
      eveningAfter6pmAt15: 18.77, // Penalty after 7pm; 150% Sat
      saturdayCasualAt15: 18.77,
      sundayCasualAt15: 21.89,    // 175%
      publicHolidayCasualAt15: 31.28, // 250%
      casualAt16Birthday: 17.39,
      minShiftHours: '3.0 hours',
      studentShiftException: 'Under the landmark FWC decision [2026] FWCFB 75 taking effect 1 December 2026, Under-16 and 16-year-old junior rates in the Pharmacy Award are abolished/stepped up to the 17-year-old rate (60% = $20.86/hr casual)!',
      proTipFor15yo: 'Working at Chemist Warehouse or a local Brisbane pharmacy in late 2026 unlocks the [2026] FWCFB 75 step-up from 1 December 2026 plus clean, air-conditioned retail conditions.',
    },
    {
      id: 'restaurant_cafe',
      awardCode: 'MA000119',
      awardName: 'Restaurant Industry Award 2020',
      typicalBrisbaneRoles: 'Suburban Brisbane cafes, bakery-cafes, gelaterias, fish & chip shops, restaurant table runner / dishhand / junior barista',
      adultLevel1Base: 26.44,
      juniorPercentageAt15: 0.50,
      baseHourlyAt15: 13.22,
      casualWeekdayAt15: 16.53,
      eveningAfter6pmAt15: 16.53,
      saturdayCasualAt15: 19.83,  // 150%
      sundayCasualAt15: 19.83,    // 150%
      publicHolidayCasualAt15: 33.05, // 250%
      casualAt16Birthday: 16.53,  // Under-17 tier is flat 50% for both 15 and 16, jumping to 60% at 17
      minShiftHours: '2.0 hours (4.0 hours on Public Holidays)',
      studentShiftException: '2.0-hour standard casual minimum makes after-school 3:30 PM – 5:30 PM cafe close shifts 100% legal.',
      proTipFor15yo: 'Beware "flat $12/hr cash-in-hand" offers from local cafes! By law you must receive $16.53/hr weekdays, $19.83/hr weekends, and an official payslip within 1 business day.',
    },
    {
      id: 'cinema',
      awardCode: 'MA000091',
      awardName: 'Broadcasting, Recorded Entertainment and Cinemas Award 2020',
      typicalBrisbaneRoles: 'Event Cinemas (Chermside, Indooroopilly, Mt Gravatt, Carindale), HOYTS (Stafford, Sunnybank), Palace Barracks, Reading Newmarket',
      adultLevel1Base: 27.81,
      juniorPercentageAt15: 0.45,
      baseHourlyAt15: 12.51,
      casualWeekdayAt15: 15.64,
      eveningAfter6pmAt15: 15.64,
      saturdayCasualAt15: 15.64,
      sundayCasualAt15: 21.89,
      publicHolidayCasualAt15: 31.28,
      casualAt16Birthday: 15.64,
      minShiftHours: '3.0 hours',
      studentShiftException: 'Peak shifts align with Friday nights, weekends, and Queensland school holiday blockbuster releases.',
      proTipFor15yo: 'Cinema candy-bar and usher crew roles include $1.50–$5.00 staff movie tickets and free screenings with school friends!',
    },
    {
      id: 'fitness_aquatics',
      awardCode: 'MA000094',
      awardName: 'Fitness Industry Award 2020',
      typicalBrisbaneRoles: 'Brisbane City Council pools (Centenary, Sleeman, Chermside, Langlands Park, Yeronga), swim school assistant, gymnastics/dance assistant',
      adultLevel1Base: 27.81,
      juniorPercentageAt15: 0.55,
      baseHourlyAt15: 15.30,
      casualWeekdayAt15: 19.13,
      eveningAfter6pmAt15: 19.13,
      saturdayCasualAt15: 22.95,
      sundayCasualAt15: 22.95,
      publicHolidayCasualAt15: 38.25,
      casualAt16Birthday: 19.13,
      minShiftHours: '3.0 hours (or 1–2 hours for specific student instructor classes)',
      studentShiftException: 'Pays 55% of the adult rate for Under-17s — 37.5% higher than Fast Food!',
      proTipFor15yo: 'Assist with learn-to-swim or gymnastics at 15 ($19.13/hr), then get your AUSTSWIM / Swim Australia teacher qualification at 16 to earn $25–$32+/hr!',
    },
    {
      id: 'oshc_childcare',
      awardCode: 'MA000120',
      awardName: 'Children’s Services Award 2010',
      typicalBrisbaneRoles: 'Outside School Hours Care (OSHC / After-School Care) junior assistant at Brisbane primary schools',
      adultLevel1Base: 27.81,
      juniorPercentageAt15: 0.70,
      baseHourlyAt15: 19.47,
      casualWeekdayAt15: 24.34,
      eveningAfter6pmAt15: 24.34,
      saturdayCasualAt15: 29.21,
      sundayCasualAt15: 38.94,
      publicHolidayCasualAt15: 48.68,
      casualAt16Birthday: 24.34,
      minShiftHours: '2.0 hours',
      studentShiftException: 'Under-17 junior rate is a generous 70% of the adult rate ($24.34/hr casual)! Note: Working with Children Check (Blue Card) rules apply once turning 18 (exempt as a paid employee only under specific student/trainee provisions—check Blue Card Services QLD).',
      proTipFor15yo: 'Ideal for students starting a Certificate III in Early Childhood Education and Care via a Year 10 School-Based Traineeship (SAT)!',
    },
    {
      id: 'cleaning',
      awardCode: 'MA000022',
      awardName: 'Cleaning Services Award 2020',
      typicalBrisbaneRoles: 'Suburban medical clinic, dental surgery, or commercial office after-hours cleaning (excluding shopping-centre trolley collection)',
      adultLevel1Base: 27.81,
      juniorPercentageAt15: 1.00,
      baseHourlyAt15: 27.81,
      casualWeekdayAt15: 34.76,
      eveningAfter6pmAt15: 38.93,
      saturdayCasualAt15: 41.72,
      sundayCasualAt15: 55.62,
      publicHolidayCasualAt15: 69.53,
      casualAt16Birthday: 34.76,
      minShiftHours: '2.0 hours (for small workplaces) to 3.0 hours',
      studentShiftException: 'NO JUNIOR DISCOUNT EXISTS for general cleaners in MA000022! A 15-year-old cleaner legally earns 100% of the adult rate ($34.76/hr casual). (Note: Trolley collection has a separate 45% junior scale).',
      proTipFor15yo: 'Two 2-hour after-school office/clinic cleaning shifts per week (4 hrs total) pays $139.04/wk — more than working 10 hours in Fast Food!',
    },
  ] as Brisbane15yoAwardComparison[],
  annualCashflowAndHolidaySuperModel: {
    modelTitle: 'Realistic 52-Week Brisbane 15yo Student Cash-Flow & Super Blueprint (General Retail MA000004)',
    schoolTermWeeks: 40,
    schoolTermRoster: {
      shift1: 'Thursday Late-Night Shopping (4:30 PM – 8:30 PM = 4.0 hrs): 1.5h ordinary @ $15.64/hr ($23.46) + 2.5h evening penalty after 6pm @ $18.77/hr ($46.93) = $70.39',
      shift2: 'Sunday Weekend Shift (10:00 AM – 3:30 PM = 5.0 paid hrs + 30m unpaid lunch + two 10m paid rest pauses): 5.0h @ $21.89/hr (175% Sunday rate) = $109.45',
      weeklyHours: 9.0, // Safely below QLD 12h/wk school-term cap and 4h school-day cap
      weeklyGrossPay: 179.84,
      weeklyTranslinkCommuteCost: 2.00, // 2 shifts x $1.00 return (50c each way)
      total40TermWeeksGross: 7193.60,
    },
    schoolHolidaySurge: {
      activeHolidayWeeksWorked: 6, // Out of 12 QLD school holiday weeks (leaving 6 weeks for family holidays & rest)
      christmasSuperBoostWeeks: 2, // 2 peak December/January weeks working 32 hrs/wk (below 38h holiday cap, above 30h SGAA super threshold!)
      hoursPerSuperBoostWeek: 32,
      payPerSuperBoostWeek: 531.76, // 24h weekday ($375.36) + 8h Saturday ($150.16) + evening loading
      superEarnedPerBoostWeek: 63.81, // 12.0% SG on ALL 32 hours ($531.76 x 12% = $63.81/wk, or $127.62 across 2 boost weeks!)
      regularHolidayWeeks: 4, // 4 holiday weeks in Easter/Winter/Sept @ 20 hrs/wk = $344.08/wk ($1,376.32 total)
      brisbanePublicHolidayShifts: '2 Public Holiday shifts (6 hrs on Brisbane Ekka People’s Day Wednesday in August + 6 hrs on Boxing Day or Labour Day @ 250% $31.28/hr) = $375.36',
      totalHolidayAndPHGross: 2815.20,
    },
    annualSummary: {
      totalAnnualGrossIncome: 10008.80,
      effectiveTaxFreeThreshold2026_27: 22866,
      netIncomeTaxPayable: 0,
      paygWithheldOnChristmasWeeksRefundedInJuly: 112.00, // Payroll software withholds ~$56/wk during the two $531/wk Christmas weeks, 100% refunded via myTax in July!
      superGuaranteeEarned: 127.62, // Paid within 7 business days of payday under Payday Super (from 1 July 2026)
      annualTranslinkCommuteCost: 112.00, // ~112 return trips @ $1.00 = 1.1% of gross pay!
      barefootAllocationAnnual: {
        blow50Pct: 5004.40, // ~$96/wk for clothes, bubble tea, cinema, phone plan ($20/mo), and social life
        mojo20Pct: 2001.76, // Builds $500 Emergency Mojo Buffer + covers PrepL ($29.70) & L-plates ($80.15) + $1,390 buffer
        grow30Pct: 3002.64, // Compounds at 5.80% p.a. in BOQ Future Saver toward First Car / Laptop Sinking Fund!
      },
    },
  },
  brisbaneShoppingHubsAndTransit: [
    {
      name: 'Westfield Chermside',
      region: 'Northside',
      suburb: 'Chermside (4032)',
      majorTeenEmployers: ['Kmart', 'Target', 'Woolworths', 'Coles', 'Cotton On Mega', 'Mecca', 'Sephora', 'Event Cinemas', 'Boost Juice', 'Guzman y Gomez', 'Grill’d', 'JB Hi-Fi', 'Rebel'],
      translinkAccess: 'Northern Busway — Chermside Bus Interchange (high-frequency routes 330, 333, 340, 370, 599 — 50¢ flat fare)',
      roundTripFare: 1.00,
      safetyAndPickupNote: 'Well-lit Banfield St & Hamilton Rd parent pickup zones and staffed busway interchange security.',
    },
    {
      name: 'Westfield Mt Gravatt (Garden City)',
      region: 'Southside',
      suburb: 'Upper Mount Gravatt (4122)',
      majorTeenEmployers: ['Kmart', 'Target', 'BIG W', 'Coles', 'Woolworths', 'Event Cinemas', '8 Street Asian Dining Precinct', 'McDonald’s', 'Cotton On', 'Sportsgirl', 'Priceline'],
      translinkAccess: 'Direct stop on electric Brisbane Metro M1 & South East Busway (Upper Mt Gravatt Busway Station — every 3–5 mins for 50¢)',
      roundTripFare: 1.00,
      safetyAndPickupNote: 'Direct covered walkway from Upper Mt Gravatt Busway Station into the centre; request security/manager escort to passenger set-down after 6:00 PM.',
    },
    {
      name: 'Indooroopilly Shopping Centre',
      region: 'Westside',
      suburb: 'Indooroopilly (4068)',
      majorTeenEmployers: ['Kmart', 'Target', 'Coles', 'Woolworths', 'Myer', 'David Jones', 'Event Cinemas', 'Mecca', 'Boost Juice', 'Bakers Delight', 'Sushi Hub'],
      translinkAccess: 'Ipswich/Springfield QR Train Line (Indooroopilly Station 4-min walk) + Western Suburbs Bus Interchange (415, 425, 430, 444 — 50¢)',
      roundTripFare: 1.00,
      safetyAndPickupNote: 'Major hub for Indooroopilly SHS, Brigidine, St Peters, BBC & QASMT students; Station Rd & Musgrave Rd parent pickup.',
    },
    {
      name: 'Westfield Carindale',
      region: 'Eastside',
      suburb: 'Carindale (4152)',
      majorTeenEmployers: ['Kmart', 'BIG W', 'Target', 'Coles', 'Woolworths', 'Myer', 'David Jones', 'Event Cinemas', 'Apple Store', 'Universal Store', 'Glassons', 'GYG'],
      translinkAccess: 'Eastern Busway & Carindale Bus Interchange (routes 200, 202, 204, 222, 590, 598 — 50¢ flat fare)',
      roundTripFare: 1.00,
      safetyAndPickupNote: 'Carindale Bus Interchange is directly integrated beneath the centre with CCTV and security patrols.',
    },
    {
      name: 'Brisbane CBD (Queen Street Mall, Uptown, Wintergarden & QueensPlaza)',
      region: 'CBD & Inner',
      suburb: 'Brisbane City (4000)',
      majorTeenEmployers: ['Kmart Uptown', 'Target', 'Uniqlo', 'Zara', 'H&M', 'Mecca Flagship', 'Sephora', 'Cotton On', 'McDonald’s', 'Hungry Jack’s', 'Boost Juice', 'Gong Cha'],
      translinkAccess: 'Brisbane Metro M1/M2 (King George Square & Queen St Underground Busway), Central & Roma St QR Stations, and Riverside CityCat (50¢)',
      roundTripFare: 1.00,
      safetyAndPickupNote: 'High foot traffic and police/council safety cameras across Queen St Mall; underground busway platforms are staffed.',
    },
    {
      name: 'Brookside Shopping Centre & Everton Park Plaza',
      region: 'Northside',
      suburb: 'Mitchelton / Everton Park (4053)',
      majorTeenEmployers: ['BIG W', 'Woolworths', 'Coles', 'TK Maxx', 'Chemist Warehouse', 'Bakers Delight', 'Grill’d', 'Guzman y Gomez', 'Subway'],
      translinkAccess: 'Ferny Grove QR Train Line (Mitchelton Station directly adjacent to Brookside) + Northern corridor buses (50¢)',
      roundTripFare: 1.00,
      safetyAndPickupNote: 'Easy 2-minute walk between Mitchelton train station and Brookside; Osborne Rd kiss-and-ride pickup.',
    },
    {
      name: 'Sunnybank Plaza, Market Square & Calamvale Central',
      region: 'Southside',
      suburb: 'Sunnybank (4109)',
      majorTeenEmployers: ['Kmart', 'Coles', 'Woolworths', 'HOYTS Sunnybank', 'Gong Cha', 'Chatime', '85°C Bakery Cafe', 'Asian restaurants & dessert cafes'],
      translinkAccess: 'High-frequencyMains Rd / Sunnybank bus corridor (routes 130, 140, 123 — 50¢ flat fare)',
      roundTripFare: 1.00,
      safetyAndPickupNote: 'Always insist on Restaurant Award ($16.53/hr) or Retail Award ($15.64/hr) with formal payslips—never accept under-the-table cash rates.',
    },
    {
      name: 'Westfield North Lakes, Strathpine Centre & Hyperdome',
      region: 'Moreton Bay & Logan',
      suburb: 'North Lakes (4509) / Strathpine (4500) / Loganholme (4129)',
      majorTeenEmployers: ['Kmart', 'Target', 'BIG W', 'IKEA North Lakes', 'Event Cinemas', 'HOYTS', 'Coles', 'Woolworths', 'Chemist Warehouse', 'McDonald’s'],
      translinkAccess: 'Redcliffe Peninsula Line (Mango Hill / Strathpine stations) & M1 Loganholme Busway Station (50¢ flat fare)',
      roundTripFare: 1.00,
      safetyAndPickupNote: 'Dedicated parent kiss-and-ride bays near main food court and cinema entrances.',
    },
  ] as BrisbaneHiringPrecinct[],
  qldSchoolAndCareerIntegration: {
    year10SetPlan: {
      title: 'Year 10 Senior Education and Training (SET) Plan',
      authority: 'Queensland Curriculum and Assessment Authority (QCAA) & School Guidance Officer',
      summary: 'In Year 10 (around age 15), every Queensland student develops a personalised SET Plan with their school and parents to map out General vs Applied subjects, ATAR eligibility, VET certificates, and QCE credits (20 credits required, including 12 Core credits + mandatory QCAA Academic Integrity course on myQCE).',
    },
    workExperienceVsPaidTrials: {
      title: 'Unpaid School Work Experience vs Illegal Unpaid Job Trials',
      workExperienceAct: 'Under the Education (Work Experience) Act 1996 (Qld), students aged 14+ can undertake up to 30 days per calendar year of unpaid school work experience. A formal Work Experience Agreement MUST be signed by the student, parent, school principal, and host employer BEFORE starting so the student is legally covered by Department of Education / WorkCover Queensland insurance.',
      fairWorkTrialRule: 'Outside of a formal school Work Experience Agreement, an "unpaid trial" for a casual job can only last long enough to demonstrate basic physical skills (15–60 minutes under direct supervision). Being asked to work an unpaid 3-hour Friday night shift at a cafe or retail store is unlawful wage theft under the Fair Work Act 2009!',
    },
    schoolBasedApprenticeshipsAndTraineeships: {
      title: 'School-Based Apprenticeships & Traineeships (SATs) from Year 10 (Age 15)',
      minPaidWorkRequirement: 'Minimum 7.5 hours/week (or 50 days/year) of paid employment with an employer + formal training with a Supervising Registered Training Organisation (SRTO such as TAFE QLD).',
      qceCreditsAwarded: 'Up to 6 QCE credits for a School-Based Apprenticeship or up to 8 QCE credits for a completed Certificate III Traineeship (40% of your entire 20-credit QCE!).',
      vetisFunding: 'Under Queensland’s Vocational Education and Training in Schools (VETiS) program, eligible Certificate I and II qualifications are 100% fee-free for high school students.',
    },
  },
  healthcarePrivacyAndIdAt15: {
    medicareIndependence: {
      age: 15,
      forms: 'Services Australia Form MS011 (Application to copy or transfer from one Medicare card to another) or Form MS004, or online via myGov',
      copyVsTransferRule: 'CRITICAL PRO-TIP: Choose Option A ("Copy") on Form MS011 rather than a full removal, or register together for the Medicare Safety Net. Getting your own green card and unique card number ensures 100% medical privacy (your GP visits, scripts, and pathology NEVER show up on your parents’ myGov Medicare claims history under the Privacy Act 1988), while keeping you connected to your family’s Medicare Safety Net threshold!',
    },
    myHealthRecordControl: {
      age: 14,
      legislation: 'My Health Records Act 2012 (Cth)',
      rule: 'From age 14, a young person can take independent control of their My Health Record, removing parental "authorised representative" access so clinical records and prescriptions stay confidential.',
    },
    brisbaneHeadspaceNetwork: [
      { centre: 'headspace Woolloongabba', address: '66 Annerley Rd, Woolloongabba QLD 4102', phone: '(07) 3249 2222', corridor: 'Inner South (near Cross River Rail / Busway)', services: 'Free/bulk-billed GP, mental health, work & study support, sexual health (ages 12–25)' },
      { centre: 'headspace Indooroopilly', address: 'Level 1, 17 Station Rd, Indooroopilly QLD 4068', phone: '(07) 3157 1555', corridor: 'Western Suburbs (1 min from Indooroopilly Station)', services: 'Free/bulk-billed mental health, GP, work & study, dietitian (ages 12–25)' },
      { centre: 'headspace Nundah', address: '1264 Sandgate Rd, Nundah QLD 4012', phone: '(07) 3370 3900', corridor: 'Inner North / East (near Nundah Village & Station)', services: 'Free/bulk-billed counselling, GP/medical, vocational support (ages 12–25)' },
      { centre: 'headspace Strathpine', address: '441 Gympie Rd, Strathpine QLD 4500', phone: '(07) 3465 3000', corridor: 'Northside / Moreton Bay', services: 'Early intervention mental health, social groups, work & study (ages 12–25)' },
      { centre: 'headspace Meadowbrook', address: '260 Loganlea Rd, Meadowbrook QLD 4131', phone: '(07) 3804 4200', corridor: 'South / Logan Corridor (near Loganlea Station & Hospital)', services: 'Free/bulk-billed psychology, GP, work & education support (ages 12–25)' },
      { centre: 'headspace Capalaba', address: 'Shop 1 / 29-37 Moreton Bay Rd, Capalaba QLD 4157', phone: '1300 851 274', corridor: 'Redlands / Bayside East', services: 'Mental health, general health, work & study support (ages 12–25)' },
      { centre: 'headspace Inala', address: 'PCYC Inala, 37 Swallow St, Inala QLD 4077', phone: '(07) 3727 5000', corridor: 'South-West Corridor', services: 'General health, mental health, work & study support (ages 12–25)' },
    ] as BrisbaneHeadspaceCentre[],
    id100PointsCombo: {
      primary70Pts: 'Original Australian Birth Certificate (QLD Registry of Births, Deaths and Marriages) OR Australian Passport = 70 points',
      secondary40Pts: 'Current Queensland High School Photo Student ID Card (State, Catholic, or Independent school) = 40 points',
      supporting25Pts: 'Own Green Medicare Card (or family Medicare card) / Bank Debit Card = 25 points',
      totalPoints: 135,
      unlocks: 'Exceeds the 100-point AML/CTF threshold to verify a free ATO Tax File Number (TFN) at Australia Post and open an independent 5.80% p.a. BOQ Future Saver or 5.75% Newcastle Permanent account at age 15!',
    },
  },
} as const;
