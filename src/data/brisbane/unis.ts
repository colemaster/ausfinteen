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
