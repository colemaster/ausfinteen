/**
 * Brisbane, QLD — reference data for the "Brisbane, QLD" location module.
 *
 * Sources (2026):
 *  - CoreLogic / SQM Research / ProperEasy (Brisbane median rents, early 2026)
 *  - Student Accommodation Council National Survey 2026 (median shared rent $286/wk within 5km of CBD)
 *  - amberstudent.com / studyau.au student cost-of-living guides (2026)
 *  - TransLink (concession Go Card fares & weekly caps)
 *  - Queensland Revenue Office (First Home Owner Grant $30k, transfer duty concessions)
 *  - RTA Queensland (4-week max bond, no rent threshold since 30 Sep 2024)
 *  - StudyAssist / UQ / QUT / Griffith (CSP fee bands, guaranteed ATAR)
 *  - QLD TMR / MAIC (rego = registration + traffic improvement fee + CTP)
 *  - Office of Industrial Relations (OIR) QLD — Child Employment Act 2006 & Form CE1
 *  - QCAA / Department of Education QLD — Year 10 SET Plan, SATs, QCE & Work Experience Act 1996
 *
 * All figures are verified reference data as at 6 November 2026 for education only,
 * NOT live quotes and NOT financial advice. Verify against official sources.
 */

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

export interface UniCourse {
  code: string;
  title: string;
  field: 'Engineering' | 'Health & Medicine' | 'Business & Commerce' | 'IT & Computer Science' | 'Law & Criminology' | 'Creative Arts' | 'Science & Environment' | 'Education';
  atarMin: number;
  atarMedian: number;
  duration: string;
  cspBandFee: number;
  careerOutcome: string;
  medianGraduateSalary: number;
  qtacCode?: string;
  studyMode?: string;
  prerequisites?: string;
}

export interface DetailedBrisbaneUni {
  code: string;
  name: string;
  tagline: string;
  worldRankQS: string;
  ausRank: string;
  campuses: Array<{ name: string; location: string; transitTip: string }>;
  enrollments: {
    total: number;
    undergrad: number;
    postgrad: number;
    domesticPct: number;
    internationalPct: number;
    femalePct: number;
    malePct: number;
    firstInFamilyPct: number;
    regionalRuralPct: number;
  };
  atarDetails: {
    overallMinATAR: number;
    overallMedianATAR: number;
    qtacCodePrefix: string;
    adjustmentFactors: string;
    offerRounds: string;
  };
  earlyOfferScheme: {
    name: string;
    criteria: string;
    deadline: string;
    guaranteedRanks: string;
  };
  specialistStrengths: string[];
  olympicRole2032: string;
  feesAndFinancials: {
    avgCSPAnnual: number;
    ssafAnnual: number;
    ssafAnnual2027?: number;
    scholarshipPool: string;
    hecsHelpEligible: boolean;
  };
  qiltMetrics: {
    fullTimeEmpPct: number;
    medianGraduateSalary: number;
    overallSatisfactionPct: number;
  };
  studentLife: {
    vibe: string;
    clubsCount: number;
    housingOptions: Array<{ type: string; weeklyCost: string; details: string }>;
  };
  recentNews: Array<{ headline: string; year: string; summary: string }>;
  top10Courses: UniCourse[];
  url: string;
  logoEmoji: string;
}

export interface BrisbaneUni {
  code: string;
  name: string;
  campuses: string;
  strength: string;
  cspBand: string;
  atar: string;
  scholarships: string;
  url: string;
}

/** Main Brisbane tertiary institutions for school leavers */
export const BRISBANE_UNIS: BrisbaneUni[] = [
  {
    code: 'UQ',
    name: 'University of Queensland',
    campuses: 'St Lucia (main) + Herston, Gatton',
    strength: 'Australia\'s top research university — law, medicine, engineering, science.',
    cspBand: '≈ $4,738–$17,399/yr',
    atar: '72–99.5 (varies by degree)',
    scholarships: 'Academic excellence & equity scholarships',
    url: 'https://study.uq.edu.au',
  },
  {
    code: 'QUT',
    name: 'Queensland University of Technology',
    campuses: 'Gardens Point + Kelvin Grove (both inner-city)',
    strength: 'Real-world, industry-linked degrees — nursing, business, IT, creative industries.',
    cspBand: '≈ $4,738–$17,399/yr + SSAF $373',
    atar: '70–85 (varies by degree)',
    scholarships: 'Vice-Chancellor\'s scholarships & equity support',
    url: 'https://www.qut.edu.au/study',
  },
  {
    code: 'GRIFFITH',
    name: 'Griffith University',
    campuses: 'Nathan + South Bank (Brisbane), plus Gold Coast & Logan',
    strength: 'Great practical degrees — health, music/arts (South Bank), business, science.',
    cspBand: '≈ $4,738–$17,399/yr + SSAF $373',
    atar: '68–88 (varies by degree)',
    scholarships: 'Griffith Remarkable & equity scholarships',
    url: 'https://www.griffith.edu.au/study',
  },
  {
    code: 'UniSC',
    name: 'UniSC Moreton Bay',
    campuses: 'Moreton Bay (Petrie station hub) + Sunshine Coast',
    strength: 'High-tech North Brisbane hub — nursing, IT, cyber security, allied health.',
    cspBand: '≈ $4,738–$17,399/yr + SSAF $373',
    atar: '60–85 (varies by degree)',
    scholarships: 'UniSC Merit & First-in-Family access grants',
    url: 'https://www.usc.edu.au/study',
  },
  {
    code: 'UniSQ',
    name: 'UniSQ Springfield & Ipswich',
    campuses: 'Springfield (Ipswich West) + Ipswich, Toowoomba',
    strength: '#1 in Australia for Graduate Starting Salaries — aviation, space, nursing, engineering.',
    cspBand: '≈ $4,738–$17,399/yr + SSAF $373',
    atar: '60–88 (varies by degree)',
    scholarships: 'UniSQ Vice-Chancellor & Regional Excellence',
    url: 'https://www.unisq.edu.au/study',
  },
  {
    code: 'ACU',
    name: 'Australian Catholic University',
    campuses: 'Banyo (North Brisbane)',
    strength: 'Top healthcare, nursing, education & paramedicine specialist campus.',
    cspBand: '≈ $4,738–$17,399/yr + SSAF $373 (nursing/education from $4,738)',
    atar: '60–92 (varies by degree)',
    scholarships: 'ACU Guarantee & Equity Scholarships',
    url: 'https://www.acu.edu.au/study',
  },
  {
    code: 'TAFE',
    name: 'TAFE Queensland',
    campuses: 'South Bank, Kangaroo Point, Mt Gravatt, Acacia Ridge',
    strength: 'Hands-on diplomas, certificates & apprenticeships — cheaper, faster, job-ready.',
    cspBand: 'From $0 (Fee-Free 2026) – $5,000/yr',
    atar: 'No ATAR required',
    scholarships: 'Fee-Free TAFE + VET Student Loans',
    url: 'https://tafeqld.edu.au',
  },
];

/** Comprehensive 2026/2027 Brisbane Tertiary Metrics Dataset */
export const DETAILED_BRISBANE_UNIS: DetailedBrisbaneUni[] = [
  {
    code: 'UQ',
    name: 'University of Queensland',
    tagline: "Australia's Top Go8 Research & Medical Powerhouse",
    worldRankQS: '#40 World (QS 2027)',
    ausRank: '#6 in Australia',
    logoEmoji: '🏰',
    url: 'https://study.uq.edu.au',
    campuses: [
      { name: 'St Lucia', location: 'St Lucia (7km CBD, riverside)', transitTip: '50c CityCat Ferry or Eleanor Schonell Bridge Busway' },
      { name: 'Herston', location: 'Herston (3km CBD, Royal Brisbane Hospital)', transitTip: 'Herston Busway Station direct' },
      { name: 'Gatton', location: 'Gatton (Lockyer Valley, 1hr West)', transitTip: 'UQ Inter-campus shuttle bus' },
    ],
    enrollments: {
      total: 57143, // 2024 Annual Report record (50,745 St Lucia; provisional ~60,173 in 2025 stats)
      undergrad: 38900,
      postgrad: 18243,
      domesticPct: 68,
      internationalPct: 32,
      femalePct: 54,
      malePct: 46,
      firstInFamilyPct: 21,
      regionalRuralPct: 18,
    },
    atarDetails: {
      overallMinATAR: 72.00,
      overallMedianATAR: 88.40,
      qtacCodePrefix: '70xxxx (UQ St Lucia / Herston)',
      adjustmentFactors: 'Up to +5 rank points via Subject Bonus (Maths Methods, Specialist, Physics, LOTE), Educational Access Scheme (EAS), and Rural Access Scheme.',
      offerRounds: 'Major QTAC December & January rounds; direct early offer pathways available.',
    },
    earlyOfferScheme: {
      name: 'UQ Guaranteed ATAR & Subject Incentive',
      criteria: 'Meet published ATAR threshold on first QTAC round + up to +5 subject bonus points.',
      deadline: 'December QTAC Major Offer Round',
      guaranteedRanks: 'Guaranteed place in 85%+ of undergraduate degrees when threshold met.',
    },
    specialistStrengths: [
      'Go8 Medical School, Dentistry & Pharmacy (Herston Health Precinct)',
      'World Top 5 Mineral & Mining Engineering (QS World Rankings)',
      'Advanced Finance & Economics with Bloomberg Trading Suites',
      'Veterinary Science & Agriscience at Gatton Campus',
    ],
    olympicRole2032: 'Official Olympic & Paralympic Training Hub — $120M Sports Science Institute at St Lucia',
    feesAndFinancials: {
      avgCSPAnnual: 9850,
      ssafAnnual: 373,
      ssafAnnual2027: 386,
      scholarshipPool: '$25M+ awarded annually in academic, sports & equity support',
      hecsHelpEligible: true,
    },
    qiltMetrics: {
      fullTimeEmpPct: 84.5,
      medianGraduateSalary: 78000,
      overallSatisfactionPct: 83.2,
    },
    studentLife: {
      vibe: 'Vibrant sandstone university experience with Great Court, UQ Union, lakes, and massive sports precincts.',
      clubsCount: 220,
      housingOptions: [
        { type: 'On-Campus Colleges', weeklyCost: '$450–$680/wk', details: 'Catered room, academic tutoring (Duchesne, Emmanuel, King\'s, St John\'s)' },
        { type: 'St Lucia Sharehouse', weeklyCost: '$300–$420/wk', details: 'Private room in student sharehouse within walking distance' },
        { type: 'Toowong / Guyatt Park', weeklyCost: '$280–$380/wk', details: 'Ferry/bus access 10 mins away' },
      ],
    },
    recentNews: [
      { headline: 'UQ Unveils $120M Brisbane 2032 Olympic Sports Science Institute', year: '2026', summary: 'State-of-the-art biomechanics and high-performance training center at St Lucia for 2032 Olympic athletes.' },
      { headline: 'UQ Green Hydrogen Fuel Cell Breakthrough Achieves Commercial Trial', year: '2026', summary: 'Engineers pioneer low-cost catalyst technology for clean energy export across Queensland.' },
      { headline: 'UQ Medical School Expands Regional Queensland Clinical Placements', year: '2026', summary: '$30M federal grant providing funded regional hospital rotations for junior doctors.' },
    ],
    top10Courses: [
      { code: 'UQ-ENG', title: 'Bachelor of Engineering (Honours)', field: 'Engineering', atarMin: 84.00, atarMedian: 93.10, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Civil, Mechanical, Mechatronics, Software Engineer', medianGraduateSalary: 78000 },
      { code: 'UQ-DEN', title: 'Bachelor of Dental Science (Honours)', field: 'Health & Medicine', atarMin: 99.00, atarMedian: 99.65, duration: '5 Years FT', cspBandFee: 13558, careerOutcome: 'Dentist, Dental Surgeon', medianGraduateSalary: 105000 },
      { code: 'UQ-LAW', title: 'Bachelor of Laws (Honours)', field: 'Law & Criminology', atarMin: 97.00, atarMedian: 98.20, duration: '4 Years FT', cspBandFee: 17399, careerOutcome: 'Solicitor, Barrister, Legal Counsel, Policy Advisor', medianGraduateSalary: 77000 },
      { code: 'UQ-CS', title: 'Bachelor of Computer Science', field: 'IT & Computer Science', atarMin: 84.00, atarMedian: 92.40, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Software Developer, AI Engineer, Data Scientist', medianGraduateSalary: 76000 },
      { code: 'UQ-MD', title: 'Doctor of Medicine (Provisional Pathway)', field: 'Health & Medicine', atarMin: 99.00, atarMedian: 99.70, duration: '7 Years FT', cspBandFee: 13558, careerOutcome: 'Medical Practitioner, Resident Doctor, Surgeon', medianGraduateSalary: 88000 },
      { code: 'UQ-AFE', title: 'Bachelor of Advanced Finance & Economics', field: 'Business & Commerce', atarMin: 98.00, atarMedian: 99.10, duration: '4 Years FT', cspBandFee: 17399, careerOutcome: 'Investment Banker, Quant Analyst, Economist', medianGraduateSalary: 92000 },
      { code: 'UQ-NURS', title: 'Bachelor of Nursing', field: 'Health & Medicine', atarMin: 76.00, atarMedian: 84.30, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Registered Nurse, Clinical Specialist', medianGraduateSalary: 78500 },
      { code: 'UQ-SCI', title: 'Bachelor of Science / Biomedical Science', field: 'Science & Environment', atarMin: 79.00, atarMedian: 87.50, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Biomedical Researcher, Geneticist, Lab Scientist', medianGraduateSalary: 68000 },
      { code: 'UQ-VET', title: 'Bachelor of Veterinary Science (Honours)', field: 'Science & Environment', atarMin: 96.00, atarMedian: 98.10, duration: '5 Years FT', cspBandFee: 13558, careerOutcome: 'Veterinary Surgeon, Livestock Specialist', medianGraduateSalary: 74000 },
      { code: 'UQ-PSYCH', title: 'Bachelor of Psychological Science (Honours)', field: 'Health & Medicine', atarMin: 87.00, atarMedian: 93.80, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Psychologist, Organisational Advisor', medianGraduateSalary: 69000 },
    ],
  },
  {
    code: 'QUT',
    name: 'Queensland University of Technology',
    tagline: 'The University for the Real World — Inner-City Tech & Industry Hub',
    worldRankQS: '#240 World (QS 2027)',
    ausRank: '#16 in Australia',
    logoEmoji: '🚀',
    url: 'https://www.qut.edu.au/study',
    campuses: [
      { name: 'Gardens Point', location: 'Brisbane CBD (adjacent to City Botanic Gardens)', transitTip: 'Walk across Goodwill Bridge or CBD South Bank bus/train' },
      { name: 'Kelvin Grove', location: 'Kelvin Grove (2km North of CBD)', transitTip: 'Dedicated QUT free shuttle bus connecting Gardens Point & KG' },
    ],
    enrollments: {
      total: 53100,
      undergrad: 41200,
      postgrad: 11900,
      domesticPct: 82,
      internationalPct: 18,
      femalePct: 52,
      malePct: 48,
      firstInFamilyPct: 29,
      regionalRuralPct: 22,
    },
    atarDetails: {
      overallMinATAR: 70.00,
      overallMedianATAR: 82.50,
      qtacCodePrefix: '40xxxx (QUT Gardens Point / Kelvin Grove)',
      adjustmentFactors: 'QUT Year 12 Bonus Scheme gives up to +5 rank points for Specialist Maths, Physics, Chemistry, LOTE, and QUT START extension study.',
      offerRounds: 'QUT Year 12 Offer Guarantee: hit the published threshold rank for early QTAC placement.',
    },
    earlyOfferScheme: {
      name: 'QUT Year 12 Offer Guarantee & START QUT',
      criteria: 'Hit published guaranteed ATAR threshold + up to +5 rank bonus points.',
      deadline: 'November / December QTAC Rounds',
      guaranteedRanks: 'Guaranteed place in Business, IT, Creative Industries, Science, Engineering.',
    },
    specialistStrengths: [
      'Centre for Robotics & Autonomous Systems (World-leading research)',
      'Hollywood-Grade Virtual Production LED Stage at Kelvin Grove',
      'Clinical Nursing, Paramedicine & Medical Imaging suites',
      'Triple-Crown Accredited Business School (Top 1% globally)',
    ],
    olympicRole2032: 'Digital Broadcast Media & Sports Technology Partner — Virtual Arenas & Analytics',
    feesAndFinancials: {
      avgCSPAnnual: 9550,
      ssafAnnual: 373,
      ssafAnnual2027: 386,
      scholarshipPool: '$18M+ Vice-Chancellor\'s & Equity Scholarships pool',
      hecsHelpEligible: true,
    },
    qiltMetrics: {
      fullTimeEmpPct: 86.1,
      medianGraduateSalary: 77000,
      overallSatisfactionPct: 84.5,
    },
    studentLife: {
      vibe: 'Modern, fast-paced inner-city campus life with high tech focus, QUT Guild, e-Sports arenas, and rooftop lounges.',
      clubsCount: 160,
      housingOptions: [
        { type: 'Kelvin Grove Student Village', weeklyCost: '$320–$450/wk', details: 'Fully furnished apartments right on campus' },
        { type: 'South Bank / Woolloongabba', weeklyCost: '$300–$420/wk', details: 'Quick walk or bus across Goodwill Bridge' },
        { type: 'Spring Hill / Herston', weeklyCost: '$270–$380/wk', details: 'Suburban rooms 15 mins to Kelvin Grove' },
      ],
    },
    recentNews: [
      { headline: 'QUT Opens $45M Virtual Production LED Stage at Kelvin Grove', year: '2026', summary: 'State-of-the-art Hollywood-grade filmmaking facility for film, animation, and gaming students.' },
      { headline: 'QUT Centre for Robotics Wins Global Autonomous Vehicle Challenge', year: '2026', summary: 'Engineering team showcases AI navigation for agriculture and emergency response.' },
      { headline: 'QUT Business School Awarded Triple Crown Accreditation Renewal', year: '2026', summary: 'Maintains elite top 1% global ranking for business and finance programs.' },
    ],
    top10Courses: [
      { code: 'QUT-IT', title: 'Bachelor of Information Technology (AI & Software)', field: 'IT & Computer Science', atarMin: 74.00, atarMedian: 83.50, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Software Architect, Cybersecurity Consultant, Data Engineer', medianGraduateSalary: 75000 },
      { code: 'QUT-NURS', title: 'Bachelor of Nursing', field: 'Health & Medicine', atarMin: 72.00, atarMedian: 81.00, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Clinical Nurse, Trauma Nurse, Emergency Care Specialist', medianGraduateSalary: 79000 },
      { code: 'QUT-BUS', title: 'Bachelor of Business (Finance / Marketing)', field: 'Business & Commerce', atarMin: 70.00, atarMedian: 78.40, duration: '3 Years FT', cspBandFee: 17399, careerOutcome: 'Financial Analyst, Marketing Director, Business Consultant', medianGraduateSalary: 72000 },
      { code: 'QUT-ENG', title: 'Bachelor of Engineering (Honours)', field: 'Engineering', atarMin: 82.00, atarMedian: 90.10, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Electrical, Renewable Energy, Structural Engineer', medianGraduateSalary: 77500 },
      { code: 'QUT-CI', title: 'Bachelor of Creative Industries', field: 'Creative Arts', atarMin: 70.00, atarMedian: 79.20, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Game Designer, Creative Producer, Digital Specialist', medianGraduateSalary: 62000 },
      { code: 'QUT-PARA', title: 'Bachelor of Paramedic Science', field: 'Health & Medicine', atarMin: 87.00, atarMedian: 93.40, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Ambulance Paramedic, Flight Rescue Officer', medianGraduateSalary: 84000 },
      { code: 'QUT-LAW', title: 'Bachelor of Laws (Honours)', field: 'Law & Criminology', atarMin: 85.00, atarMedian: 92.60, duration: '4 Years FT', cspBandFee: 17399, careerOutcome: 'Corporate Lawyer, Commercial Advocate, Legal Tech Developer', medianGraduateSalary: 75000 },
      { code: 'QUT-EDU', title: 'Bachelor of Education (Secondary)', field: 'Education', atarMin: 70.00, atarMedian: 77.80, duration: '4 Years FT', cspBandFee: 4738, careerOutcome: 'Secondary High School Teacher, STEM Educator', medianGraduateSalary: 78000 },
      { code: 'QUT-MEDIMG', title: 'Bachelor of Medical Imaging (Honours)', field: 'Health & Medicine', atarMin: 96.00, atarMedian: 98.40, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Radiographer, MRI Specialist, Medical Imaging Professional', medianGraduateSalary: 88000 },
      { code: 'QUT-DATA', title: 'Bachelor of Data Science', field: 'IT & Computer Science', atarMin: 78.00, atarMedian: 86.90, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Machine Learning Specialist, Analytics Consultant', medianGraduateSalary: 82000 },
    ],
  },
  {
    code: 'GRIFFITH',
    name: 'Griffith University',
    tagline: 'Practical, Innovative & Health-Focused University of SEQ',
    worldRankQS: '#230 World (QS 2027)',
    ausRank: '#15 in Australia',
    logoEmoji: '🌿',
    url: 'https://www.griffith.edu.au/study',
    campuses: [
      { name: 'Nathan', location: 'Nathan (12km South of CBD, eco-bushland setting)', transitTip: 'Southeast Busway to Griffith University Busway Station' },
      { name: 'South Bank', location: 'South Bank (Cultural Precinct)', transitTip: 'Walk from South Brisbane Train Station / CityCat' },
      { name: 'Gold Coast & Logan', location: 'South Coast Health & Knowledge Precinct', transitTip: 'G:link Light Rail direct to Gold Coast campus' },
    ],
    enrollments: {
      total: 44807, // 2024 Facts & Figures (down from 49,819 in 2020)
      undergrad: 34107,
      postgrad: 10700,
      domesticPct: 76,
      internationalPct: 24,
      femalePct: 57,
      malePct: 43,
      firstInFamilyPct: 34,
      regionalRuralPct: 25,
    },
    atarDetails: {
      overallMinATAR: 65.00,
      overallMedianATAR: 78.20,
      qtacCodePrefix: '20xxxx (Griffith Brisbane & Gold Coast)',
      adjustmentFactors: 'Up to +6 rank points via Griffith Bonus Scheme (Subject bonuses, Educational Access, Regional preference).',
      offerRounds: 'Griffith Guaranteed Admission scheme for Year 12 leavers hitting published threshold ranks.',
    },
    earlyOfferScheme: {
      name: 'Griffith Guaranteed Admission & Early Offer',
      criteria: 'Achieve guaranteed threshold ATAR or complete Griffith Head Start subjects (+2 rank points).',
      deadline: 'Mid-November QTAC Early Offer Round',
      guaranteedRanks: 'Guaranteed admission across 100+ high-demand undergraduate degrees.',
    },
    specialistStrengths: [
      'Queensland Conservatorium of Music (South Bank Cultural Precinct)',
      'Griffith Film School (Top creative & animation hub in Australia)',
      'Gold Coast Health & Knowledge Precinct (Allied health & pharmacy)',
      'Marine Biology, Coastal Ecology & Reef Conservation',
    ],
    olympicRole2032: 'Aquatic High Performance Centre & Climate-Positive Village Operations Partner',
    feesAndFinancials: {
      avgCSPAnnual: 9200,
      ssafAnnual: 373,
      ssafAnnual2027: 386,
      scholarshipPool: '$15M+ Griffith Remarkable & First Peoples scholarship pool',
      hecsHelpEligible: true,
    },
    qiltMetrics: {
      fullTimeEmpPct: 83.8,
      medianGraduateSalary: 77800,
      overallSatisfactionPct: 85.1,
    },
    studentLife: {
      vibe: 'Relaxed, friendly community environment with bushland trails at Nathan and vibrant cultural hub at South Bank.',
      clubsCount: 140,
      housingOptions: [
        { type: 'Nathan Campus Residential Colleges', weeklyCost: '$260–$380/wk', details: 'On-campus rooms surrounded by Toohey Forest' },
        { type: 'Annerley / Tarragindi Sharehouse', weeklyCost: '$240–$350/wk', details: 'Affordable student living 10 mins busway to Nathan' },
        { type: 'South Bank Apartments', weeklyCost: '$380–$520/wk', details: 'Urban living for arts & conservatorium students' },
      ],
    },
    recentNews: [
      { headline: 'Griffith Opens $85M Health & Micro-Genomics Facility', year: '2026', summary: 'Advanced research center targeting vaccine development and personalised cancer therapies.' },
      { headline: 'Queensland Conservatorium at South Bank Celebrates 70th Anniversary', year: '2026', summary: 'Renowned music hub launches 2026 concert series featuring world-class alumni performers.' },
      { headline: 'Griffith Ranks #1 in QLD for Climate Action & Sustainability in Times Higher Ed', year: '2026', summary: 'Recognized for carbon-neutral campus operations and Toohey Forest conservation.' },
    ],
    top10Courses: [
      { code: 'GRIFF-MED', title: 'Bachelor of Medical Science (MD Pathway)', field: 'Health & Medicine', atarMin: 99.00, atarMedian: 99.75, duration: '2 Years Accelerated', cspBandFee: 13558, careerOutcome: 'Doctor, Medical Officer, Clinical Specialist', medianGraduateSalary: 87000 },
      { code: 'GRIFF-NURS', title: 'Bachelor of Nursing', field: 'Health & Medicine', atarMin: 68.00, atarMedian: 77.50, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Registered Nurse, Acute Care Specialist', medianGraduateSalary: 78000 },
      { code: 'GRIFF-CRIM', title: 'Bachelor of Criminology & Criminal Justice', field: 'Law & Criminology', atarMin: 65.00, atarMedian: 74.20, duration: '3 Years FT', cspBandFee: 17399, careerOutcome: 'Intelligence Analyst, Corrective Officer, Crime Prevention Officer', medianGraduateSalary: 66000 },
      { code: 'GRIFF-FILM', title: 'Bachelor of Film & Screen Media Production', field: 'Creative Arts', atarMin: 68.00, atarMedian: 78.00, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Cinematographer, Editor, Film Director', medianGraduateSalary: 58000 },
      { code: 'GRIFF-MAR', title: 'Bachelor of Marine Science', field: 'Science & Environment', atarMin: 68.00, atarMedian: 76.40, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Marine Biologist, Coastal Manager, Reef Ecologist', medianGraduateSalary: 67000 },
      { code: 'GRIFF-BUS', title: 'Bachelor of Business', field: 'Business & Commerce', atarMin: 65.00, atarMedian: 73.80, duration: '3 Years FT', cspBandFee: 17399, careerOutcome: 'Event Manager, HR Consultant, Financial Advisor', medianGraduateSalary: 69000 },
      { code: 'GRIFF-PHYSIO', title: 'Bachelor of Physiotherapy', field: 'Health & Medicine', atarMin: 94.00, atarMedian: 97.10, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Sports Physiotherapist, Hospital Rehabilitation Specialist', medianGraduateSalary: 82000 },
      { code: 'GRIFF-MUS', title: 'Bachelor of Music (Qld Conservatorium)', field: 'Creative Arts', atarMin: 65.00, atarMedian: 75.00, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Professional Musician, Composer, Music Educator', medianGraduateSalary: 60000 },
      { code: 'GRIFF-SE', title: 'Bachelor of Software Engineering (Honours)', field: 'IT & Computer Science', atarMin: 75.00, atarMedian: 84.60, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Full Stack Engineer, Systems Architect', medianGraduateSalary: 76000 },
      { code: 'GRIFF-ENV', title: 'Bachelor of Environmental Science', field: 'Science & Environment', atarMin: 65.00, atarMedian: 74.00, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Environmental Consultant, Sustainability Officer', medianGraduateSalary: 66500 },
    ],
  },
  {
    code: 'UniSC',
    name: 'University of the Sunshine Coast (Moreton Bay)',
    tagline: 'Fastest-Growing High-Tech Campus Hub in North Brisbane',
    worldRankQS: 'Outside QS top-1000 (1001–1200 band)',
    ausRank: '#1 in QLD for Overall Experience (QILT)',
    logoEmoji: '☀️',
    url: 'https://www.usc.edu.au/study',
    campuses: [
      { name: 'Moreton Bay (Petrie)', location: 'Petrie (25 min Train North of Brisbane CBD)', transitTip: 'Immediate 2-min walk from Petrie Train Station' },
      { name: 'Sunshine Coast', location: 'Sippy Downs (Sunshine Coast)', transitTip: 'Direct highway/bus connection' },
    ],
    enrollments: {
      total: 20782, // Key Statistics Feb 2026 cut (Sunshine Coast 11,104; Moreton Bay 5,905)
      undergrad: 16800,
      postgrad: 3982,
      domesticPct: 89,
      internationalPct: 11,
      femalePct: 61,
      malePct: 39,
      firstInFamilyPct: 46,
      regionalRuralPct: 38,
    },
    atarDetails: {
      overallMinATAR: 60.00,
      overallMedianATAR: 72.50,
      qtacCodePrefix: '30xxxx (UniSC Moreton Bay & Sunshine Coast)',
      adjustmentFactors: 'Up to +6 rank points via UniSC Access Scheme, Regional preference, and Subject bonuses.',
      offerRounds: 'Early offer pathway available in September/October via school recommendation.',
    },
    earlyOfferScheme: {
      name: 'UniSC Early Offer Guarantee',
      criteria: 'Principal recommendation based on Year 12 Term 3 results before final ATARs release.',
      deadline: 'October Early Offer Round',
      guaranteedRanks: 'Early unconditional offers across Moreton Bay & Sunshine Coast degrees.',
    },
    specialistStrengths: [
      'Direct Petrie Train Station Transit Hub (Zero-commute campus access)',
      '#1 in QLD for Student Experience & Teaching Quality (QILT Survey)',
      'Advanced $100M Bio-Engineering, Paramedicine & Nursing Super-Labs',
      'Dedicated Cyber Security Operations & Data Intelligence Centre',
    ],
    olympicRole2032: 'Sunshine Coast Olympic Basketball, Cycling & Athlete Recovery Centre Partnerships',
    feesAndFinancials: {
      avgCSPAnnual: 8900,
      ssafAnnual: 373,
      ssafAnnual2027: 386,
      scholarshipPool: '$8M+ access & merit scholarship funding',
      hecsHelpEligible: true,
    },
    qiltMetrics: {
      fullTimeEmpPct: 85.4,
      medianGraduateSalary: 74500,
      overallSatisfactionPct: 88.7,
    },
    studentLife: {
      vibe: 'Modern, highly accessible campus environment with brand new super-labs, collaborative study pods, and 50c train access.',
      clubsCount: 85,
      housingOptions: [
        { type: 'Petrie / Lawnton Sharehouses', weeklyCost: '$220–$320/wk', details: 'Affordable rooms near Petrie station' },
        { type: 'Strathpine / Chermside', weeklyCost: '$250–$350/wk', details: '10–15 min train ride to Petrie campus' },
      ],
    },
    recentNews: [
      { headline: 'UniSC Moreton Bay Completes Stage 2 $100M Bio-Engineering Labs', year: '2026', summary: 'State-of-the-art medical science facilities serving Moreton Bay and North Brisbane school leavers.' },
      { headline: 'UniSC Ranks #1 in Queensland for Student Experience for 4th Consecutive Year', year: '2026', summary: 'National QILT survey highlights small class sizes and accessible academic mentors.' },
      { headline: 'UniSC Partners with Moreton Bay City Council for Innovation Precinct', year: '2026', summary: 'New tech incubator creating 500 local graduate job placements.' },
    ],
    top10Courses: [
      { code: 'USC-NURS', title: 'Bachelor of Nursing Science', field: 'Health & Medicine', atarMin: 65.00, atarMedian: 74.00, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Registered Nurse, Clinical Care Specialist', medianGraduateSalary: 78000 },
      { code: 'USC-CS', title: 'Bachelor of Computer Science', field: 'IT & Computer Science', atarMin: 65.00, atarMedian: 73.50, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Software Engineer, Mobile App Developer', medianGraduateSalary: 73500 },
      { code: 'USC-CYBER', title: 'Bachelor of Cyber Security', field: 'IT & Computer Science', atarMin: 65.00, atarMedian: 75.20, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Cyber Security Analyst, Threat Hunter', medianGraduateSalary: 79000 },
      { code: 'USC-BUS', title: 'Bachelor of Business', field: 'Business & Commerce', atarMin: 60.00, atarMedian: 69.80, duration: '3 Years FT', cspBandFee: 17399, careerOutcome: 'Business Analyst, Marketing Specialist', medianGraduateSalary: 68000 },
      { code: 'USC-OT', title: 'Bachelor of Occupational Therapy (Honours)', field: 'Health & Medicine', atarMin: 78.00, atarMedian: 85.00, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Occupational Therapist, Rehabilitation Specialist', medianGraduateSalary: 76000 },
      { code: 'USC-BIOMED', title: 'Bachelor of Biomedical Science', field: 'Science & Environment', atarMin: 60.00, atarMedian: 70.40, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Medical Lab Scientist, Biotechnology Researcher', medianGraduateSalary: 65000 },
      { code: 'USC-EDU', title: 'Bachelor of Primary Education', field: 'Education', atarMin: 65.00, atarMedian: 73.00, duration: '4 Years FT', cspBandFee: 4738, careerOutcome: 'Primary School Teacher, Educational Mentor', medianGraduateSalary: 76500 },
      { code: 'USC-ECO', title: 'Bachelor of Animal Ecology', field: 'Science & Environment', atarMin: 60.00, atarMedian: 71.00, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Wildlife Biologist, Conservation Officer', medianGraduateSalary: 63000 },
      { code: 'USC-SW', title: 'Bachelor of Social Work', field: 'Health & Medicine', atarMin: 60.00, atarMedian: 68.50, duration: '4 Years FT', cspBandFee: 4738, careerOutcome: 'Social Worker, Youth Advocate, Community Leader', medianGraduateSalary: 71000 },
      { code: 'USC-CRIM', title: 'Bachelor of Criminology & Justice', field: 'Law & Criminology', atarMin: 60.00, atarMedian: 67.90, duration: '3 Years FT', cspBandFee: 17399, careerOutcome: 'Justice Officer, Policy Developer, Youth Justice Specialist', medianGraduateSalary: 65000 },
    ],
  },
  {
    code: 'UniSQ',
    name: 'University of Southern Queensland (Springfield & Ipswich)',
    tagline: 'Western Corridor Leader in Space, Aviation & Allied Health',
    worldRankQS: '#351-400 QS 2026/2027',
    ausRank: '#1 in Australia for Graduate Starting Salaries (QILT)',
    logoEmoji: '✈️',
    url: 'https://www.unisq.edu.au/study',
    campuses: [
      { name: 'Springfield', location: 'Greater Springfield (25km West of CBD)', transitTip: 'Springfield Central Train Station direct' },
      { name: 'Ipswich', location: 'Ipswich (Historic medical campus)', transitTip: 'Short bus ride from Ipswich Station' },
    ],
    enrollments: {
      total: 27200,
      undergrad: 19800,
      postgrad: 7400,
      domesticPct: 84,
      internationalPct: 16,
      femalePct: 56,
      malePct: 44,
      firstInFamilyPct: 42,
      regionalRuralPct: 45,
    },
    atarDetails: {
      overallMinATAR: 60.00,
      overallMedianATAR: 74.00,
      qtacCodePrefix: '10xxxx (UniSQ Springfield & Ipswich)',
      adjustmentFactors: 'Up to +6 rank points via UniSQ Access & Regional School bonus scheme.',
      offerRounds: 'Early offer scheme via school principal recommendation in September.',
    },
    earlyOfferScheme: {
      name: 'UniSQ Accelerated Early Offer & Principal Recommendation',
      criteria: 'Year 12 school recommendation + subject achievement in English and Maths.',
      deadline: 'September / October Early Offer Round',
      guaranteedRanks: 'Unconditional early offers for aviation, engineering, nursing and business.',
    },
    specialistStrengths: [
      '#1 in Australia for Graduate Starting Salaries ($87,100 QILT GOS Median / $83,300 prior GOS benchmark)',
      'Commercial-grade Boeing 737 Flight Simulators at Springfield',
      'Aerospace, Space Propulsion & Rocketry Research Hub',
      'High-Fidelity Simulated Hospital Wards replicating real ambulance intakes',
    ],
    olympicRole2032: 'Aviation Transport, Regional Logistics & Athlete Travel Coordinator',
    feesAndFinancials: {
      avgCSPAnnual: 8950,
      ssafAnnual: 373,
      ssafAnnual2027: 386,
      scholarshipPool: '$10M+ Regional & Industry Excellence scholarships',
      hecsHelpEligible: true,
    },
    qiltMetrics: {
      fullTimeEmpPct: 87.9,
      medianGraduateSalary: 87100,
      overallSatisfactionPct: 85.0,
    },
    studentLife: {
      vibe: 'Industry-linked, highly supportive campus culture with world-class flight simulators and clinical simulation wards.',
      clubsCount: 70,
      housingOptions: [
        { type: 'Springfield Central Apartments', weeklyCost: '$260–$360/wk', details: 'Modern apartments near Orion Shopping Centre & UniSQ' },
        { type: 'Ipswich Sharehouses', weeklyCost: '$200–$300/wk', details: 'Very affordable housing options in historic Ipswich' },
      ],
    },
    recentNews: [
      { headline: 'UniSQ Ranked #1 in Australia for Graduate Starting Salaries in QILT 2026', year: '2026', summary: 'Graduates achieve national top median salary of $87,100 thanks to practical industry training.' },
      { headline: 'UniSQ Springfield Opens $40M Boeing 737 Flight Simulator & Space Hub', year: '2026', summary: 'Aviation students train on commercial-grade flight simulators for major Australian airlines.' },
      { headline: 'UniSQ Ipswich Expands Nursing & Paramedicine Simulation Hospital Wards', year: '2026', summary: 'New emergency medical training suite replicating real QAS ambulance responses.' },
    ],
    top10Courses: [
      { code: 'USQ-AV', title: 'Bachelor of Aviation (Flight Operations)', field: 'Engineering', atarMin: 68.00, atarMedian: 77.00, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Commercial Airline Pilot, Flight Operations Manager', medianGraduateSalary: 88000 },
      { code: 'USQ-NURS', title: 'Bachelor of Nursing', field: 'Health & Medicine', atarMin: 65.00, atarMedian: 73.50, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Registered Nurse, Clinical Nurse Consultant', medianGraduateSalary: 79500 },
      { code: 'USQ-ENG', title: 'Bachelor of Engineering (Honours)', field: 'Engineering', atarMin: 70.00, atarMedian: 80.20, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Civil, Mechanical, Mechatronic Engineer', medianGraduateSalary: 81000 },
      { code: 'USQ-IT', title: 'Bachelor of Information Technology', field: 'IT & Computer Science', atarMin: 62.00, atarMedian: 71.00, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Network Administrator, Systems Specialist', medianGraduateSalary: 74000 },
      { code: 'USQ-PARA', title: 'Bachelor of Paramedicine', field: 'Health & Medicine', atarMin: 80.00, atarMedian: 88.50, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Ambulance Paramedic, Emergency Responder', medianGraduateSalary: 85000 },
      { code: 'USQ-SURV', title: 'Bachelor of Spatial Science / Surveying', field: 'Engineering', atarMin: 65.00, atarMedian: 74.00, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Licensed Surveyor, GIS Mapping Specialist', medianGraduateSalary: 84000 },
      { code: 'USQ-BUS', title: 'Bachelor of Business', field: 'Business & Commerce', atarMin: 60.00, atarMedian: 68.00, duration: '3 Years FT', cspBandFee: 17399, careerOutcome: 'Accountant, HR Officer, Business Analyst', medianGraduateSalary: 70000 },
      { code: 'USQ-AGRI', title: 'Bachelor of Agricultural Science', field: 'Science & Environment', atarMin: 62.00, atarMedian: 70.50, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Agronomist, Agricultural Technologist', medianGraduateSalary: 72000 },
      { code: 'USQ-EDU', title: 'Bachelor of Education (Secondary)', field: 'Education', atarMin: 65.00, atarMedian: 72.40, duration: '4 Years FT', cspBandFee: 4738, careerOutcome: 'Secondary High School Teacher', medianGraduateSalary: 77000 },
      { code: 'USQ-PSYCH', title: 'Bachelor of Psychology (Honours)', field: 'Health & Medicine', atarMin: 75.00, atarMedian: 83.00, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Registered Psychologist, Human Factors Specialist', medianGraduateSalary: 70000 },
    ],
  },
  {
    code: 'ACU',
    name: 'Australian Catholic University (Banyo)',
    tagline: "Brisbane's Top Healthcare, Nursing & Education Campus",
    worldRankQS: 'Top 80 World for Nursing & Education (QS 2026/2027)',
    ausRank: '#1 in Australia for Graduate Employer Satisfaction (QILT)',
    logoEmoji: '🩺',
    url: 'https://www.acu.edu.au/study',
    campuses: [
      { name: 'Banyo', location: 'Banyo (12km North of Brisbane CBD)', transitTip: 'Direct shuttle bus from Toombul & Earnshaw Train Station' },
    ],
    enrollments: {
      total: 34983, // 2024 Annual Report national (26,356 undergrad incl. 29,165 domestic)
      undergrad: 26356,
      postgrad: 8627,
      domesticPct: 88,
      internationalPct: 12,
      femalePct: 71,
      malePct: 29,
      firstInFamilyPct: 36,
      regionalRuralPct: 28,
    },
    atarDetails: {
      overallMinATAR: 60.00,
      overallMedianATAR: 75.50,
      qtacCodePrefix: '50xxxx (ACU Banyo)',
      adjustmentFactors: 'Up to +5 rank points via ACU Guarantee scheme, Access ACU, and Subject bonus points.',
      offerRounds: 'ACU Guarantee early offers released in September before final Year 12 exams.',
    },
    earlyOfferScheme: {
      name: 'ACU Guarantee Scheme',
      criteria: 'Assessed on Year 11 results + personal statement / community service experience.',
      deadline: 'September Early Offer Round (prior to Year 12 exams)',
      guaranteedRanks: 'Early conditional/unconditional offers for Nursing, Paramedicine, Physio, Teaching.',
    },
    specialistStrengths: [
      '#1 Nationally for Employer Satisfaction in QILT Survey',
      'Top 80 in World for Nursing & Education (QS Subject Rankings)',
      'Clinical Paramedic Response & Acute Care simulation suites',
      '100% Renewable Solar-Powered Banyo Campus Operation',
    ],
    olympicRole2032: 'High Performance Sport Science & Athlete Physiotherapy Rehabilitation Provider',
    feesAndFinancials: {
      avgCSPAnnual: 8750,
      ssafAnnual: 373,
      ssafAnnual2027: 386,
      scholarshipPool: '$12M+ ACU Guarantee & Community Leadership scholarships',
      hecsHelpEligible: true,
    },
    qiltMetrics: {
      fullTimeEmpPct: 86.8,
      medianGraduateSalary: 76900,
      overallSatisfactionPct: 86.2,
    },
    studentLife: {
      vibe: 'Tight-knit, supportive campus community set amidst historic brick buildings and sprawling ovals.',
      clubsCount: 65,
      housingOptions: [
        { type: 'Banyo / Nundah Sharehouse', weeklyCost: '$240–$340/wk', details: 'Suburban student sharehouses near train station' },
        { type: 'Chermside Student Rooms', weeklyCost: '$250–$350/wk', details: 'Direct bus link to Banyo campus' },
      ],
    },
    recentNews: [
      { headline: 'ACU Banyo Opens $35M Health Sciences & Paramedicine Simulation Centre', year: '2026', summary: 'High-fidelity hospital wards and emergency response suites for nursing & paramedic training.' },
      { headline: 'ACU Ranks #1 Nationally for Employer Satisfaction in QILT Survey 2026', year: '2026', summary: 'Employers praise ACU nursing and education graduates for clinical readiness and ethics.' },
      { headline: 'ACU Banyo Campus Achieves 100% Renewable Solar Power Operation', year: '2026', summary: 'Roof-mounted solar array generates complete campus energy needs.' },
    ],
    top10Courses: [
      { code: 'ACU-NURS', title: 'Bachelor of Nursing', field: 'Health & Medicine', atarMin: 65.00, atarMedian: 74.50, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Registered Nurse, Clinical Nurse Specialist', medianGraduateSalary: 79000 },
      { code: 'ACU-PARA', title: 'Bachelor of Paramedicine', field: 'Health & Medicine', atarMin: 82.00, atarMedian: 89.00, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Ambulance Paramedic, Emergency Responder', medianGraduateSalary: 84500 },
      { code: 'ACU-PHYSIO', title: 'Bachelor of Physiotherapy', field: 'Health & Medicine', atarMin: 92.00, atarMedian: 96.20, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Physiotherapist, Rehabilitation Consultant', medianGraduateSalary: 81500 },
      { code: 'ACU-OT', title: 'Bachelor of Occupational Therapy', field: 'Health & Medicine', atarMin: 78.00, atarMedian: 85.40, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Occupational Therapist, Paediatric Specialist', medianGraduateSalary: 75500 },
      { code: 'ACU-PRIM', title: 'Bachelor of Primary Education', field: 'Education', atarMin: 65.00, atarMedian: 73.10, duration: '4 Years FT', cspBandFee: 4738, careerOutcome: 'Primary School Teacher, Curriculum Specialist', medianGraduateSalary: 77000 },
      { code: 'ACU-SPEECH', title: 'Bachelor of Speech Pathology', field: 'Health & Medicine', atarMin: 80.00, atarMedian: 87.00, duration: '4 Years FT', cspBandFee: 9537, careerOutcome: 'Speech Pathologist, Communication Specialist', medianGraduateSalary: 76000 },
      { code: 'ACU-SPORT', title: 'Bachelor of High Performance Sport / Exercise Science', field: 'Health & Medicine', atarMin: 65.00, atarMedian: 73.80, duration: '3 Years FT', cspBandFee: 9537, careerOutcome: 'Sports Scientist, Strength & Conditioning Coach', medianGraduateSalary: 68000 },
      { code: 'ACU-SW', title: 'Bachelor of Social Work', field: 'Health & Medicine', atarMin: 60.00, atarMedian: 68.00, duration: '4 Years FT', cspBandFee: 4738, careerOutcome: 'Social Worker, Family Services Officer', medianGraduateSalary: 71500 },
      { code: 'ACU-YOUTH', title: 'Bachelor of Youth Work', field: 'Health & Medicine', atarMin: 60.00, atarMedian: 66.50, duration: '3 Years FT', cspBandFee: 4738, careerOutcome: 'Youth Worker, Community Project Leader', medianGraduateSalary: 64000 },
      { code: 'ACU-INCEDU', title: 'Bachelor of Inclusive Education', field: 'Education', atarMin: 65.00, atarMedian: 71.50, duration: '4 Years FT', cspBandFee: 4738, careerOutcome: 'Special Needs Teacher, Inclusive Education Advisor', medianGraduateSalary: 77500 },
    ],
  },
  {
    code: 'TAFE',
    name: 'TAFE Queensland (Brisbane & SEQ)',
    tagline: 'Practical VET Diplomas, Certificates & Accelerated Pathways to Uni',
    worldRankQS: '#1 Vocational Training Provider in Queensland',
    ausRank: '88.5% Graduate Employment & Study Rate',
    logoEmoji: '🛠️',
    url: 'https://tafeqld.edu.au',
    campuses: [
      { name: 'South Bank', location: 'South Bank (Cultural precinct)', transitTip: 'Walk from South Bank train/busway station' },
      { name: 'Kangaroo Point', location: 'Kangaroo Point (Engineering & Maritime)', transitTip: 'CityHopper Ferry or Bus' },
      { name: 'Mt Gravatt & Acacia Ridge', location: 'Acacia Ridge (Trades & Automotive)', transitTip: 'Direct bus connection' },
    ],
    enrollments: {
      total: 139000, // 2024-25 Annual Report (420 programs, 60+ locations, 29,700 apprentices/trainees)
      undergrad: 129000,
      postgrad: 10000,
      domesticPct: 93,
      internationalPct: 7,
      femalePct: 51,
      malePct: 49,
      firstInFamilyPct: 52,
      regionalRuralPct: 41,
    },
    atarDetails: {
      overallMinATAR: 0,
      overallMedianATAR: 0,
      qtacCodePrefix: 'Direct TAFE Application / QTAC',
      adjustmentFactors: 'No ATAR required! Completion of Year 12, Certificate III/IV or work experience guarantees admission.',
      offerRounds: 'Rolling intakes in February, July, and October.',
    },
    earlyOfferScheme: {
      name: 'TAFE Direct Guaranteed Admission & Uni Articulation',
      criteria: 'Zero ATAR required. Direct online enrollment via TAFE QLD or QTAC.',
      deadline: 'Rolling semester intakes (Feb / July / Oct)',
      guaranteedRanks: '100% Guaranteed admission to Diploma + 1 year credit transfer to UQ, QUT, Griffith.',
    },
    specialistStrengths: [
      'Fee-Free TAFE Queensland for Under-25s in Priority Skills Shortages',
      'Direct guaranteed articulation pathways into 2nd year of university',
      'Advanced Acacia Ridge Trades & Electrotechnology Complex',
      'South Bank Digital Design, Film & eSports Studio Labs',
    ],
    olympicRole2032: 'Official Trades, Construction & Hospitality Workforce Training Pipeline for 2032 Games',
    feesAndFinancials: {
      avgCSPAnnual: 3200,
      ssafAnnual: 0,
      ssafAnnual2027: 0,
      scholarshipPool: 'Fee-Free TAFE Queensland scheme covers 100% of tuition for eligible priority courses',
      hecsHelpEligible: false,
    },
    qiltMetrics: {
      fullTimeEmpPct: 88.5,
      medianGraduateSalary: 71500,
      overallSatisfactionPct: 89.2,
    },
    studentLife: {
      vibe: 'Hands-on practical training in workshops, simulated hospital wards, commercial kitchens, and digital labs.',
      clubsCount: 30,
      housingOptions: [
        { type: 'Brisbane Sharehouses', weeklyCost: '$220–$340/wk', details: 'Flexibility across suburbs close to TAFE campuses' },
      ],
    },
    recentNews: [
      { headline: 'Fee-Free TAFE Queensland Extended for 2026/2027 Priority Skill Shortage Degrees', year: '2026', summary: '10,000+ fee-free places available for Queensland school leavers in Nursing, IT, Trades, and Early Childhood.' },
      { headline: 'TAFE QLD Direct Uni Pathways Guarantee Full Credit Transfer to UQ, QUT & Griffith', year: '2026', summary: 'Complete a 1-year TAFE Diploma and enter 2nd year of university with zero ATAR required.' },
      { headline: 'TAFE QLD South Bank Opens $25M Digital Design & eSports Arena', year: '2026', summary: 'State-of-the-art graphics, 3D animation, and broadcast media production labs.' },
    ],
    top10Courses: [
      { code: 'TAFE-NURS', title: 'Diploma of Nursing (Enrolled Nurse)', field: 'Health & Medicine', atarMin: 0, atarMedian: 0, duration: '1.5 Years FT', cspBandFee: 4200, careerOutcome: 'Enrolled Nurse in Public/Private Hospitals', medianGraduateSalary: 68000 },
      { code: 'TAFE-IT', title: 'Diploma of Information Technology (Cyber & Networking)', field: 'IT & Computer Science', atarMin: 0, atarMedian: 0, duration: '1 Year FT', cspBandFee: 3800, careerOutcome: 'IT Support Specialist, Junior Cyber Analyst', medianGraduateSalary: 70000 },
      { code: 'TAFE-BUS', title: 'Diploma of Business', field: 'Business & Commerce', atarMin: 0, atarMedian: 0, duration: '1 Year FT', cspBandFee: 3200, careerOutcome: 'Office Manager, Business Administrator', medianGraduateSalary: 62000 },
      { code: 'TAFE-ECE', title: 'Diploma of Early Childhood Education & Care', field: 'Education', atarMin: 0, atarMedian: 0, duration: '1 Year FT', cspBandFee: 2800, careerOutcome: 'Childcare Director, Early Childhood Educator', medianGraduateSalary: 60000 },
      { code: 'TAFE-DES', title: 'Diploma of Graphic Design', field: 'Creative Arts', atarMin: 0, atarMedian: 0, duration: '1 Year FT', cspBandFee: 4500, careerOutcome: 'Graphic Designer, UI/UX Junior Developer', medianGraduateSalary: 58000 },
      { code: 'TAFE-CYBER', title: 'Certificate IV in Cyber Security', field: 'IT & Computer Science', atarMin: 0, atarMedian: 0, duration: '6 Months FT', cspBandFee: 2500, careerOutcome: 'Cyber Security Operations Junior', medianGraduateSalary: 65000 },
      { code: 'TAFE-COMM', title: 'Diploma of Community Services', field: 'Health & Medicine', atarMin: 0, atarMedian: 0, duration: '1 Year FT', cspBandFee: 3500, careerOutcome: 'Case Worker, Community Support Specialist', medianGraduateSalary: 64000 },
      { code: 'TAFE-ELEC', title: 'Certificate III in Electrotechnology (Electrician)', field: 'Engineering', atarMin: 0, atarMedian: 0, duration: '4 Years Apprenticeship', cspBandFee: 1200, careerOutcome: 'Licensed Electrician, Electrical Tradesperson', medianGraduateSalary: 82000 },
      { code: 'TAFE-EVENT', title: 'Diploma of Events & Hospitality Management', field: 'Business & Commerce', atarMin: 0, atarMedian: 0, duration: '1 Year FT', cspBandFee: 3600, careerOutcome: 'Event Coordinator, Venue Manager', medianGraduateSalary: 59000 },
      { code: 'TAFE-ENG', title: 'Diploma of Engineering Technical', field: 'Engineering', atarMin: 0, atarMedian: 0, duration: '1.5 Years FT', cspBandFee: 4100, careerOutcome: 'Engineering Technician, CAD Draftsperson', medianGraduateSalary: 74000 },
    ],
  },
];

/** HECS-HELP student contribution amounts 2026 (per StudyAssist, 1 Jan 2026) */
export const HECS_BANDS_2026 = [
  { band: 'Cluster 1 — Law, accounting, administration, economics, commerce, communications, society & culture', fee: 17399, label: '≈ $17,399/yr' },
  { band: 'Cluster 2a — Education, clinical psychology, English, mathematics, statistics', fee: 4738, label: '≈ $4,738/yr' },
  { band: 'Cluster 2b — Allied health, other health, built environment, computing, visual & performing arts, professional pathway psychology/social work', fee: 9537, label: '≈ $9,537/yr' },
  { band: 'Cluster 3a — Nursing, Indigenous & foreign languages', fee: 4738, label: '≈ $4,738/yr (nursing/languages)' },
  { band: 'Cluster 3b — Engineering, surveying, environmental studies, science', fee: 9537, label: '≈ $9,537/yr (engineering/science)' },
  { band: 'Cluster 4a — Agriculture', fee: 4738, label: '≈ $4,738/yr (agriculture)' },
  { band: 'Cluster 4c — Medicine, dentistry, veterinary science', fee: 13558, label: '≈ $13,558/yr' },
];

/** Student Services & Amenities Fee (SSAF) cap for 2026 (Dept of Education — $373 max, $279.75 part-time; was $365 in 2025, $386 in 2027) */
export const SSAF_CAP_2026 = 373;
/** Student Services & Amenities Fee (SSAF) cap for 2027 ($386 max, $289.50 part-time) */
export const SSAF_CAP_2027 = 386;

/**
 * QILT national graduate benchmarks — GOS 2025 & GOS-L 2025 (published 2026, Social Research Centre for Dept of Education).
 * GOS 2025: undergrad full-time employment 75.4% (4–6 months after completion), median full-time salary $77,000
 * (postgrad coursework $104,700). GOS-L 2025 (2022 grads re-surveyed): 79.5% → 91.7% full-time after 3 yrs,
 * median salary $69,000 → $91,000 (+31.9%). NOTE: 2025 labour-force definition changed — employment rates
 * are NOT directly comparable to 2024. Per-uni figures in DETAILED_BRISBANE_UNIS come from ComparED 3-year
 * pooled releases — use https://www.compared.edu.au for live by-uni filters.
 */
export const QILT_NATIONAL_2025 = {
  undergradFullTimeEmploymentPct: 75.4,
  undergradMedianSalary: 77000,
  postgradCourseworkMedianSalary: 104700,
  threeYearFullTimeEmploymentPct: 91.7,
  threeYearMedianSalary: 91000,
  source: 'QILT Graduate Outcomes Survey 2025 & GOS-L 2025 (published 2026)',
} as const;

/**
 * QTAC application fees for 2027 admissions incl. GST (qtac.edu.au/fees, verified 5 Sept 2026).
 * Current Year 12 students: $75 (4 Aug–30 Sep 2026) / $159 (1 Oct 2026–28 Feb 2027) / $128 (1 Mar–Jul 2027).
 * All other applicants: $128 / $165 / $128 in the same windows. First 3 preference saves free, then a fee applies.
 * ATAR release 9am Fri 18 Dec 2026; major offer rounds Wed 23 Dec 2026 & Thu 14 Jan 2027.
 */
export const QTAC_FEES_2027 = {
  year12Early: 75,
  year12Standard: 159,
  year12Late: 128,
  otherEarly: 128,
  otherStandard: 165,
  otherLate: 128,
  atarRelease: '9am Fri 18 Dec 2026',
  majorOfferRound1: 'Wed 23 Dec 2026',
  majorOfferRound2: 'Thu 14 Jan 2027',
} as const;

/** Median weekly rents by Brisbane suburb (2026-27 RTA new-tenancy medians & SQM rental metrics; sharehouse rooms indicative listings) */
export interface SuburbRent {
  suburb: string;
  sharedWeekly: string; // room in sharehouse (indicative listings range)
  unitWeekly: string; // 1-2 bed unit median (RTA new tenancies / SQM metrics)
  commute: string;
  vibe: string;
  ring?: string;
}

export const BRISBANE_SUBURBS: SuburbRent[] = [
  // Inner Ring (0–5km from CBD)
  { suburb: 'St Lucia', ring: 'Inner (0–5km)', sharedWeekly: '$350–500', unitWeekly: '$690 (~$815 house)', commute: 'Bus/CityCat 15 min', vibe: 'UQ student hub (UQ premium; catered colleges $509–777/wk)' },
  { suburb: 'Toowong', ring: 'Inner (0–5km)', sharedWeekly: '$280–400', unitWeekly: '$620 (~$750 house)', commute: 'Train/bus 10 min', vibe: 'Inner-west retail hub, quick UQ/CBD access, safe' },
  { suburb: 'South Bank / West End', ring: 'Inner (0–5km)', sharedWeekly: '$380–520', unitWeekly: '$750 (~$920 house)', commute: 'Walk/CityCat 10 min', vibe: 'Vibrant dining, cultural precinct & riverside markets' },
  { suburb: 'Fortitude Valley', ring: 'Inner (0–5km)', sharedWeekly: '$360–500', unitWeekly: '$580–720 (~81% renters)', commute: 'Train 5 min', vibe: 'Nightlife district & music scene, high-density living' },
  { suburb: 'New Farm', ring: 'Inner (0–5km)', sharedWeekly: '$400–600', unitWeekly: '$740 (~$850 house)', commute: 'CityCat/bus 10 min', vibe: 'Leafy riverside premium, Howard Smith Wharves dining' },
  { suburb: 'Teneriffe', ring: 'Inner (0–5km)', sharedWeekly: '$400–600', unitWeekly: '$800 (houses rare)', commute: 'CityCat + bus 12 min', vibe: 'Woolstore-chic riverfront apartments & cafés' },
  { suburb: 'Paddington', ring: 'Inner (0–5km)', sharedWeekly: '$350–500', unitWeekly: '$675 (~$880 house)', commute: 'Bus 15 min', vibe: 'Village-y inner-west, character cottages & boutique dining' },
  { suburb: 'Auchenflower', ring: 'Inner (0–5km)', sharedWeekly: '$330–460', unitWeekly: '$660 (~$920 house)', commute: 'Train/bus 8 min', vibe: 'Quiet riverside enclave, Wesley Hospital, quick city access' },
  { suburb: 'Kangaroo Point / Woolloongabba', ring: 'Inner (0–5km)', sharedWeekly: '$320–460', unitWeekly: '$620 (~$750 house)', commute: 'Bus/Cross River Rail 10 min', vibe: '2032 Olympic transit precinct, river cliffs & pubs' },
  { suburb: 'Spring Hill', ring: 'Inner (0–5km)', sharedWeekly: '$300–440', unitWeekly: '$590 (~$780 house)', commute: 'Walk to CBD 10 min', vibe: 'Historic hill, new National Aquatic Centre site' },

  // Middle Ring (5–15km from CBD)
  { suburb: 'Kelvin Grove', ring: 'Middle (5–15km)', sharedWeekly: '$260–400', unitWeekly: '$650 (~$720 house)', commute: 'Busway 10 min', vibe: 'QUT creative campus, Urban Village weekend markets' },
  { suburb: 'Taringa', ring: 'Middle (5–15km)', sharedWeekly: '$260–380', unitWeekly: '$620 (~$760 house)', commute: 'Train 12 min', vibe: 'UQ student heartland, budget Asian dining' },
  { suburb: 'Indooroopilly', ring: 'Middle (5–15km)', sharedWeekly: '$270–390', unitWeekly: '$680 (~$750 house)', commute: 'Train 15 min', vibe: 'Major westside shopping hub, student-friendly trains' },
  { suburb: 'Bulimba', ring: 'Middle (5–15km)', sharedWeekly: '$360–500', unitWeekly: '$700 (~$950 house)', commute: 'CityCat ferry 20 min', vibe: 'Polished riverside east, Oxford St dining & cinemas' },
  { suburb: 'Camp Hill', ring: 'Middle (5–15km)', sharedWeekly: '$260–380', unitWeekly: '$520 (~$780 house)', commute: 'Bus 25 min', vibe: 'Leafy family hill, big-block Queenslanders' },
  { suburb: 'Carina', ring: 'Middle (5–15km)', sharedWeekly: '$250–360', unitWeekly: '$620 (~$700 house)', commute: 'Bus 25 min', vibe: 'Quiet suburban value near Westfield Carindale bus hub' },
  { suburb: 'Moorooka', ring: 'Middle (5–15km)', sharedWeekly: '$220–320', unitWeekly: '$550 (~$690 house)', commute: 'Train 18 min', vibe: 'Vintage shopping strip, affordable Queenslander shares' },
  { suburb: 'Salisbury', ring: 'Middle (5–15km)', sharedWeekly: '$210–300', unitWeekly: '$450 (~$640 house)', commute: 'Train 22 min', vibe: 'Artisan microbreweries, cheapest southside entry' },
  { suburb: 'Annerley', ring: 'Middle (5–15km)', sharedWeekly: '$230–340', unitWeekly: '$560 (~$700 house)', commute: 'Busway 15 min', vibe: 'PA Hospital corridor, vintage shops, budget shares' },
  { suburb: 'Chermside', ring: 'Middle (5–15km)', sharedWeekly: '$240–340', unitWeekly: '$620 (~$680 house)', commute: 'Northern Busway 25 min', vibe: 'Westfield megamall, Prince Charles Hospital transit hub' },
  { suburb: 'Mount Gravatt / Nathan', ring: 'Middle (5–15km)', sharedWeekly: '$220–320', unitWeekly: '$540 (~$680 house)', commute: 'SE Busway 20 min', vibe: 'Griffith Nathan campus, bushland trails, student budget eats' },

  // Outer Ring (15km+ / Greater SEQ)
  { suburb: 'Petrie / Moreton Bay', ring: 'Outer (15km+)', sharedWeekly: '$190–260', unitWeekly: '$460 (~$580 house)', commute: 'Train 35 min', vibe: 'UniSC Moreton Bay rail hub, lakeside parks' },
  { suburb: 'Springfield Central', ring: 'Outer (15km+)', sharedWeekly: '$190–260', unitWeekly: '$470 (~$600 house)', commute: 'Train 40 min', vibe: 'UniSQ campus, masterplanned health & education city' },
  { suburb: 'Ipswich CBD', ring: 'Outer (15km+)', sharedWeekly: '$180–240', unitWeekly: '$420 (~$520 house)', commute: 'Train 50 min', vibe: 'Heritage city centre, UniSQ & TAFE Queensland hub' },
  { suburb: 'Logan Central', ring: 'Outer (15km+)', sharedWeekly: '$180–240', unitWeekly: '$430 (~$530 house)', commute: 'Train/bus 40 min', vibe: 'Multicultural food hub near Griffith University Logan' },
];

/** QLD first home buyer help (2026-27 — verify with QRO/Housing Australia before exchange) */
export const QLD_FIRST_HOME_HELP = [
  { name: 'First Home Owner Grant', amount: '$30,000', note: 'New homes under $750,000 (contracts from 20 Nov 2023; extended in 2026-27 Budget, ongoing from 1 July 2026)' },
  { name: 'First Home Transfer Duty Concession', amount: 'Up to 100% off', note: 'Nil duty on established homes ≤$700k, sliding scale to $800k (saves up to $24,525); NEW homes get FULL relief with NO cap from 1 May 2025' },
  { name: 'Boost to Buy shared equity', amount: 'Gov up to 30%', note: '2% genuine-savings deposit; government co-invests (new ≤$1m). Round 2 open but SEQ allocations exhausted — regional places remain' },
  { name: '5% Deposit Scheme (federal)', amount: '5% deposit', note: 'From 1 Oct 2025: no income caps, no place caps — all first buyers via participating lenders, no LMI' },
];

/** QLD teen-specific state rules */
export interface QLDRule {
  title: string;
  emoji: string;
  detail: string;
}

export const QLD_TEEN_RULES: QLDRule[] = [
  {
    title: 'Rental bond = max 4 weeks',
    emoji: '🔑',
    detail: 'In Queensland your bond is strictly capped at 4 weeks rent for all residential tenancies (the former $700/week threshold was abolished). The lessor/agent must lodge it with the RTA within 10 days using Form 2 or RTA Web Services.',
  },
  {
    title: 'Rent increases capped to 12 months',
    emoji: '📅',
    detail: 'Rent can only be increased once every 12 months in Queensland, and the cap is attached to the PROPERTY itself, not the tenant. If a previous tenant vacated after an increase, rent cannot be hiked until 12 full months have elapsed. 2 months written notice is mandatory.',
  },
  {
    title: 'Rent bidding banned by law',
    emoji: '🚫',
    detail: 'Landlords and real estate agents cannot advertise properties without a fixed price, solicit rental bids above the listed price, or accept offers higher than advertised under the RTRA Act.',
  },
  {
    title: '50c flat fares permanent',
    emoji: '🚌',
    detail: 'Queensland 50-cent flat fares are permanent by statutory enactment across all TransLink public transport (buses, QR Citytrain lines, Brisbane CityCats & ferries, Gold Coast G:link tram, and 9 regional city bus networks including Cairns, Townsville, Toowoomba, Mackay, Rockhampton, Bundaberg, Gladstone, and Hervey Bay/Maryborough). Free weekend travel for primary school students on Child Go Card. Airtrain excluded. Tap on/off with contactless Visa/Mastercard or Go Card. Free transfers within 60 minutes.',
  },
  {
    title: 'Smart Ticketing: Visa & Mastercard',
    emoji: '💳',
    detail: 'Tap on/off with contactless physical Visa/Mastercard or digital phone wallets (Apple/Google/Samsung Pay). American Express was discontinued on 15 December 2025 across all readers. Always tap on and off with the exact same device or card to avoid card clash and double default fares.',
  },
  {
    title: 'QLD rego = 3 parts (CTP by car class)',
    emoji: '🚗',
    detail: 'Queensland rego combines the registration fee, traffic improvement fee, and CTP insurance. CTP is priced on vehicle class (not driver age) — saving young drivers hundreds compared to NSW Greenslips.',
  },
  {
    title: 'Learner licence from 16 (PrepL)',
    emoji: '🪪',
    detail: 'You can get your Ls at 16 in Queensland via the PrepL online road rules test ($29.70). Under 25s must log 100 supervised driving hours (incl. 10 at night; 10 professional lessons count as 30 hours) before the P1 practical driving test.',
  },
  {
    title: 'Super for under 18s',
    emoji: '⭐️',
    detail: 'Same ATO rule nationwide: under 18, employers must pay 12% super only if you work more than 30 hours in a calendar week (SGAA 1992 s 27(1)(a)). Over 18, super is paid on all eligible hours.',
  },
  {
    title: 'Public holiday penalty rates',
    emoji: '🎉',
    detail: 'QLD public holidays (Easter, Ekka Show Day in August, Labour Day, Christmas) earn casual penalty rates of +125% to +150% (225%–250% total pay) — a substantial weekend earnings boost for young workers.',
  },
  {
    title: '15yo First Job: Form CE1 & 12h Term Cap',
    emoji: '📋',
    detail: 'Under the Child Employment Act 2006 (Qld), 15-year-olds who have not finished Year 10 need a signed Parent’s Consent Form (Form CE1) before their first shift. Max 12 hrs/wk in school terms (max 4h school day, 8h weekend) and up to 38 hrs/wk in school holidays; strict 10pm–6am curfew and safe transport after 6pm.',
  },
  {
    title: 'Healthcare Privacy at 15: Own Green Medicare Card',
    emoji: '💚',
    detail: 'From age 15, order your own green Medicare card via Services Australia Form MS011 ("Copy" option keeps you on the family Safety Net) or myGov for 100% confidential bulk-billed GP and Brisbane headspace visits, plus independent My Health Record privacy control from age 14.',
  },
  {
    title: 'Year 10 SET Plan, SATs & 30-Day Work Experience',
    emoji: '🎓',
    detail: 'In Year 10, map your SET Plan, complete the QCAA Academic Integrity course on myQCE, use up to 30 days/yr of insured school Work Experience (Education (Work Experience) Act 1996), or start a paid School-Based Traineeship (SAT) earning up to 8 QCE credits.',
  },
];

/**
 * TransLink South East Queensland Public Transport Policy & Smart Ticketing (2026/2027).
 * Permanent statutory 50-cent flat fare across all TransLink SEQ modes and regional urban bus networks.
 */
export const TRANSLINK_SEQ_POLICY = {
  flatFareAUD: 0.50,
  statutoryPermanent: true,
  statutoryBasis: 'Transport Operations (Passenger Transport) Act and Queensland State Budgetary Enactment (permanent statutory policy)',
  modesIncluded: [
    'Brisbane City Council & SEQ Buses (Metro, busways & suburban)',
    'Queensland Rail (Citytrain network extending Gympie North, Rosewood, Varsity Lakes)',
    'G:link Light Rail (Gold Coast tram Helensvale to Broadbeach South)',
    'TransLink Ferries (CityCat, CityHopper, Kangaroo Point Cross River Ferry)',
    'Regional urban bus networks (Cairns, Townsville, Toowoomba, Mackay, Rockhampton, Bundaberg, Gladstone, Hervey Bay, Maryborough)',
  ],
  regionalBusNetworks: [
    'Cairns (Sunbus / Kinetic)',
    'Townsville (Sunbus / Kinetic)',
    'Toowoomba (Bus Queensland Toowoomba network)',
    'Mackay (Translink / Mackay Transit Coaches)',
    'Rockhampton & Capricorn Coast / Yeppoon (Young\'s Bus Service / CDC QLD)',
    'Bundaberg (Duffy\'s City Buses)',
    'Gladstone (Bus Queensland Gladstone)',
    'Hervey Bay & Maryborough (Wide Bay Transit Fraser Coast)',
    'Whitsundays, Bowen, Innisfail, Warwick & Gympie',
  ],
  smartTicketingPaymentMethods: [
    'Contactless Visa & Mastercard debit and credit cards',
    'Smart devices via digital wallets (Apple Pay, Google Pay, Samsung Pay on smartphones and smartwatches)',
    'TransLink Go Card (Adult, Child, Concession, Senior)',
    'Single paper tickets (train stations)',
  ],
  smartTicketingRules: {
    supportedCards: ['Visa', 'Mastercard'],
    supportedWallets: ['Apple Pay', 'Google Pay', 'Samsung Pay'],
    discontinuedCards: ['American Express (Amex discontinued on 15 December 2025 across all readers)'],
    discontinuationDateAmex: '2025-12-15',
    hardwareRollout: 'Complete across all SEQ buses, Queensland Rail train stations, G:link tram platforms, and CityCat ferry terminals',
    goldenRule: 'Always tap on and tap off with the exact same physical card or device token. Mixing card and phone registers as two separate incomplete journeys, incurring two maximum default fares.',
  },
  transferRules: {
    freeTransferWindowMinutes: 60,
    note: 'Free transfers between bus, train, tram, and ferry journeys initiated within 60 minutes of touching off (maximum 3 transfers within 3.5-hour total journey).',
  },
  concessionRules: {
    under5: 'Children aged 4 and under travel 100% free at all times with an adult (no ticket or card required)',
    children5to14: '50c flat fare on weekdays; 100% free travel on weekends with Child Go Card',
    primaryAndChildDetails: {
      fareWeekend: 0.00,
      fareWeekday: 0.50,
      weekendTravel: 'Free travel all day Saturday and Sunday year-round across all SEQ modes with an orange Child Go Card (card must have a positive balance to validate at gates)',
      weekdayTravel: 'Standard 50c flat fare per trip Monday to Friday during school terms and Queensland school holidays',
      schoolHolidaysNote: 'Weekend free travel does not automatically apply to weekdays during school holidays; standard 50c flat concession fare applies Monday–Friday',
    },
    secondaryStudents15to18: '50c flat fare on weekdays; free travel on weekends with approved Child Go Card and secondary school photo ID',
    studentsAndConcession: 'Standard 50c flat fare applies uniformly across all SEQ zones (no surcharge)',
    tertiaryAndUniStudents: 'Standard flat 50c fare across all SEQ zones. Tertiary students can tap directly with contactless Visa/Mastercard without needing concession application paperwork',
    airtrainSpecialFlatRate: 10.90, // $10.90 between Brisbane Airport and Brisbane City stations (regular Airtrain spur excluded from 50c flat fare)
  },
  weeklyEstimatedCost: 5.00, // 10 trips/week @ 50c
  annualEstimatedSavings: 1898, // ~$1,898/yr compared to pre-50c zonal fares
} as const;

export const TRANSLINK_50C_FLAT_FARE = 0.50;

/**
 * Economic comparison between full-time TransLink 50c transit vs private car ownership in Brisbane.
 * Demonstrates the massive cost-of-living benefit for students and young workers.
 */
export const TRANSLINK_CAR_VS_TRANSIT_COMPARISON = {
  dailyCommuteTransit: {
    tripsPerDay: 2,
    costPerTrip: 0.50,
    dailyCost: 1.00,
    weeklyCost5Days: 5.00,
    annualCost48Weeks: 240.00, // 240 working/study days (48 weeks x 5 days) = $240/yr
    annualCost52Weeks: 260.00,
  },
  carAnnualRunningCosts: {
    fuel: 1650, // ~10,000-12,000 km/yr @ 8.0L/100km @ $1.90/L
    qldRegoAndCTP: 880, // QLD 4-cylinder private rego + Class 1 CTP + Traffic Improvement Fee
    comprehensiveInsurance: 1600, // Under-25 driver median comprehensive insurance
    maintenanceAndTyres: 750, // Basic annual logbook service, brake pads, tyres
    subtotalOperating: 4880, // ~$4,880/yr minimum car baseline
    parkingUniOrCBD: 1500, // $15–$30/day part-time uni/work parking
    totalWithParking: 6380,
  },
  annualSavings: {
    baselineSavings: 4640, // $4,880 car running - $240 transit = ~$4,640/yr savings
    savingsWithParking: 6140, // $6,380 - $240 = $6,140/yr savings
    weeklyCashFlowBoost: 89.23, // ~$90/wk back in pocket
    summary: 'Commuting on TransLink 50c flat fares costs just $1.00/day ($240/yr) compared to $4,000–$6,000+/yr to operate a car in Brisbane — saving young adults and students over $3,500 to $5,500 net cash every year.',
  },
} as const;

// ═══════════════════════════════════════════════════════════════════════════
// QUEENSLAND UNIVERSITIES (2026-27)
// Sources: QS World University Rankings 2027 (published 18 Jun 2026), THE World 2026, institutional websites, StudyAssist 1 Jan 2026
// CSP 2026: $4,738 (Education/Nursing/Agriculture) / $9,537 (Allied Health/Engineering/Science/Computing) / $13,558 (Medicine/Dentistry/Vet) / $17,399 (Law/Commerce)
// SSAF cap 2026: $373 for all providers ($279.75 part-time; was $365 in 2025; $386 in 2027)
// ═══════════════════════════════════════════════════════════════════════════

export interface University {
  name: string;
  abbreviation: string;
  qsWorld2027?: number;
  qsNational2027?: number;
  timesWorld2026?: number;
  mainCampus: string;
  campuses: string[];
  typicalATAR: string;          // indicative range for most courses
  competitiveATAR: string;      // popular courses (e.g. med, law)
  domesticUndergradFees: string;
  cspBands: { band1: number; band2: number; band3: number; band4: number };
  ssaf2026: number;
  ssaf2027?: number;
  qiltSalary?: number;          // 2025/2026 QILT GOS undergraduate median starting salary
  qiltFullTimeEmpPct?: number;  // QILT GOS full-time employment rate (%)
  qiltStudentSatisfaction?: number; // QILT SES student experience / satisfaction rating (%)
  earlyOfferProgram?: string;   // Verified early offer / guarantee admission scheme
  notable: string;
  website: string;
}

export const QLD_UNIVERSITIES: University[] = [
  {
    name: 'The University of Queensland',
    abbreviation: 'UQ',
    qsWorld2027: 40,
    qsNational2027: 6,
    timesWorld2026: 80,
    mainCampus: 'St Lucia',
    campuses: ['St Lucia', 'Gatton', 'Herston', 'Ponce (UQ Downtown)'],
    typicalATAR: '80–90',
    competitiveATAR: 'Medicine 95 adj + UCAT/MMI (99+ competitive) / Law 97.5 / Dentistry 98+',
    domesticUndergradFees: 'CSP $4,738–$17,399/yr + SSAF $373 ($386 in 2027)',
    cspBands: { band1: 4738, band2: 9537, band3: 13558, band4: 17399 },
    ssaf2026: 373,
    ssaf2027: 386,
    qiltSalary: 78000,
    qiltFullTimeEmpPct: 84.5,
    qiltStudentSatisfaction: 83.2,
    earlyOfferProgram: 'UQ Guaranteed ATAR & Subject Incentive Scheme (up to 5 adjustment ranks for Maths Methods, Specialist Maths, Languages, or approved university studies)',
    notable: 'Group of Eight. QS =40 world (up 2 from =42 in 2026), THE =80 (2026 rankings). Strong in medicine, agriculture, mining, business. St Lucia riverside campus.',
    website: 'https://www.uq.edu.au',
  },
  {
    name: 'Queensland University of Technology',
    abbreviation: 'QUT',
    qsWorld2027: 240,
    qsNational2027: 16,
    timesWorld2026: 201,
    mainCampus: 'Gardens Point (CBD)',
    campuses: ['Gardens Point', 'Kelvin Grove'],
    typicalATAR: '70–85',
    competitiveATAR: 'Law 84 threshold / 87 guarantee / Nursing 74 / Engineering 82',
    domesticUndergradFees: 'CSP $4,738–$17,399/yr + SSAF $373 ($386 in 2027)',
    cspBands: { band1: 4738, band2: 9537, band3: 13558, band4: 17399 },
    ssaf2026: 373,
    ssaf2027: 386,
    qiltSalary: 77000,
    qiltFullTimeEmpPct: 86.1,
    qiltStudentSatisfaction: 84.5,
    earlyOfferProgram: 'QUT Year 12 Offer Guarantee & START QUT (guaranteed entry threshold for specific degrees; up to 4 study adjustments; early offer round in November)',
    notable: 'Real-world, industry-focused. QS 240 (down 14 from 226 in 2026), strong in creative industries, IT, business, law. Two inner-city campuses.',
    website: 'https://www.qut.edu.au',
  },
  {
    name: 'Griffith University',
    abbreviation: 'Griffith',
    qsWorld2027: 230,
    qsNational2027: 15,
    timesWorld2026: 301,
    mainCampus: 'Nathan / Gold Coast',
    campuses: ['Nathan', 'Gold Coast', 'Mt Gravatt', 'South Bank', 'Logan'],
    typicalATAR: '65–80',
    competitiveATAR: 'Medicine 99.90 (Gold Coast/Brisbane South) / Law 78–88',
    domesticUndergradFees: 'CSP $4,738–$17,399/yr + SSAF $373 ($386 in 2027)',
    cspBands: { band1: 4738, band2: 9537, band3: 13558, band4: 17399 },
    ssaf2026: 373,
    ssaf2027: 386,
    qiltSalary: 77800,
    qiltFullTimeEmpPct: 83.8,
    qiltStudentSatisfaction: 85.1,
    earlyOfferProgram: 'Griffith Guaranteed Admission & Early Offer Scheme (assessment based on Year 12 semester 1 results + principal recommendation for 70+ degrees)',
    notable: 'QS 230 (up 38 from 268 in 2026 — largest AU jump top 250). Strong in environmental science, tourism, criminology, music. Five SEQ campuses.',
    website: 'https://www.griffith.edu.au',
  },
  {
    name: 'University of the Sunshine Coast',
    abbreviation: 'UniSC',
    qsWorld2027: undefined, // Outside QS top-1000 published table (1001–1200 band) — do not rank numerically
    qsNational2027: undefined,
    timesWorld2026: 601,
    mainCampus: 'Sippy Downs',
    campuses: ['Sippy Downs', 'Sunshine Coast Health (Birtinya)', 'Moreton Bay', 'Fraser Coast', 'Gympie'],
    typicalATAR: '60–75',
    competitiveATAR: 'Nursing 70 / Education 70 / Paramedicine 80',
    domesticUndergradFees: 'CSP $4,738–$17,399/yr + SSAF $373 ($386 in 2027)',
    cspBands: { band1: 4738, band2: 9537, band3: 13558, band4: 17399 },
    ssaf2026: 373,
    ssaf2027: 386,
    qiltSalary: 74500,
    qiltFullTimeEmpPct: 85.4,
    qiltStudentSatisfaction: 88.7,
    earlyOfferProgram: 'UniSC Early Offer Guarantee (offers released in November before final ATARs based on school recommendation)',
    notable: 'Fast-growing regional (20,782 students, 2025). THE 501–600. #1 in QLD for student experience (QILT SES). Strong in nursing, education, sport science. Moreton Bay campus at Petrie station.',
    website: 'https://www.usc.edu.au',
  },
  {
    name: 'University of Southern Queensland',
    abbreviation: 'UniSQ',
    qsWorld2027: 411,
    qsNational2027: 23,
    timesWorld2026: 501,
    mainCampus: 'Toowoomba',
    campuses: ['Toowoomba', 'Springfield', 'Ipswich'],
    typicalATAR: '60–75',
    competitiveATAR: 'Aviation 68 / Engineering 75 / Education 70',
    domesticUndergradFees: 'CSP $4,738–$17,399/yr + SSAF $373 ($386 in 2027)',
    cspBands: { band1: 4738, band2: 9537, band3: 13558, band4: 17399 },
    ssaf2026: 373,
    ssaf2027: 386,
    qiltSalary: 87100,
    qiltFullTimeEmpPct: 87.9,
    qiltStudentSatisfaction: 85.0,
    earlyOfferProgram: 'UniSQ Accelerated Early Offer & Principal Recommendation (guaranteed early entry in September/October with automated progression)',
    notable: 'QS 411 (down 1 from 410 in 2026) — #1 QLD regional for online. #1 in Australia for graduate starting salaries ($87,100 QILT GOS / $83,300 prior benchmark). Leader in engineering, agriculture, surveying, aviation.',
    website: 'https://www.unisq.edu.au',
  },
  {
    name: 'Australian Catholic University',
    abbreviation: 'ACU',
    qsWorld2027: 851,
    qsNational2027: 33,
    timesWorld2026: 601,
    mainCampus: 'Banyo (Brisbane)',
    campuses: ['Banyo', 'North Sydney', 'Melbourne', 'Canberra', 'Ballarat'],
    typicalATAR: '60–80',
    competitiveATAR: 'Nursing 75 / Education 70 / Paramedicine 85',
    domesticUndergradFees: 'CSP $4,738–$17,399/yr + SSAF $373 ($386 in 2027)',
    cspBands: { band1: 4738, band2: 9537, band3: 13558, band4: 17399 },
    ssaf2026: 373,
    ssaf2027: 386,
    qiltSalary: 76900,
    qiltFullTimeEmpPct: 86.8,
    qiltStudentSatisfaction: 86.2,
    earlyOfferProgram: 'ACU Guarantee Scheme (entry based on Year 11 results, community involvement, and personal statements released in September)',
    notable: 'QS 851–900 (stable). THE 501–600. #1 in Australia for graduate employer satisfaction (QILT). Strong in nursing, education, health, social work. Banyo campus north Brisbane.',
    website: 'https://www.acu.edu.au',
  },
  {
    name: 'CQUniversity Australia',
    abbreviation: 'CQU',
    qsWorld2027: 436,
    qsNational2027: 25,
    timesWorld2026: 501,
    mainCampus: 'Rockhampton',
    campuses: ['Brisbane City — 160 Ann St, 4000 (9 floors, near Central station)', 'Rockhampton', 'Bundaberg', 'Cairns', 'Gladstone', 'Mackay', 'Melbourne', 'Sydney', 'Perth'],
    typicalATAR: '60–75 (plus extensive VET-to-degree pathways)',
    competitiveATAR: 'Engineering 70 / Nursing 70 / Education 70',
    domesticUndergradFees: 'CSP $4,738–$17,399/yr + SSAF $373 ($386 in 2027)',
    cspBands: { band1: 4738, band2: 9537, band3: 13558, band4: 17399 },
    ssaf2026: 373,
    ssaf2027: 386,
    qiltSalary: 83500,
    qiltFullTimeEmpPct: 86.4,
    qiltStudentSatisfaction: 81.2,
    earlyOfferProgram: "CQUni Principal's Recommendation Scheme (direct early entry based on school principal recommendation, no ATAR required)",
    notable: 'Largest regional uni in Australia (30k students, 20 campuses). QS 436 (up 63 from 499 in 2026). Leader in online/distance and apprenticeships. Fee-Free TAFE partner.',
    website: 'https://www.cqu.edu.au',
  },
  {
    name: 'James Cook University',
    abbreviation: 'JCU',
    qsWorld2027: 438,
    qsNational2027: 26,
    timesWorld2026: 351,
    mainCampus: 'Townsville (Bebegu Yumba)',
    campuses: ['Brisbane — 349 Queen St, 4000 (JCUB, with Russo Higher Education)', 'Townsville', 'Cairns (Nguma-bada)', 'Mackay', 'Mount Isa'],
    typicalATAR: '60–80',
    competitiveATAR: 'Medicine 84.15 lowest / 97.90 median (rural-access) / Dentistry 95+ / Marine Biology 70',
    domesticUndergradFees: 'CSP $4,738–$17,399/yr + SSAF $373 ($386 in 2027)',
    cspBands: { band1: 4738, band2: 9537, band3: 13558, band4: 17399 },
    ssaf2026: 373,
    ssaf2027: 386,
    qiltSalary: 78500,
    qiltFullTimeEmpPct: 85.0,
    qiltStudentSatisfaction: 82.0,
    earlyOfferProgram: 'JCU Early Offer Program (guaranteed offer based on Year 12 mid-year report card and principal endorsement)',
    notable: 'QS 438= (up 2 from 440 in 2026), THE 351–400. World leader in tropical medicine, marine biology (Reef), and rural health.',
    website: 'https://www.jcu.edu.au',
  },
  {
    name: 'Bond University',
    abbreviation: 'Bond',
    qsWorld2027: 518,
    qsNational2027: 28,
    timesWorld2026: 401,
    mainCampus: 'Robina (Gold Coast)',
    campuses: ['Robina (Gold Coast)', 'Brisbane teaching — 433 Boundary St, Spring Hill + L26, 240 Queen St (Executive Ed hub)'],
    typicalATAR: 'No ATAR threshold — psychometric + interview (competitive ~95+ for Medicine)',
    competitiveATAR: 'Law ~85+ / Medicine (full-fee, UCAT + interview, competitive 96+)',
    domesticUndergradFees: 'Full-fee private: ~$50k–$75k/yr (accelerated 2-yr bachelor; no CSP; no SSAF)',
    cspBands: { band1: 0, band2: 0, band3: 0, band4: 0 },
    ssaf2026: 0,
    ssaf2027: 0,
    qiltSalary: 74000,
    qiltFullTimeEmpPct: 87.2,
    qiltStudentSatisfaction: 89.5,
    earlyOfferProgram: 'Bond University Early Offer Scheme (conditional or direct offers based on Year 11 / Year 12 semester 1 results + co-curricular portfolio)',
    notable: 'Private not-for-profit, QS 518= (up 73 from 591 in 2026). #1 in Australia for undergraduate student experience 18 years running (QILT SES). Trimester model — finish bachelor in 2 years. Full-fee only (FEE-HELP available).',
    website: 'https://bond.edu.au',
  },
  {
    name: 'SAE Institute Brisbane',
    abbreviation: 'SAE',
    qsWorld2027: undefined,
    qsNational2027: undefined,
    timesWorld2026: undefined,
    mainCampus: 'Fortitude Valley (Brisbane CBD)',
    campuses: ['West End — cnr Jane St & Riverside Dr, 4101 (4-storey creative hub)', 'Sydney', 'Melbourne', 'Gold Coast', 'Adelaide', 'Perth'],
    typicalATAR: 'No ATAR required — portfolio/interview entry',
    competitiveATAR: 'N/A — creative industry focus',
    domesticUndergradFees: 'Full-fee private: ~$30k–$50k/yr (Bachelor of Film, Audio, Design, Games)',
    cspBands: { band1: 0, band2: 0, band3: 0, band4: 0 },
    ssaf2026: 0,
    ssaf2027: 0,
    qiltSalary: 62000,
    qiltFullTimeEmpPct: 72.5,
    qiltStudentSatisfaction: 81.0,
    earlyOfferProgram: 'SAE Early Admission & Creative Portfolio Pathway',
    notable: 'Global creative media school (audio, film, animation, games). 40+ years, 50+ campuses worldwide. Practical industry-led degrees with professional facilities.',
    website: 'https://www.sae.edu.au',
  },
  {
    name: 'Torrens University Australia',
    abbreviation: 'Torrens',
    qsWorld2027: undefined,
    qsNational2027: undefined,
    timesWorld2026: undefined,
    mainCampus: 'Fortitude Valley (Brisbane CBD)',
    campuses: ['Fortitude Valley — 90 Bowen Tce, 4006 (Business/Health/Design)', 'Sydney', 'Melbourne', 'Adelaide', 'Gold Coast'],
    typicalATAR: 'No ATAR required — application/interview entry',
    competitiveATAR: 'N/A — industry-focused degrees',
    domesticUndergradFees: 'Full-fee private: ~$25k–$45k/yr',
    cspBands: { band1: 0, band2: 0, band3: 0, band4: 0 },
    ssaf2026: 0,
    ssaf2027: 0,
    qiltSalary: 68000,
    qiltFullTimeEmpPct: 78.0,
    qiltStudentSatisfaction: 82.5,
    earlyOfferProgram: 'Torrens University Early Entry Program & Industry Scholarship Scheme',
    notable: 'Part of Strategic Education (US-listed). Strong in hospitality, tourism, events, sports management, UX/UI design. Multiple intakes per year.',
    website: 'https://www.torrens.edu.au',
  },
  {
    name: 'JMC Academy',
    abbreviation: 'JMC',
    qsWorld2027: undefined,
    qsNational2027: undefined,
    timesWorld2026: undefined,
    mainCampus: 'Brisbane CBD',
    campuses: ['South Brisbane — 75 Grey St, 4101 (South Bank arts precinct; new 8-floor building at 69 Grey St)', 'Sydney', 'Melbourne'],
    typicalATAR: 'No ATAR required — application entry',
    competitiveATAR: 'N/A — creative arts & entertainment focus',
    domesticUndergradFees: 'Full-fee private: ~$25k–$40k/yr',
    cspBands: { band1: 0, band2: 0, band3: 0, band4: 0 },
    ssaf2026: 0,
    ssaf2027: 0,
    qiltSalary: 59000,
    qiltFullTimeEmpPct: 70.0,
    qiltStudentSatisfaction: 83.0,
    earlyOfferProgram: 'JMC Early Entry Creative Audition / Portfolio Admission',
    notable: 'Australia\'s leading creative arts entertainment college (music, audio engineering, film, digital media). Industry-connected, professional grade facilities. 35+ years.',
    website: 'https://www.jmcacademy.edu.au',
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// QUEENSLAND YEAR 12 — QCAA, QCE & ATAR (2026)
// Sources: Queensland Curriculum & Assessment Authority (QCAA), QTAC
// ═══════════════════════════════════════════════════════════════════════════

export interface QCEInfo {
  title: string;
  detail: string;
}

export const QLD_YEAR12_OVERVIEW: QCEInfo[] = [
  {
    title: 'QCE (Queensland Certificate of Education)',
    detail: 'Awarded when you achieve at least 20 credits (12 credits must be from completed Core courses) and meet literacy/numeracy requirements. Learning account must be opened while enrolled at a QLD school; at least one Core credit completed while enrolled. Replaced the OP system in 2020. From Aug 2026 all QCE graduates must complete the 1-hour QCAA Academic Integrity Course via the myQCE Portal (exempt if you finished/scheduled to finish Year 12 before Aug 2026).',
  },
  {
    title: 'ATAR (Australian Tertiary Admission Rank)',
    detail: 'A national rank from 0.00 to 99.95 in steps of 0.05 used for university admission, calculated by QTAC. An ATAR of 80.00 means you performed better than 80% of the QLD age cohort. Below 30 reported as “30.00 or less”. Valid for 5 years.',
  },
  {
    title: 'Subjects & scaling',
    detail: '46 General + 2 Extension (English&Literature Ext, Music Ext) + Senior External Examination variants, ~22 Applied (incl. Essential English & Essential Mathematics), 4 Short Courses (Literacy, Numeracy, Aboriginal & Torres Strait Islander Languages, Career Education), plus VET. General subjects are scaled and contribute fully; only ONE Applied or ONE completed VET Cert III+ can count toward the ATAR aggregate.',
  },
  {
    title: 'How ATAR is calculated',
    detail: 'QTAC scales your results, then sums your best 5 scaled results (max aggregate 500) — either 5 General subjects, or 4 General + 1 Applied, or 4 General + 1 completed VET Cert III+. English (any of English/EAL/Literature/E&L Ext/Essential English) must be passed at C or higher for ATAR eligibility but only contributes if it is in your top 5. Results must be accumulated within 5 years. Selection rank = ATAR + adjustments (max ~5 points, institution-specific).',
  },
  {
    title: 'Key dates 2026–27',
    detail: 'QTAC applications open 4 Aug 2026 (2027 intake; $75 early-bird to 30 Sep, then $159). ATAR released 18 Dec 2026 at 9am (register via QTAC ATAR Portal). Change-of-preference 21 Dec 2026 (Dec round) / 7 Jan 2027 (Jan major). Major Year 12 offers 23 Dec 2026 & 14 Jan 2027; further rounds 21/28 Jan & 4/11 Feb 2027. Y12 Early Offers 4 Sep / 16 Oct / 20 Nov 2026 (VET/Head Start). SEE exams 12 Oct–18 Nov 2026.',
  },
  {
    title: 'Literacy & numeracy',
    detail: 'QCE requires demonstrated literacy and numeracy — met via C or higher in a General/Applied English or Maths (Units 3&4), or C in QCAA Short Courses (Literacy/Numeracy), or 4+ in IB, or recognised studies. Literacy: English, EAL, Literature, English & Literature Extension or Essential English. Numeracy: General/Essential Mathematics, Maths Methods, Specialist Mathematics.',
  },
  {
    title: 'Mutually exclusive subjects (QTAC exclusion rule)',
    detail: 'You cannot include both a General and an Applied/Essential subject from the same study area (e.g. General Mathematics & Essential Mathematics, or English & Essential English) in your Best 5 ATAR calculation. Only one will count. Additionally, a strict maximum of ONE Applied subject or ONE completed VET qualification (Cert III or higher) may contribute to your ATAR aggregate.',
  },
  {
    title: 'QTAC Selection Rank & adjustments (EAS & subject bonuses)',
    detail: 'Universities (UQ, QUT, Griffith, etc.) convert raw ATAR into a Selection Rank by adding adjustment points. Subject bonuses grant +2 points for passing Mathematical Methods, Specialist Mathematics, Physics, Chemistry, or an approved Language (capped at +5.0 UQ / +6.0 Griffith). The Educational Access Scheme (EAS) grants up to 5 equity points across 5 categories.',
  },
];

/** Indicative 2026 ATAR cut-offs for popular QLD courses (QTAC Jan 2026 offer data: lowest = lowest rank offered, excl = raw ATAR / incl = selection rank with adjustments; median = median offer. Indicative only) */
export interface ATARCutoff {
  course: string;
  provider: string;
  atar: string;
}

export const QLD_ATAR_CUTOFFS_2026: ATARCutoff[] = [
  { course: 'Medicine (provisional, non-bonded)', provider: 'UQ', atar: 'Lowest 95.00 excl / 98.10 incl; median 99.65 / 99.95 + UCAT (1960 rural / 2290 non-rural invite) + MMI' },
  { course: 'Medicine (provisional, bonded)', provider: 'UQ', atar: 'Lowest 93.25 excl / 97.25 incl; median 99.20 / 99.95 + UCAT + MMI' },
  { course: 'Dentistry (Honours)', provider: 'UQ', atar: 'Lowest 95.70 excl / 99.00 incl; median 99.30 / 99.95' },
  { course: 'Laws (Honours)', provider: 'UQ', atar: 'Lowest 93.95 excl / 97.60 incl; median 97.70 / 99.80' },
  { course: 'Commerce / Laws (Honours dual)', provider: 'UQ', atar: 'Lowest 92.55 excl / 97.55 incl; median 97.80 / 99.30' },
  { course: 'Engineering (Honours)', provider: 'UQ', atar: 'Lowest 79.45 excl / 84.00 incl; median 92.10 / 94.10' },
  { course: 'Engineering / Commerce (dual)', provider: 'UQ', atar: 'Lowest 82.00 excl / 84.00 incl; median 94.00 / 95.90' },
  { course: 'Commerce / Science (dual)', provider: 'UQ', atar: 'Lowest 85.70 excl / 85.70 incl; median 93.25 / 94.25' },
  { course: 'Commerce / Business Management', provider: 'UQ', atar: '84.00 (Business Management 74 adjusted); UQ ATAR Guarantee pathways apply' },
  { course: 'Nursing', provider: 'UQ', atar: 'Lowest 78.40 excl / 83.10 incl; median 88.35 / 89.95' },
  { course: 'Nursing / Midwifery (dual)', provider: 'UQ', atar: 'Lowest 89.00 excl / 93.00 incl; median 94.30 / 96.50' },
  { course: 'Science', provider: 'UQ', atar: 'Lowest 75.40 excl / 80.00 incl; median 90.80 / 91.70' },
  { course: 'Nursing', provider: 'QUT', atar: 'Lowest 67.70 excl / 75.00 incl (threshold 74–75); median 79.85 / 82.30' },
  { course: 'Laws (Honours)', provider: 'QUT', atar: 'Lowest 76.85 excl / ~84–85 incl (threshold 85.00); median 87.90 / 91.20' },
  { course: 'Business / Laws (Honours dual)', provider: 'QUT', atar: 'Lowest 76.00 excl / 84.20 incl (threshold 84); median 89.65 / 91.50' },
  { course: 'Engineering (Honours)', provider: 'QUT', atar: 'Lowest 74.50 excl / 84.05 incl (threshold 84); median 88.45 / 91.60' },
  { course: 'Information Technology', provider: 'QUT', atar: 'Lowest 65.10 excl / 70.00 incl (threshold 70); median 76.80 / 79.85' },
  { course: 'Data Science', provider: 'QUT', atar: 'Lowest 74.75 excl / 80.65 incl (threshold 80); median 85.45 / 86.45' },
  { course: 'Medical Imaging (Honours)', provider: 'QUT', atar: 'Lowest 89.70 excl / 99.10 incl (threshold 99.00); median 98.60 / 99.95' },
  { course: 'Paramedic Science', provider: 'QUT', atar: '87.10 threshold (recent ATAR bands on QUT course page)' },
  { course: 'Nursing', provider: 'Griffith', atar: 'Lowest 64.10 excl / 72.05 incl; median ~74.65 / 79.95' },
  { course: 'Engineering / Business (Honours)', provider: 'Griffith', atar: 'Lowest 67.25 raw / 75.25 incl; median 81.15 incl' },
  { course: 'Physiotherapy (Honours)', provider: 'Griffith', atar: 'Lowest 89.90 excl / 97.50 incl; median 94.20 / 99.95' },
  { course: 'Medicine (MD provisional)', provider: 'Griffith (Gold Coast/Brisbane South)', atar: 'Lowest 99.80–99.85 excl / 99.95 incl; median 99.95 (UCAT tie-breaker)' },
  { course: 'Dental Health Science (DMD pathway)', provider: 'Griffith', atar: '~99.85 floor, no discrete UCAT cut (~90th+ percentile competitive; 69 admitted 2025)' },
  { course: 'Biomedical Science (MD Pathway)', provider: 'Griffith', atar: '82.00 threshold' },
  { course: 'Business / Data Science (dual)', provider: 'Griffith', atar: '63.00 threshold (strong demand)' },
  { course: 'Nursing', provider: 'ACU (Brisbane)', atar: 'Lowest 56.75 excl / 65.00 incl (handbook rank 65); median 71.65 / 78.95' },
  { course: 'Paramedicine', provider: 'ACU (Brisbane)', atar: 'Lowest 67.70 excl / 79.45 incl (handbook 79); median 81.70 / 87.30' },
  { course: 'Nursing / Paramedicine (dual)', provider: 'ACU (Brisbane)', atar: 'Lowest 77.65 excl / 87.25 incl (handbook 86.60)' },
  { course: 'Physiotherapy', provider: 'ACU (Brisbane)', atar: 'Lowest 82.90 excl / 94.10 incl (handbook 94–95); median 91.45 / 99.00' },
  { course: 'Education (Primary)', provider: 'ACU (Brisbane)', atar: '70.00 (handbook rank 65)' },
  { course: 'Medicine', provider: 'JCU (Townsville/Cairns)', atar: 'Lowest 84.15 / median 97.90 (no UCAT — written application + interview; rural-access focus)' },
  { course: 'Nursing', provider: 'JCU', atar: 'Lowest 64.45 excl / 66.35 incl; median 68.30 / 71.80' },
  { course: 'Education (Primary)', provider: 'UniSC', atar: '70.00' },
  { course: 'Paramedicine', provider: 'QUT / UniSC', atar: '87.00 (QUT) / 80.00 (UniSC)' },
  { course: 'Aviation (Flight Ops)', provider: 'UniSQ', atar: '68.00' },
  { course: 'Paramedicine', provider: 'UniSQ', atar: 'Lowest ~66.15; median 76.95 (threshold ~65.60)' },
  { course: 'Nursing', provider: 'UniSQ / CQU', atar: 'Threshold 60.00 (UniSQ) / 70.00 (CQU); e.g. UniSQ Toowoomba median ~75.00' },
  { course: 'Nursing (Enrolled via TAFE→B)', provider: 'TAFE QLD', atar: 'No ATAR — Cert III/Diploma pathway' },
  { course: 'Psychology (Honours)', provider: 'UQ / Griffith / QUT', atar: '82.00 (UQ) / 75.00 (Griffith) / 70.00 (QUT)' },
];

/** QCAA subject categories available to Year 11–12 students (QCAA syllabuses 2025/2026 — General/Extension/Short Course suites revised from 2025; myQCE cites 97 QCAA subjects total) */
export const QCE_SUBJECT_CATEGORIES = [
  { category: 'General subjects', count: 46, note: 'University-oriented, +2 Extension (English & Literature Ext, Music Ext) + SEE variants — scaled for ATAR (e.g. Maths Methods, Physics, English)' },
  { category: 'Applied subjects', count: 22, note: 'Incl. Essential English & Essential Mathematics — only ONE can count toward ATAR' },
  { category: 'Short Courses', count: 4, note: 'Literacy, Numeracy, Aboriginal & Torres Strait Islander Languages, Career Education — 1 QCE credit each, no ATAR contribution' },
  { category: 'VET qualifications', count: 'many', note: 'Cert I–IV, Diploma & Advanced Diploma; ONE completed Cert III+ can count toward ATAR' },
];

/** Sample QCAA General & Applied subjects (scaled for ATAR where noted). Source: QCAA 2025–26 syllabus list. */
export const QCE_SUBJECT_EXAMPLES = {
  general: [
    'English', 'English as an Additional Language (EAL)', 'Literature', 'English & Literature Extension',
    'General Mathematics', 'Mathematical Methods', 'Specialist Mathematics', 'Essential Mathematics (Applied)',
    'Biology', 'Chemistry', 'Physics', 'Earth & Environmental Science', 'Marine Science', 'Agricultural Science',
    'Accounting', 'Business', 'Economics', 'Geography', 'Modern History', 'Ancient History', 'Philosophy & Reason',
    'Legal Studies', 'Psychology', 'Social & Community Studies (Applied)', 'Tourism (Applied)',
    'Health', 'Physical Education', 'Sport & Recreation (Applied)', 'Early Childhood Studies',
    'Visual Art', 'Visual Art in Practice (Applied)', 'Drama', 'Dance', 'Music', 'Film, Television & New Media', 'Media Arts in Practice (Applied)',
    'Design', 'Digital Solutions', 'Engineering', 'Aerospace Systems', 'Industrial Technology Skills (Applied)', 'Information & Communication Technology (Applied)',
    'Chinese', 'French', 'German', 'Italian', 'Japanese', 'Korean', 'Spanish', 'Latin', 'Arabic', 'Vietnamese',
  ],
  applied: [
    'Essential English', 'Essential Mathematics', 'Social & Community Studies', 'Tourism', 'Sport & Recreation',
    'Building & Construction Skills', 'Furnishing Skills', 'Hospitality Practices', 'Industrial Graphics Skills',
    'Information & Communication Technologies', 'Dance in Practice', 'Media Arts in Practice', 'Visual Arts in Practice',
    'Aquatic Practices', 'Agricultural Practices', 'Engineering Skills', 'Food & Nutrition', 'Music in Practice',
  ],
  shortCourses: [
    'Literacy', 'Numeracy', 'Aboriginal & Torres Strait Islander Languages', 'Career Education',
  ],
  seniorExternal: [
    'Chinese', 'General Mathematics', 'Geography', 'Modern History', 'Physics', 'Chemistry', 'Biology', 'Accounting', 'Legal Studies',
  ],
};

// ═══════════════════════════════════════════════════════════════════════════
// QUEENSLAND HIGH SCHOOLS (2026)
// Sources: My School (ACARA), NAPLAN, school websites
// ═══════════════════════════════════════════════════════════════════════════

export interface HighSchool {
  name: string;
  type: 'State' | 'Catholic' | 'Independent';
  suburb: string;
  region?: string;
  yearLevels: string;
  indicativeICSEA?: number;   // Index of Community Socio-Educational Advantage (ACARA, 1–1500 approx)
  betterEducationRank?: number; // Better Education QLD secondary rank (top 100)
  betterEducationScore?: number; // Better Education rating score (e.g. 100, 99, 98, 97)
  naplanBenchmark?: string;    // e.g. 'Well Above Average' | 'Above Average'
  medianATAR?: number | string; // e.g. 96.2, 94.1, 92.0, or IB equivalent
  notable: string;
  website: string;
}

export const QLD_HIGH_SCHOOLS: HighSchool[] = [
  {
    name: 'Brisbane State High School',
    type: 'State',
    suburb: 'South Brisbane',
    yearLevels: '7–12',
    indicativeICSEA: 1145,
    betterEducationRank: 4,
    betterEducationScore: 100,
    naplanBenchmark: 'Well Above Average (Top 1% QLD State)',
    medianATAR: 89.5,
    notable: 'Selective entry (academic + cultural + sporting). Consistently top-performing state school; strong ATAR results (94th percentile). MySchool 2025: 3,594 students.',
    website: 'https://brisbaneshs.eq.edu.au',
  },
  {
    name: 'Brisbane Grammar School',
    type: 'Independent',
    suburb: 'Spring Hill',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1212,
    betterEducationRank: 3,
    betterEducationScore: 100,
    naplanBenchmark: 'Well Above Average (Top 1% QLD)',
    medianATAR: 92.5,
    notable: 'Boys school, non-selective. GPS. Consistently top NAPLAN/ATAR (median ATAR ~92.5, 60%+ achieve 90+). Y12 fees ~$36,300 (2026). Tutoring Lounge composite score 98.5.',
    website: 'https://www.brisbanegrammar.com',
  },
  {
    name: 'Brisbane Girls Grammar School',
    type: 'Independent',
    suburb: 'Spring Hill',
    yearLevels: '7–12',
    indicativeICSEA: 1206,
    betterEducationRank: 2,
    betterEducationScore: 100,
    naplanBenchmark: 'Well Above Average (Top 1% QLD)',
    medianATAR: 96.2,
    notable: 'Girls school. Median ATAR 96.2 (2024), strong academic tradition. Most selective girls school in QLD.',
    website: 'https://www.bggs.qld.edu.au',
  },
  {
    name: 'Anglican Church Grammar School (Churchie)',
    type: 'Independent',
    suburb: 'East Brisbane',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1173,
    betterEducationRank: 7,
    betterEducationScore: 99,
    naplanBenchmark: 'Well Above Average (Top 2% QLD)',
    medianATAR: 90.0,
    notable: 'Boys school, GPS. NAPLAN avg 506.6 (2025). Y12 ~$32k. 60% improvement in numeracy/writing vs similar schools.',
    website: 'https://www.churchie.com.au',
  },
  {
    name: 'St Aidan\'s Anglican Girls\' School',
    type: 'Independent',
    suburb: 'Corinda',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1158,
    betterEducationRank: 9,
    betterEducationScore: 99,
    naplanBenchmark: 'Well Above Average (Top 2% QLD)',
    medianATAR: 94.1,
    notable: 'Girls school. Median ATAR 94.1 (2024), high NAPLAN results.',
    website: 'https://www.staidans.qld.edu.au',
  },
  {
    name: 'St Joseph\'s College (Gregory Terrace)',
    type: 'Catholic',
    suburb: 'Spring Hill',
    yearLevels: '5–12',
    indicativeICSEA: 1135,
    betterEducationRank: 10,
    betterEducationScore: 99,
    naplanBenchmark: 'Well Above Average (Top 3% QLD)',
    medianATAR: 89.0,
    notable: 'Boys Catholic school. Strong academics and rugby; fees ~$24,214 (Y12 2026).',
    website: 'https://www.terrace.qld.edu.au',
  },
  {
    name: 'Ormiston College',
    type: 'Independent',
    suburb: 'Ormiston',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1140,
    betterEducationRank: 5,
    betterEducationScore: 99,
    naplanBenchmark: 'Well Above Average (Top 2% QLD)',
    medianATAR: 91.0,
    notable: 'Co-ed independent. Consistently strong NAPLAN results.',
    website: 'https://www.ormistoncollege.com.au',
  },
  {
    name: 'Indooroopilly State High School',
    type: 'State',
    suburb: 'Indooroopilly',
    yearLevels: '7–12',
    indicativeICSEA: 1090,
    betterEducationRank: 14,
    betterEducationScore: 97,
    naplanBenchmark: 'Above Average (Top 5% QLD State)',
    medianATAR: 84.0,
    notable: 'Large suburban state school with strong academic and IB options.',
    website: 'https://indoorooshs.eq.edu.au',
  },
  {
    name: 'Mansfield State High School',
    type: 'State',
    suburb: 'Mansfield',
    yearLevels: '7–12',
    indicativeICSEA: 1080,
    betterEducationRank: 15,
    betterEducationScore: 97,
    naplanBenchmark: 'Above Average (Top 5% QLD State)',
    medianATAR: 85.0,
    notable: 'High-performing south-side state school with selective STEM and languages.',
    website: 'https://mansfieldshs.eq.edu.au',
  },
  {
    name: 'Cavendish Road State High School',
    type: 'State',
    suburb: 'Holland Park',
    yearLevels: '7–12',
    indicativeICSEA: 1075,
    betterEducationRank: 18,
    betterEducationScore: 95,
    naplanBenchmark: 'Above Average',
    medianATAR: 82.0,
    notable: 'Popular south-side state school with strong academic and sporting programs.',
    website: 'https://cavendishroadshs.eq.edu.au',
  },
  {
    name: 'Somerville House',
    type: 'Independent',
    suburb: 'South Brisbane',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1186,
    betterEducationRank: 8,
    betterEducationScore: 99,
    naplanBenchmark: 'Well Above Average (Top 2% QLD)',
    medianATAR: 92.9,
    notable: 'Girls independent (Uniting Church). NAPLAN avg 513.1 (2025, #3 QLD). Median ATAR ~92.9. Y12 ~$31,872.',
    website: 'https://www.somerville.qld.edu.au',
  },
  {
    name: 'Brisbane Boys\' College',
    type: 'Independent',
    suburb: 'Toowong',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1164,
    betterEducationRank: 26,
    betterEducationScore: 97,
    naplanBenchmark: 'Well Above Average',
    medianATAR: 88.5,
    notable: 'Boys independent school (Uniting Church). Strong academics, sport and music. Y12 ~$33,260.',
    website: 'https://www.bbc.qld.edu.au',
  },
  {
    name: 'St Margaret\'s Anglican Girls School',
    type: 'Independent',
    suburb: 'Ascot',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1175,
    betterEducationRank: 27,
    betterEducationScore: 98,
    naplanBenchmark: 'Well Above Average',
    medianATAR: 90.0,
    notable: 'Girls independent school. Consistently high ATAR and boarding facilities.',
    website: 'https://www.stmargarets.qld.edu.au',
  },
  {
    name: 'All Hallows\' School',
    type: 'Catholic',
    suburb: 'Fortitude Valley',
    yearLevels: 'Year 5–12',
    indicativeICSEA: 1182,
    betterEducationRank: 11,
    betterEducationScore: 98,
    naplanBenchmark: 'Well Above Average',
    medianATAR: 88.5,
    notable: 'Catholic girls school. Long academic tradition, central city; fees ~$18,950 (2026).',
    website: 'https://www.ahs.qld.edu.au',
  },
  {
    name: 'Villanova College',
    type: 'Catholic',
    suburb: 'Coorparoo',
    yearLevels: 'Year 5–12',
    indicativeICSEA: 1135,
    notable: 'Catholic boys school (Augustinian). Strong community and sporting culture.',
    website: 'https://www.villanova.qld.edu.au',
  },
  {
    name: 'Marist College Ashgrove',
    type: 'Catholic',
    suburb: 'Ashgrove',
    yearLevels: 'Year 5–12',
    indicativeICSEA: 1125,
    notable: 'Catholic boys school. Large boarding and day school, strong rugby tradition. Fees ~$18,710.',
    website: 'https://www.maristashgrove.qld.edu.au',
  },
  {
    name: 'St Peter\'s Lutheran College',
    type: 'Independent',
    suburb: 'Indooroopilly',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1186,
    betterEducationRank: 6,
    betterEducationScore: 99,
    naplanBenchmark: 'Well Above Average (Top 2% QLD)',
    medianATAR: 90.5,
    notable: 'Co-ed independent (Lutheran). NAPLAN avg 515.2 (2025, #2 QLD). Day and boarding, strong academics and music.',
    website: 'https://www.stpeters.qld.edu.au',
  },
  {
    name: 'Queensland Academy for Science Mathematics & Technology (QASMT)',
    type: 'State',
    suburb: 'Toowong',
    yearLevels: '7–12',
    indicativeICSEA: 1185,
    betterEducationRank: 1,
    betterEducationScore: 100,
    naplanBenchmark: 'Well Above Average (Top 0.5% QLD)',
    medianATAR: '38 IB (~95.5+)',
    notable: 'Selective IB World School. Median IB 38 (ATAR 95+), top state performer. Entry by exam + interview.',
    website: 'https://qasmt.eq.edu.au',
  },
  {
    name: 'Queensland Academies Creative Industries (QACI)',
    type: 'State',
    suburb: 'Kelvin Grove',
    yearLevels: '10–12',
    indicativeICSEA: 1162,
    betterEducationRank: 13,
    betterEducationScore: 99,
    naplanBenchmark: 'Well Above Average (Top 1% QLD State)',
    medianATAR: '36 IB (~93.5+)',
    notable: 'Selective IB World School specializing in creative industries (Design, Film, Music, Theatre, Visual Arts) and rigorous academics. Entry via selective exam + portfolio/interview.',
    website: 'https://qaci.eq.edu.au',
  },
  {
    name: 'Somerset College',
    type: 'Independent',
    suburb: 'Mudgeeraba (Gold Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1165,
    betterEducationRank: 16,
    betterEducationScore: 98,
    naplanBenchmark: 'Well Above Average (Gold Coast #1)',
    medianATAR: 89.5,
    notable: 'Co-ed independent. Consistently Gold Coast’s top ATAR school, strong IB and NAPLAN.',
    website: 'https://www.somerset.qld.edu.au',
  },
  {
    name: 'Whitsunday Anglican School',
    type: 'Independent',
    suburb: 'Mackay',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1120,
    betterEducationRank: 17,
    betterEducationScore: 98,
    naplanBenchmark: 'Well Above Average (Top Regional QLD)',
    medianATAR: 90.0,
    notable: 'Regional star: 22% of cohort achieved 99+ ATAR (2024), top regional QLD performer.',
    website: 'https://www.whitsunday.qld.edu.au',
  },
  {
    name: 'Loreto College Coorparoo',
    type: 'Catholic',
    suburb: 'Coorparoo',
    yearLevels: '7–12',
    indicativeICSEA: 1145,
    notable: 'Girls Catholic school. Strong ATAR (median ~90), music and social justice focus.',
    website: 'https://www.loreto.qld.edu.au',
  },
  {
    name: 'Stuartholme School',
    type: 'Independent',
    suburb: 'Toowong',
    yearLevels: '7–12',
    indicativeICSEA: 1163,
    notable: 'Girls boarding/day school (Sacred Heart). Strong ATAR and boarding community.',
    website: 'https://www.stuartholme.com',
  },
  {
    name: 'St Rita\'s College',
    type: 'Catholic',
    suburb: 'Clayfield',
    yearLevels: '7–12',
    indicativeICSEA: 1155,
    notable: 'Girls Catholic school. Consistently high ATAR, Clayfield prestige precinct.',
    website: 'https://www.stritas.qld.edu.au',
  },
  {
    name: 'Clayfield College',
    type: 'Independent',
    suburb: 'Clayfield',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1165,
    betterEducationScore: 97,
    naplanBenchmark: 'Well Above Average',
    medianATAR: 89.0,
    notable: 'Independent PMSA school with innovative Parallel Learning model (transitioned to co-ed). High ATAR outcomes and boarding in inner north.',
    website: 'https://www.clayfield.qld.edu.au',
  },
  {
    name: 'St Joseph\'s Nudgee College',
    type: 'Catholic',
    suburb: 'Boondall',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1115,
    betterEducationScore: 96,
    naplanBenchmark: 'Well Above Average',
    medianATAR: 88.6,
    notable: 'GPS boys Catholic college (est 1891, Edmund Rice tradition). 25.6% achieved 95+ ATAR, 99% QCE attainment, extensive VET/SATs, famous rugby and rowing.',
    website: 'https://www.nudgee.qld.edu.au',
  },
  {
    name: 'St Laurence\'s College',
    type: 'Catholic',
    suburb: 'South Brisbane',
    yearLevels: '5–12',
    indicativeICSEA: 1117,
    betterEducationScore: 95,
    naplanBenchmark: 'Above Average',
    medianATAR: 87.5,
    notable: 'AIC boys Catholic college (est 1915). 100% QCE attainment, strong dual ATAR + VET pathways (400+ certs/diplomas completed annually), central South Bank precinct.',
    website: 'https://www.slc.qld.edu.au',
  },
  {
    name: 'Lourdes Hill College',
    type: 'Catholic',
    suburb: 'Hawthorne',
    yearLevels: '7–12',
    indicativeICSEA: 1125,
    betterEducationScore: 96,
    naplanBenchmark: 'Well Above Average',
    medianATAR: 86.0,
    notable: 'Catholic girls college (Good Samaritan tradition) overlooking Brisbane River. High academic and creative arts performance, ~1,300 students.',
    website: 'https://www.lhc.qld.edu.au',
  },
  {
    name: 'Moreton Bay College',
    type: 'Independent',
    suburb: 'Manly West',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1145,
    betterEducationScore: 97,
    naplanBenchmark: 'Well Above Average',
    medianATAR: 88.5,
    notable: 'Independent girls school (Uniting Church) with sister school MBBC. Consistently strong NAPLAN and ATAR results in the bayside precinct.',
    website: 'https://www.mbc.qld.edu.au',
  },
  {
    name: 'The Gap State High School',
    type: 'State',
    suburb: 'The Gap',
    yearLevels: '7–12',
    indicativeICSEA: 1085,
    betterEducationScore: 96,
    naplanBenchmark: 'Above Average',
    medianATAR: 83.5,
    notable: 'High-performing western suburbs state high school with Accelerated STEM, Leadership Training Centre, and renowned arts programs.',
    website: 'https://thegapshs.eq.edu.au',
  },
  {
    name: 'Mount Gravatt State High School',
    type: 'State',
    suburb: 'Mount Gravatt',
    yearLevels: '7–12',
    indicativeICSEA: 1070,
    betterEducationScore: 95,
    naplanBenchmark: 'Above Average',
    medianATAR: 82.0,
    notable: 'Well-regarded southside state high school. Strong university pathways (close to Griffith University Nathan/Mt Gravatt) and academic excellence classes.',
    website: 'https://mtgravattshs.eq.edu.au',
  },
  {
    name: 'Cairns State High School',
    type: 'State',
    suburb: 'Cairns',
    yearLevels: '7–12',
    indicativeICSEA: 1005,
    notable: 'Top regional North QLD state school with selective academic entry.',
    website: 'https://cairnsshs.eq.edu.au',
  },
  {
    name: 'Townsville State High School',
    type: 'State',
    suburb: 'Townsville',
    yearLevels: '7–12',
    indicativeICSEA: 1010,
    notable: 'Leading North QLD state school with STEM and rugby league academy.',
    website: 'https://townsvilleshs.eq.edu.au',
  },
  {
    name: 'Toowoomba State High School',
    type: 'State',
    suburb: 'Toowoomba',
    yearLevels: '7–12',
    indicativeICSEA: 1000,
    notable: 'Major Darling Downs state school with agricultural and trade focus.',
    website: 'https://toowoombashs.eq.edu.au',
  },
  {
    name: 'Gladstone State High School',
    type: 'State',
    suburb: 'Gladstone',
    yearLevels: '7–12',
    indicativeICSEA: 980,
    notable: 'Central QLD state school with strong VET and trade pathways.',
    website: 'https://gladstonshs.eq.edu.au',
  },
  {
    name: 'Rockhampton State High School',
    type: 'State',
    suburb: 'Rockhampton (Wandal)',
    yearLevels: '7–12',
    indicativeICSEA: 985,
    notable: 'Central QLD regional leader with STEM and agricultural academy.',
    website: 'https://rockhamptonshs.eq.edu.au',
  },
  {
    name: 'Sunshine Coast Grammar School',
    type: 'Independent',
    suburb: 'Forest Glen',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1130,
    notable: 'Co-ed independent on the Sunshine Coast. Strong academics and agriculture.',
    website: 'https://www.scgs.qld.edu.au',
  },
  {
    name: 'Matthew Flinders Anglican College',
    type: 'Independent',
    suburb: 'Buderim',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1140,
    notable: 'Co-ed independent on the Sunshine Coast. High NAPLAN and ATAR results.',
    website: 'https://www.mfac.edu.au',
  },
  {
    name: 'Cannon Hill Anglican College (CHAC)',
    type: 'Independent',
    suburb: 'Cannon Hill',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1125,
    notable: 'Co-ed Anglican school, east Brisbane. Strong music and academic culture.',
    website: 'https://www.chac.qld.edu.au',
  },
  {
    name: 'Iona College',
    type: 'Catholic',
    suburb: 'Wynnum West',
    yearLevels: '5–12',
    indicativeICSEA: 1130,
    notable: 'Boys Catholic school (Oblates). Bayside prestige, strong sport and music.',
    website: 'https://www.iona.qld.edu.au',
  },
  {
    name: 'Redeemer Lutheran College',
    type: 'Independent',
    suburb: 'Rochedale South',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1046,
    notable: 'Co-ed Lutheran school. NAPLAN avg 499.8 (2025, #7 QLD). Strong value private option.',
    website: 'https://www.redeemer.qld.edu.au',
  },
  {
    name: 'All Saints Anglican School',
    type: 'Independent',
    suburb: 'Merrimac (Gold Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1133,
    notable: 'Co-ed Anglican school. NAPLAN avg 494.5 (2025, #9 QLD). Strong academics on Gold Coast.',
    website: 'https://www.all-saints.qld.edu.au',
  },
  {
    name: 'Corinda State High School',
    type: 'State',
    suburb: 'Corinda',
    yearLevels: '7–12',
    indicativeICSEA: 1072,
    notable: 'NAPLAN standout among Brisbane\'s 20 largest schools (2025). Outperforms similar-ICSEA schools in 60%+ of tests. Strong academic and performing arts.',
    website: 'https://corindashs.eq.edu.au',
  },
  {
    name: 'Kelvin Grove State College',
    type: 'State',
    suburb: 'Kelvin Grove',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1094,
    notable: 'IB World School with specialist programs. ICSEA 1094 MySchool 2025. Strong academic and creative options.',
    website: 'https://kelvingrovesc.eq.edu.au',
  },
  {
    name: 'Ferny Grove State High School',
    type: 'State',
    suburb: 'Ferny Grove',
    yearLevels: '7–12',
    indicativeICSEA: 1060,
    notable: 'Strong academic results in Brisbane\'s northwest. Popular state school with good ATAR outcomes.',
    website: 'https://fernygroveshs.eq.edu.au',
  },
  {
    name: 'Kenmore State High School',
    type: 'State',
    suburb: 'Kenmore',
    yearLevels: '7–12',
    indicativeICSEA: 1075,
    notable: 'Consistent academic performer in Brisbane\'s western suburbs. Strong STEM and music programs.',
    website: 'https://kenmoreshs.eq.edu.au',
  },
  // ─── Gold Coast ───────────────────────────────────────────────────────────────
  {
    name: 'A.B. Paterson College',
    type: 'Independent',
    suburb: 'Arundel (Gold Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1150,
    notable: 'Co-ed independent. Median ATAR 88.15 (2024), 24.4% achieved 95+ ATAR. Strong all-round academics.',
    website: 'https://www.abpat.qld.edu.au',
  },
  {
    name: 'St Hilda\'s School',
    type: 'Independent',
    suburb: 'Southport (Gold Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1160,
    notable: 'Girls independent (Anglican). Median ATAR 89.00 (2024), strong academics and boarding.',
    website: 'https://www.sthildas.qld.edu.au',
  },
  {
    name: 'The Southport School (TSS)',
    type: 'Independent',
    suburb: 'Southport (Gold Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1155,
    notable: 'Boys independent (Anglican). Median ATAR 85.95 (2024). GPS sport and strong academics.',
    website: 'https://www.tss.qld.edu.au',
  },
  {
    name: 'Emmanuel College',
    type: 'Independent',
    suburb: 'Carrara (Gold Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1120,
    notable: 'Co-ed independent (Uniting Church). 23.6% achieved 95+ ATAR (2024). Strong community.',
    website: 'https://www.emmanuel.qld.edu.au',
  },
  {
    name: 'Benowa State High School',
    type: 'State',
    suburb: 'Benowa (Gold Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 1080,
    notable: 'Top Gold Coast public school. NAPLAN avg 574.8. Selective academic enrichment program.',
    website: 'https://benowashs.eq.edu.au',
  },
  {
    name: 'Miami State High School',
    type: 'State',
    suburb: 'Miami (Gold Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 1065,
    notable: 'Gold Coast public school. Median ATAR 85.70 (2024). "Stellar Academic Excellence" program.',
    website: 'https://miamishs.eq.edu.au',
  },
  // ─── Toowoomba (Darling Downs) ────────────────────────────────────────────────
  {
    name: 'Toowoomba Grammar School',
    type: 'Independent',
    suburb: 'Toowoomba',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1150,
    notable: 'Boys independent (non-selective). Better Education 95 (top 13% QLD). Strong boarding and academics.',
    website: 'https://www.twgs.qld.edu.au',
  },
  {
    name: 'Fairholme College',
    type: 'Independent',
    suburb: 'Toowoomba',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1160,
    notable: 'Girls independent (Presbyterian). Better Education 95. One of QLD\'s top regional schools.',
    website: 'https://www.fairholme.qld.edu.au',
  },
  {
    name: 'The Glennie School',
    type: 'Independent',
    suburb: 'Toowoomba',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1130,
    notable: 'Girls independent (Anglican). Better Education 95. Boarding and day, strong academics.',
    website: 'https://www.glennie.qld.edu.au',
  },
  {
    name: 'Toowoomba Anglican School',
    type: 'Independent',
    suburb: 'East Toowoomba',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1140,
    notable: 'Co-ed Anglican school. Better Education 97 (top 7% QLD) — highest-ranked Toowoomba school.',
    website: 'https://www.toowoombaanglican.com.au',
  },
  {
    name: 'Concordia Lutheran College',
    type: 'Independent',
    suburb: 'Toowoomba',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1110,
    notable: 'Co-ed Lutheran school. Better Education 94. Strong regional academics and boarding.',
    website: 'https://www.concordia.qld.edu.au',
  },
  // ─── Townsville (North QLD) ───────────────────────────────────────────────────
  {
    name: 'Townsville Grammar School',
    type: 'Independent',
    suburb: 'North Ward (Townsville)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1160,
    notable: 'Co-ed independent. Better Education 97 (top 9% QLD) — leading North QLD school. Boarding.',
    website: 'https://www.tgs.qld.edu.au',
  },
  {
    name: 'The Cathedral School',
    type: 'Independent',
    suburb: 'Mundingburra (Townsville)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1150,
    notable: 'Co-ed independent (Anglican). Better Education 96 (top 11% QLD). Strong academics and boarding.',
    website: 'https://www.cathedral.qld.edu.au',
  },
  {
    name: 'Ryan Catholic College',
    type: 'Catholic',
    suburb: 'Kirwan (Townsville)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1080,
    notable: 'Co-ed Catholic school. Better Education 86 (top 35% QLD). Large North QLD Catholic college.',
    website: 'https://www.ryancatholic.qld.edu.au',
  },
  // ─── Cairns (Far North QLD) ───────────────────────────────────────────────────
  {
    name: 'St Monica\'s College',
    type: 'Catholic',
    suburb: 'Cairns',
    yearLevels: '7–12',
    indicativeICSEA: 1100,
    notable: 'Girls Catholic school. Better Education 94 (top 15% QLD). Leading Far North QLD school.',
    website: 'https://www.stmonicas.qld.edu.au',
  },
  {
    name: 'St Augustine\'s College',
    type: 'Catholic',
    suburb: 'Cairns',
    yearLevels: '7–12',
    indicativeICSEA: 1100,
    notable: 'Boys Catholic school. Better Education 94 (top 16% QLD). Strong academics and sport.',
    website: 'https://www.saintaug.qld.edu.au',
  },
  {
    name: 'Cairns School of Distance Education',
    type: 'State',
    suburb: 'Manunda (Cairns)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1040,
    notable: 'Better Education 94 (top 15% QLD). Largest QLD distance-ed school (3,700 students statewide).',
    website: 'https://cairnssde.eq.edu.au',
  },
// ─── Lockyer / Darling Downs (regional) ────────────────────────────────────
  {
    name: 'Lockyer District State High School',
    type: 'State',
    suburb: 'Gatton (Lockyer Valley)',
    yearLevels: '7–12',
    indicativeICSEA: 960,
    notable: 'Regional state school with strong agricultural and trade programs. Well-known for VET pathways.',
    website: 'https://lockyerdistrictshs.eq.edu.au',
  },
  {
    name: 'Ipswich State High School',
    type: 'State',
    suburb: 'Brassall (Ipswich)',
    yearLevels: '7–12',
    indicativeICSEA: 935,
    notable: 'Major Ipswich state school with strong academic, sporting and cultural programs. MySchool: ~1,850 students.',
    website: 'https://ipswichshs.eq.edu.au',
  },
  {
    name: 'Bremer State High School',
    type: 'State',
    suburb: 'Ipswich',
    yearLevels: '7–12',
    indicativeICSEA: 975,
    notable: 'High-performing Ipswich state school with selective STEM and languages programs.',
    website: 'https://bremershs.eq.edu.au',
  },
  {
    name: 'Rosewood State High School',
    type: 'State',
    suburb: 'Rosewood (Darling Downs)',
    yearLevels: '7–12',
    indicativeICSEA: 940,
    notable: 'Small rural state school. Strong community and agricultural focus.',
    website: 'https://rosewoodshs.eq.edu.au',
  },
  {
    name: 'Kedron State High School',
    type: 'State',
    suburb: 'Kedron (Brisbane N)',
    yearLevels: '7–12',
    indicativeICSEA: 1050,
    notable: 'Strong academic results in Brisbane\'s northern suburbs. Good ATAR outcomes.',
    website: 'https://kedronshs.eq.edu.au',
  },
  // ─── Logan / Redlands ────────────────────────────────────────────────────
  {
    name: 'Marsden State High School',
    type: 'State',
    suburb: 'Marsden (Logan)',
    yearLevels: '7–12',
    indicativeICSEA: 1010,
    notable: 'Large Logan state school with strong academic and sporting programs.',
    website: 'https://marsdenshs.eq.edu.au',
  },
  {
    name: 'Shailer Park State High School',
    type: 'State',
    suburb: 'Shailer Park (Logan)',
    yearLevels: '7–12',
    indicativeICSEA: 995,
    notable: 'Well-regarded Logan school with strong academic outcomes and vocational programs.',
    website: 'https://shailerparkshs.eq.edu.au',
  },
  {
    name: 'Victoria Point State High School',
    type: 'State',
    suburb: 'Victoria Point (Redlands)',
    yearLevels: '7–12',
    indicativeICSEA: 1015,
    notable: 'Bayside Redlands state school with strong academic and marine science programs. MySchool: ~1,380 students.',
    website: 'https://vpshs.eq.edu.au',
  },
  // ─── Moreton Bay ─────────────────────────────────────────────────────────
  {
    name: 'Morayfield State High School',
    type: 'State',
    suburb: 'Morayfield (Moreton Bay)',
    yearLevels: '7–12',
    indicativeICSEA: 975,
    notable: 'Strong academic results in Moreton Bay. Popular state school with good ATAR outcomes.',
    website: 'https://morayfieldshs.eq.edu.au',
  },
  {
    name: 'Deception Bay State High School',
    type: 'State',
    suburb: 'Deception Bay (Moreton Bay)',
    yearLevels: '7–12',
    indicativeICSEA: 960,
    notable: 'Strong academic results in Moreton Bay. Popular state school with good ATAR outcomes.',
    website: 'https://deceptionbayshs.eq.edu.au',
  },
  // ─── Gold Coast extras ───────────────────────────────────────────────────
  {
    name: 'Queensland Academy for Health Sciences (QAHS)',
    type: 'State',
    suburb: 'Southport (Gold Coast)',
    yearLevels: '10–12',
    indicativeICSEA: 1170,
    betterEducationRank: 12,
    betterEducationScore: 100,
    naplanBenchmark: 'Well Above Average (Top 1% QLD State)',
    medianATAR: '37 IB (~94.5+)',
    notable: 'Selective IB World School for health sciences. Entry by exam + interview; top-3 QLD IB results, direct Griffith health pathways.',
    website: 'https://qahs.eq.edu.au',
  },
  {
    name: 'Citipointe Christian College',
    type: 'Independent',
    suburb: 'Carindale (Brisbane E)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1120,
    notable: 'Co-ed independent. NAPLAN primary #2 QLD 572.8 (2025). Strong academics, ~1,700 students.',
    website: 'https://www.citipointe.qld.edu.au',
  },
  {
    name: 'Robina State High School',
    type: 'State',
    suburb: 'Robina (Gold Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 1026,
    notable: 'Gold Coast health-precinct link school near QAHS. ~1,530 students, strong STEM and sport.',
    website: 'https://robinashs.eq.edu.au',
  },
  // ─── Sunshine Coast extras ───────────────────────────────────────────────
  {
    name: "St Andrew's Anglican College",
    type: 'Independent',
    suburb: 'Peregian Springs (Sunshine Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1130,
    notable: 'Co-ed Anglican school with boarding and IB option. Strong academics on the Sunshine Coast.',
    website: 'https://www.saac.qld.edu.au',
  },
  {
    name: 'Immanuel Lutheran College',
    type: 'Independent',
    suburb: 'Buderim (Sunshine Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1119,
    notable: 'Co-ed Lutheran school. 2026 Y12 ~$13,860 — strong value private option on the Sunshine Coast.',
    website: 'https://www.immanuel.qld.edu.au',
  },
  // ─── Ipswich / Logan / Redlands / Moreton Bay extras ─────────────────────
  {
    name: 'Ipswich Grammar School',
    type: 'Independent',
    suburb: 'Ipswich',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1114,
    notable: 'Boys independent (+ Ipswich Girls Grammar). NAPLAN primary 531.5 (#3 QLD 2024), secondary 633.4 (#4 2025); median ATAR 94.1.',
    website: 'https://www.ipswichgrammar.com',
  },
  {
    name: "St Edmund's College",
    type: 'Catholic',
    suburb: 'Woodend (Ipswich)',
    yearLevels: '5–12',
    indicativeICSEA: 1049,
    notable: 'Boys Catholic school (Edmund Rice). ~1,171 students, strong community and sport.',
    website: 'https://www.sec.qld.edu.au',
  },
  {
    name: 'John Paul College',
    type: 'Independent',
    suburb: 'Daisy Hill (Logan)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1090,
    notable: 'Co-ed independent in the Logan growth corridor. Strong ATAR and international program.',
    website: 'https://www.johnpaulcollege.com.au',
  },
  {
    name: 'Sheldon College',
    type: 'Independent',
    suburb: 'Sheldon (Redlands)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1124,
    notable: 'Co-ed independent. ~1,481 students, strong performing arts and technology programs.',
    website: 'https://www.sheldoncollege.com',
  },
  {
    name: 'Cleveland District State High School',
    type: 'State',
    suburb: 'Cleveland (Redlands)',
    yearLevels: '7–12',
    indicativeICSEA: 1030,
    notable: 'Large bayside catchment state school with excellence programs in STEM, arts and sport.',
    website: 'https://clevelanddistrictshs.eq.edu.au',
  },
  {
    name: "St Columban's College",
    type: 'Catholic',
    suburb: 'Caboolture (Moreton Bay)',
    yearLevels: '7–12',
    indicativeICSEA: 1026,
    notable: 'Co-ed Catholic school (EREA). ~1,171 students, strong community in the Moreton Bay growth corridor.',
    website: 'https://www.stc.qld.edu.au',
  },
  // ─── Regional extras ─────────────────────────────────────────────────────
  {
    name: 'Kirwan State High School',
    type: 'State',
    suburb: 'Kirwan (Townsville)',
    yearLevels: '7–12',
    indicativeICSEA: 919,
    notable: 'One of Queensland\'s largest secondaries (~1,922 students). Major STEM, sport and creative excellence programs.',
    website: 'https://kirwanshs.eq.edu.au',
  },
  {
    name: 'The Rockhampton Grammar School',
    type: 'Independent',
    suburb: 'Rockhampton',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1069,
    notable: 'Co-ed independent (est 1881) with boarding ELC–12. ~1,472 students, leading Central QLD school.',
    website: 'https://www.rgs.qld.edu.au',
  },
  {
    name: "St Brendan's College",
    type: 'Catholic',
    suburb: 'Yeppoon (Capricorn Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 994,
    notable: 'Boys Catholic boarding/day school (Edmund Rice). ~1,034 students, strong rugby and community.',
    website: 'https://www.stbrendans.qld.edu.au',
  },
  // ─── Brisbane South / Logan corridor ─────────────────────────────────────
  {
    name: 'Stretton State College',
    type: 'State',
    suburb: 'Stretton (Brisbane S)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1068,
    notable: 'High-performing large P–12 college (~3,500 students) across Gowan + Illaweena campuses.',
    website: 'https://strettonsc.eq.edu.au',
  },
  {
    name: 'Calamvale Community College',
    type: 'State',
    suburb: 'Calamvale (Brisbane S)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1026,
    notable: 'IB World School (PYP + Diploma). ~2,600 students from 66 nationalities.',
    website: 'https://calamvalecc.eq.edu.au',
  },
  {
    name: 'Rochedale State High School',
    type: 'State',
    suburb: 'Rochedale (Brisbane S)',
    yearLevels: '7–12',
    indicativeICSEA: 1034,
    notable: 'Rising southside state school with a performing-arts vision and strong NAPLAN growth.',
    website: 'https://rochedaleshs.eq.edu.au',
  },
  {
    name: 'Springwood State High School',
    type: 'State',
    suburb: 'Springwood (Logan)',
    yearLevels: '7–12',
    indicativeICSEA: 991,
    notable: 'Bushland campus with eSports Hub + Innovation Centre and broad excellence programs.',
    website: 'https://springwoodshs.eq.edu.au',
  },
  {
    name: 'Beenleigh State High School',
    type: 'State',
    suburb: 'Beenleigh (Logan)',
    yearLevels: '7–12',
    indicativeICSEA: 928,
    notable: 'Long-established Logan corridor high with strong vocational and Link-and-Launch pathways.',
    website: 'https://beenleighshs.eq.edu.au',
  },
  {
    name: 'Windaroo Valley State High School',
    type: 'State',
    suburb: 'Bahrs Scrub (Logan)',
    yearLevels: '7–12',
    indicativeICSEA: 972,
    notable: 'Growth-corridor state high with broad curriculum and extracurricular pathways.',
    website: 'https://windaroovalleyshs.eq.edu.au',
  },
  {
    name: 'Canterbury College',
    type: 'Independent',
    suburb: 'Waterford (Logan)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1076,
    notable: 'Co-ed Anglican school (est 1987). Self-described Logan\'s leading all-rounder school.',
    website: 'https://canterbury.qld.edu.au',
  },
  // ─── Gold Coast north / south extras ─────────────────────────────────────
  {
    name: 'Ormeau Woods State High School',
    type: 'State',
    suburb: 'Ormeau (Gold Coast N)',
    yearLevels: '7–12',
    indicativeICSEA: 996,
    notable: '"Four Pillars" model with Excellence Academy (Academic, Dance, Media, Football, Rugby League).',
    website: 'https://ormeauwoodsshs.eq.edu.au',
  },
  {
    name: 'Pimpama State Secondary College',
    type: 'State',
    suburb: 'Pimpama (Gold Coast N)',
    yearLevels: '7–12',
    indicativeICSEA: 966,
    notable: 'Growth-corridor college (opened 2013) serving the northern Gold Coast boom suburbs.',
    website: 'https://pimpamassc.eq.edu.au',
  },
  {
    name: 'Coomera Anglican College',
    type: 'Independent',
    suburb: 'Upper Coomera (Gold Coast N)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1084,
    notable: 'Co-ed Anglican Early Learning–12 college with a future-focused learning program.',
    website: 'https://www.cac.qld.edu.au',
  },
  {
    name: "King's Christian College",
    type: 'Independent',
    suburb: 'Reedy Creek (Gold Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1074,
    notable: 'Co-ed Christian college (est 1980, 2,600+ students) incl. trade training centre; +Pimpama/Logan Village campuses.',
    website: 'https://www.kingscollege.qld.edu.au',
  },
  {
    name: 'Hillcrest Christian College',
    type: 'Independent',
    suburb: 'Reedy Creek (Gold Coast)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1060,
    notable: 'Co-ed Christian college (est 1982, ~1,500 students). Strong community school in the southern Gold Coast growth belt.',
    website: 'https://www.hillcrest.qld.edu.au',
  },
  {
    name: 'Coombabah State High School',
    type: 'State',
    suburb: 'Coombabah (Gold Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 977,
    notable: 'Inclusive campus with excellence programs and wide extracurricular options.',
    website: 'https://coombabashs.eq.edu.au',
  },
  {
    name: 'Elanora State High School',
    type: 'State',
    suburb: 'Elanora (Gold Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 1023,
    notable: 'Independent Public School since 2017 with strong tertiary partnerships.',
    website: 'https://elanorashs.eq.edu.au',
  },
  {
    name: 'Palm Beach-Currumbin State High School',
    type: 'State',
    suburb: 'Palm Beach (Gold Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 1022,
    notable: '~2,600 students with a renowned academic, sporting and arts record ("Nil Sed Optima").',
    website: 'https://pbc-shs.eq.edu.au',
  },
  {
    name: 'Helensvale State High School',
    type: 'State',
    suburb: 'Helensvale (Gold Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 1017,
    notable: '~2,000 students with academies in EXCITE, AFL, netball, dance and Japanese.',
    website: 'https://helensvaleshs.eq.edu.au',
  },
  {
    name: 'Pacific Pines State High School',
    type: 'State',
    suburb: 'Pacific Pines (Gold Coast)',
    yearLevels: '7–12',
    indicativeICSEA: 1009,
    notable: 'Growth-suburb state high focused on excellence pathways and community links.',
    website: 'https://pacificpinesshs.eq.edu.au',
  },
  // ─── Ipswich / Wide Bay / Mackay extras ──────────────────────────────────
  {
    name: 'West Moreton Anglican College',
    type: 'Independent',
    suburb: 'Karrabin (Ipswich)',
    yearLevels: 'Prep–12',
    indicativeICSEA: 1072,
    notable: 'Major Ipswich-region co-ed Anglican school with strong academic and outdoor programs.',
    website: 'https://www.wmac.com.au',
  },
  {
    name: 'Mackay State High School',
    type: 'State',
    suburb: 'South Mackay',
    yearLevels: '7–12',
    indicativeICSEA: 936,
    notable: 'Est 1912, among QLD\'s first state highs. ~1,260 students in the Mackay sugar and mining hub.',
    website: 'https://mackayshs.eq.edu.au',
  },
  {
    name: 'Bundaberg State High School',
    type: 'State',
    suburb: 'Bundaberg South',
    yearLevels: '7–12',
    indicativeICSEA: 944,
    notable: 'Opened 1912 on the Burnett River with an Excel academic enrichment program.',
    website: 'https://bundabergshs.eq.edu.au',
  },
  {
    name: 'Hervey Bay State High School',
    type: 'State',
    suburb: 'Pialba (Hervey Bay)',
    yearLevels: '7–12',
    indicativeICSEA: 963,
    notable: '~1,270 students with marine studies, ag science and USC head-start subjects.',
    website: 'https://herveybayshs.eq.edu.au',
  },
  {
    name: 'James Nash State High School',
    type: 'State',
    suburb: 'Gympie',
    yearLevels: '7–12',
    indicativeICSEA: 976,
    notable: 'Gympie\'s state secondary (est 1977, ~1,100 students) with strong trade and academic pathways.',
    website: 'https://jamesnashshs.eq.edu.au',
  },
];

/** QLD school cost reference (annual tuition, indicative 2026 — Brisbane/South-East) */
export const QLD_SCHOOL_COSTS = {
  stateSchool: {
    tuition: '$0 (free)',
    extras: '~$500–$1,500/yr (Student Resource Scheme, devices, uniforms, excursions)',
    note: 'No tuition fees at Queensland state schools. Selective schools (BSHS, QASMT) have subject/resource levies. Devices ~$500–$900. Trade Training Allowance $164 Y7-10 / $357 Y11-12 offsets costs.',
  },
  catholicSchool: {
    tuition: '$3,000–$24,214/yr secondary (2026 Brisbane)',
    extras: '~$1,000–$2,500/yr (building levy 8–15%, uniforms $500–$800, excursions/camps)',
    note: 'Systemic parish secondaries run ~$3k–$10k (e.g. Mt Maria $9,805 Y10-12 incl levies); congregational colleges higher — typical $14k–$19k (All Hallows $18,950, Marist $18,710, Terrace $24k). Sibling discounts 10–15% at most colleges.',
  },
  independentSchool: {
    tuition: '$2,582–$36,300/yr (QLD median Y12 ~$14,780; Brisbane median ~$18,703)',
    extras: '~$2,000–$5,000/yr (capital/building levy, uniforms, excursions, technology)',
    note: 'Most expensive: Brisbane Grammar $36,300, BGGS ~$34,088, Churchie ~$33,720, Somerville ~$31,872. Indexation ~4.5% in 2026. Boarding adds $22k–$31k on top of tuition. Total K-12 Futurity: Gov $113k / Catholic metro QLD $273k / Independent metro QLD $423k.',
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// VOCATIONAL / TAFE QUEENSLAND (2026)
// Sources: TAFE Queensland, Department of Employment
// ═══════════════════════════════════════════════════════════════════════════

export const QLD_TAFE = {
  feeFreeCourses2026: [
    '22603VIC Certificate IV in Cyber Security — IT & cyber',
    'FNS40222 Certificate IV in Accounting and Bookkeeping — business',
    'ICT30120 Certificate III in Information Technology — IT support',
    'CHC30125 Certificate III in Early Childhood Education and Care — childcare',
    'CHC30121 Certificate III in ECEC (Aboriginal & Torres Strait Islander stream)',
    'CHC50125 Diploma of Early Childhood Education and Care — childcare director',
    'CHC30221 Certificate III in School Based Education Support — teacher aide',
    'CHC40225 Certificate IV in School Based Education Support — senior teacher aide',
    'CHC32015 Certificate III in Community Services — community work',
    'CHC33021 Certificate III in Individual Support (Ageing/Disability) — aged care',
    'CHC40321 Certificate IV in Child, Youth and Family Intervention — youth support',
    'CHC40421 Certificate IV in Youth Work — youth work',
    'CHC43315 Certificate IV in Mental Health — mental health support',
    'HLT30121 Certificate III in Aboriginal and/or Torres Strait Islander Primary Health Care',
    'HLT33115 Certificate III in Health Services Assistance — hospital support',
    'HLT35021 Certificate III in Dental Assisting — dental',
    'HLT37015 Certificate III in Sterilisation Services — hospital sterilisation',
    'HLT37215 Certificate III in Pathology Collection — pathology',
    'HLT37315 Certificate III in Health Administration — health admin',
    'HLT43021 Certificate IV in Allied Health Assistance — allied health',
    'HLT47321 Certificate IV in Health Administration — senior health admin',
    'CHCSS00070 Assist Clients with Medication Skill Set — short course (existing workers)',
    'AHC30122 Certificate III in Agriculture — farming',
    'AHC32822 Certificate III in Rural Operations — rural industries',
    'AHC30722 Certificate III in Horticulture — gardening & landscaping',
    'AHC51422 Diploma of Agribusiness Management — farm business',
    'FBP30121 Certificate III in Food Processing (Brewing) — brewing',
    'SIT30622 Certificate III in Hospitality — hospitality',
    'SIT30125 Certificate III in Tourism — tourism',
    '11054NAT Certificate II in Plumbing Services — pre-apprenticeship',
    'CPC40920 Certificate IV in Plumbing and Services — hydraulic design',
    'CPP40121 Certificate IV in Residential Drafting — building design',
    'MEM40422 Certificate IV in Engineering Drafting — CAD drafting',
    'MSF50222 Diploma of Interior Design — interior design',
    'MSA30208 Certificate III in Manufacturing Technology (CAD) — manufacturing',
  ],
  /** Top priority apprenticeships/traineeships with training fees fully covered for under-25s (contract 1 Jan 2021 – 30 Jun 2027) */
  freeApprenticeshipCoursesU25: [
    'UEE30820 Certificate III in Electrotechnology Electrician — electrical apprenticeship',
    'CPC30220 Certificate III in Carpentry — carpentry apprenticeship',
    'CPC32420 Certificate III in Plumbing — plumbing apprenticeship',
    'AUR30620 Certificate III in Light Vehicle Mechanical Technology — mechanic',
    'SHB30416 Certificate III in Hairdressing — hairdressing',
    'SIT30821 Certificate III in Commercial Cookery — chef/cook',
    'MEM30319 Certificate III in Engineering — Fabrication Trade — boilermaker/welder',
    'MEM30219 Certificate III in Engineering — Mechanical Trade — fitter/machinist',
    'UEE32220 Certificate III in Air-conditioning & Refrigeration — HVAC',
    'AUR30320 Certificate III in Automotive Electrical Technology — auto electrical',
    'AUR32721 Certificate III in Automotive Electric Vehicle Technology — EV technician',
    'AUR31120 Certificate III in Heavy Commercial Vehicle Mechanical — diesel mechanic',
    'SHB30516 Certificate III in Barbering — barbering',
    'CPC33020 Certificate III in Bricklaying/Blocklaying — bricklaying',
    'CPC32620 Certificate III in Roof Plumbing — roof plumbing',
    'CPC31920 Certificate III in Joinery — joinery',
    'CPC30620 Certificate III in Painting and Decorating — painting',
    'RII30820 Certificate III in Civil Construction — civil construction',
    'MSL40122 Certificate IV in Laboratory Techniques — lab technician',
    'CHC33021 Certificate III in Individual Support (traineeship route) — aged care',
  ],
  feeFreeNote: 'Fee-Free TAFE runs to 31 Dec 2026 under the Commonwealth-State National Skills Agreement (NSA) at TAFE QLD + CQUniversity only (CQU 2026 places filled — check availability). One Fee-Free qualification per student 2023–2026 (exception: both Cert III + Diploma of Early Childhood allowed). Open to QLD residents 15+ not enrolled at school/uni, with priority cohorts (under 25, jobseekers, First Nations, carers, disability) guaranteed. Trades, nursing and community courses below sit under sibling programs (Free Apprenticeships U25 / Free Nursing) — check the exact program before enrolling.',
  freeApprenticeships: {
    note: 'Free Apprenticeships for Under 25s extended to 30 June 2027. Covers 130+ priority apprenticeships and traineeships across automotive, construction, engineering, electrotechnology, hospitality, horticulture, manufacturing, retail, and more. Training fees (~$1.60/hr) fully subsidised by QLD Government.',
    industries: ['Automotive', 'Construction & Civil', 'Electrotechnology & Utilities', 'Engineering & Aviation', 'Hospitality & Cookery', 'Agriculture & Horticulture', 'Manufacturing & Furnishing', 'Community Services', 'Arts & Entertainment', 'Retail & Recreation'],
    eligibility: 'Under 25, QLD resident, employed as apprentice/trainee in a priority qualification, contract commenced 1 Jan 2021 – 30 Jun 2027.',
  },
  freeConstructionOver25: 'Free Construction Apprenticeships for Over 25s covers full tuition for ~30 priority construction trades (bricklaying, carpentry, plumbing, painting, tiling, roofing, civil construction, electrical, refrigeration, cabinet-making). Contracts 1 Jul 2024 – 30 Jun 2027 at TAFE QLD + CQUniversity.',
  freeNursing2026: 'Free Nursing: the Diploma of Nursing (HLT54121, Enrolled Nurse) is fully funded in 2026 under Fee-Free TAFE — same residency/age/not-at-school/one-qualification rules apply. 2,000 extra state-funded places added Dec 2025; TAFE QLD notes Semester 1 2026 commencements — check Semester 2 availability.',
  vetStudentLoans2026: 'VET Student Loans indexed caps 2026: Band 1 $6,428 / Band 2 $12,858 / Band 3 $19,290 / Schedule 2 specific courses $96,467. FEE-HELP loan fee is 20% for undergrad non-Table B courses (postgrad exempt). HELP borrowing limit 2026: $129,883 general / $186,544 medicine-dentistry-vet-aviation.',
  typicalCourseCost: '$0–$3,000 (Fee-Free) or $4,000–$15,000 (full-fee diplomas); Free Apprenticeships under 25 cover tuition for priority trades',
  apprenticeshipNote: 'School-based apprenticeships (SATs) available from Year 10 — minimum 7.5 hours/week paid employment + training. SATs combine paid work, TAFE training and school to earn a national qualification while completing QCE.',
};

// ═══════════════════════════════════════════════════════════════════════════
// DEEP ANALYSIS: 15-YEAR-OLD QLD (BRISBANE) HIGH SCHOOL STUDENT — FIRST JOB
// Verified as at 6 November 2026 against OIR QLD (Child Employment Act 2006),
// Fair Work Commission (2026-27 Pay Guides & [2026] FWCFB 75), ATO, Services Australia,
// TransLink SEQ, QCAA / QLD Dept of Education, and QLD TMR.
// ═══════════════════════════════════════════════════════════════════════════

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
