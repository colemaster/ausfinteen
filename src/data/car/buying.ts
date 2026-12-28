export const QLD_REGO_CTP_COSTS = {
  registrationFourCylinder: 385.45,
  registrationEvOrUpToThreeCylinders: 303.10,
  registrationFiveOrSixCylinder: 602.80,
  registrationSevenOrEightCylinder: 838.10,
  trafficImprovementFee: 67.25,
  ctpClass1Min: 411.80,
  ctpClass1Max: 427.80,
  transferFee: 33.65, // TMR vehicle registration transfer fee (distinct from interstate licence transfer fee: $87.05)
  interstateLicenceTransferFee: 87.05, // TMR interstate driver licence transfer fee
  latePaymentFee: 76.65,
  penaltyUnitValue: 172.70, // QLD penalty unit value
};

/** QLD vehicle registration duty (stamp duty) rates (qld.gov.au) */
export const QLD_VEHICLE_DUTY_RATES = {
  hybridOrElectricPer100: 2.00, // $2.00 per $100 (2.0%)
  upToFourCylindersPer100: 3.00, // $3.00 per $100 (3.0%)
  fiveOrSixCylindersPer100: 3.50, // $3.50 per $100 (3.5%)
  sevenOrMoreCylindersPer100: 4.00, // $4.00 per $100 (4.0%)
  transferFee: 33.65, // TMR vehicle transfer fee
  lodgementDeadlineDays: 14, // Buyer must submit transfer within 14 days
};

export interface QldRegoCylinderTier {
  category: string;
  cylinders: string;
  registrationFee: number;
  trafficImprovementFee: number;
  ctpClass1Estimate: number;
  totalAnnualRego: number;
  transferDutyRatePct: number;
  dutyPer100: number;
  transferDutyOn5k: number;
  transferDutyOn10k: number;
  examples: string;
  economicWarning?: string;
}

/**
 * Queensland Annual Registration & Transfer Duty by Engine Cylinders (2026-2027 TMR Schedule)
 * Shows how cylinder count dramatically escalates both annual registration and purchase transfer duty.
 */
export const QLD_REGO_CYLINDER_TIERS: QldRegoCylinderTier[] = [
  {
    category: 'Electric & Up to 3 Cylinders',
    cylinders: '1–3 Cylinders / Electric / Rotary (1 rotor)',
    registrationFee: 303.10,
    trafficImprovementFee: 67.25,
    ctpClass1Estimate: 419.80,
    totalAnnualRego: 790.15,
    transferDutyRatePct: 2.0,
    dutyPer100: 2.00,
    transferDutyOn5k: 100,
    transferDutyOn10k: 200,
    examples: 'BYD Dolphin, MG4, Nissan Leaf, Mitsubishi Mirage (3-cyl)',
    economicWarning: 'Lowest ongoing registration in QLD; qualifies for 2.0% transfer duty green concession.',
  },
  {
    category: '4 Cylinders (First Car Sweet Spot)',
    cylinders: '4 Cylinders / 2 Rotors',
    registrationFee: 385.45,
    trafficImprovementFee: 67.25,
    ctpClass1Estimate: 419.80,
    totalAnnualRego: 872.50,
    transferDutyRatePct: 3.0,
    dutyPer100: 3.00,
    transferDutyOn5k: 150,
    transferDutyOn10k: 300,
    examples: 'Toyota Corolla, Hyundai i30, Mazda 3, Kia Cerato',
    economicWarning: 'The recommended sweet spot for young drivers: balanced rego, affordable insurance, standard 3.0% duty.',
  },
  {
    category: '5 or 6 Cylinders (Higher Ongoing Cost)',
    cylinders: '5–6 Cylinders / 3 Rotors',
    registrationFee: 602.80,
    trafficImprovementFee: 67.25,
    ctpClass1Estimate: 419.80,
    totalAnnualRego: 1089.85,
    transferDutyRatePct: 3.5,
    dutyPer100: 3.50,
    transferDutyOn5k: 175,
    transferDutyOn10k: 350,
    examples: 'Holden Commodore V6, Ford Falcon 4.0L, Subaru Outback 3.6R',
    economicWarning: 'Adds +$217/yr in base rego over a 4-cyl; 3.5% duty rate; higher fuel burn (+30-40%).',
  },
  {
    category: '7 or 8 Cylinders (V8 Money Pit)',
    cylinders: '7–8 Cylinders',
    registrationFee: 838.10,
    trafficImprovementFee: 67.25,
    ctpClass1Estimate: 419.80,
    totalAnnualRego: 1325.15,
    transferDutyRatePct: 4.0,
    dutyPer100: 4.00,
    transferDutyOn5k: 200,
    transferDutyOn10k: 400,
    examples: 'Holden Commodore V8, Ford Falcon XR8, Toyota LandCruiser V8',
    economicWarning: 'Adds +$453/yr in rego over a 4-cyl ($2,265 extra over 5 years!); 4.0% duty rate; severe under-25 insurance surcharge.',
  },
];

export interface RoadsideAssistanceBenchmark {
  provider: string;
  state: string;
  planName: string;
  annualFee: number;
  towingDistanceKm: number;
  calloutsPerYear: string;
  keyFeatures: string;
}

/** Roadside Assistance benchmark options for Australian drivers (2026-2027) */
export const ROADSIDE_ASSISTANCE_BENCHMARKS: RoadsideAssistanceBenchmark[] = [
  {
    provider: 'RACQ',
    state: 'QLD',
    planName: 'Everyday Roadside',
    annualFee: 109,
    towingDistanceKm: 20,
    calloutsPerYear: 'Unlimited standard callouts',
    keyFeatures: 'Covers vehicle for any driver; flat tyres, flat battery jumpstarts, fuel delivery, lockout assistance, 20km metro towing.',
  },
  {
    provider: 'RACQ',
    state: 'QLD',
    planName: 'Everyday Plus',
    annualFee: 179,
    towingDistanceKm: 50,
    calloutsPerYear: 'Unlimited callouts',
    keyFeatures: 'Extended 50km towing radius; caravan & boat trailer cover; up to $1,100 breakdown accommodation or rental car benefit.',
  },
  {
    provider: 'NRMA',
    state: 'NSW / ACT',
    planName: 'Everyday Care',
    annualFee: 139,
    towingDistanceKm: 25,
    calloutsPerYear: 'Unlimited standard callouts',
    keyFeatures: '24/7 roadside assistance, mobile battery replacement, lockout assistance, free metro towing up to 25km.',
  },
];

/** Typical driving lesson cost in South East Queensland (per hour), Oct 2026 — most schools $75–$90/hr (median ~$85); 10-lesson blocks from ~$850 */

export interface PpsrFactorCheck {
  factor: string;
  description: string;
  riskIfNotChecked: string;
}

export interface PpsrSearchData {
  officialFee: number; // 2.00 AUD (GST exempt)
  officialUrl: string;
  registerName: string;
  governingBody: string;
  thirdPartyMarkupRange: { min: number; max: number };
  thirdPartyWarning: string;
  whatItChecks: PpsrFactorCheck[];
  buyerChecklist: string[];
}

/** Official PPSR (Personal Property Securities Register) benchmark data — 2026-2027 */
export const OFFICIAL_PPSR_DATA: PpsrSearchData = {
  officialFee: 2.00,
  officialUrl: 'https://www.ppsr.gov.au',
  registerName: 'Personal Property Securities Register (PPSR)',
  governingBody: 'Australian Financial Security Authority (AFSA)',
  thirdPartyMarkupRange: { min: 25, max: 35 },
  thirdPartyWarning:
    'CAUTION: Do not pay $25 to $35+ on commercial reseller websites ranking on Google Ads. The official Australian Government search fee on ppsr.gov.au is strictly $2.00 (exempt from GST). Third-party sites often run the identical $2 search and pocket a 12x–17x markup.',
  whatItChecks: [
    {
      factor: 'Security Interest (Car Loan / Chattel Mortgage Owing)',
      description:
        'Verifies if a bank, finance company, or dealership holds a registered legal claim over the car from an unpaid loan or debt.',
      riskIfNotChecked:
        'Under section 45 of the PPSA 2009, if the previous owner defaults on their loan, the lender can legally seize and repossess YOUR car with $0 compensation, even if you bought it in complete good faith.',
    },
    {
      factor: 'Written-Off Vehicle Register (NEVDIS Total Loss)',
      description:
        'Checks national records to confirm whether the vehicle was ever declared a total loss due to structural collision, flood, hail, or fire damage.',
      riskIfNotChecked:
        'Statutory write-offs can NEVER legally be registered or driven again in Australia. Repairable write-offs suffer a 20%–30% drop in market resale value and may have hidden structural fatigue.',
    },
    {
      factor: 'Stolen Vehicle Status (NEVDIS / Police Register)',
      description:
        'Confirms the vehicle has not been reported stolen on national police registers across any Australian state or territory.',
      riskIfNotChecked:
        'If you buy a stolen car, police will confiscate it immediately upon detection and return it to the original owner or insurer. You will lose the car and 100% of the money you paid.',
    },
    {
      factor: 'Odometer Inspection History',
      description:
        'Displays historical odometer readings recorded during safety inspections or transfer events to uncover odometer rollbacks.',
      riskIfNotChecked:
        'Odometer tampering hides hundreds of thousands of kilometres of wear and tear, masking impending engine or transmission failure.',
    },
  ],
  buyerChecklist: [
    'Always search using the 17-character VIN (Vehicle Identification Number), NOT just the registration number (plates can be swapped or cloned).',
    'Physically cross-check that the VIN stamped on the car chassis, door jamb, and engine bay matches the registration certificate and the PPSR certificate.',
    'Perform the $2 search on ppsr.gov.au on the EXACT DAY of purchase immediately prior to handing over money (ensures statutory search window protection under the PPSA).',
    'Download and retain the official Australian Government PDF search certificate with its unique search number and timestamp for your records.',
  ],
};

// ============================================================================
// 2. QLD CTP INSURANCE CLASS 1 SCHEME & PROVIDERS
// ============================================================================

export interface QldCtpProvider {
  name: string;
  annualTotalEstimate: number; // Class 1 private passenger total (incl. all levies)
  insurerBasePortion: number; // Insurer premium portion (~$340-$370)
  statutoryLeviesPortion: number; // Statutory levies + TMR admin (~$73.80)
  marketShareNotes: string;
}

export interface QldCtpClass1Breakdown {
  regulationBody: string;
  governingAct: string;
  vehicleClass: string;
  class1MinAnnual: number;
  class1MaxAnnual: number;
  class1AverageAnnual: number;
  insurerPremiumRange: { min: number; max: number };
  statutoryLeviesTotal: number;
  leviesBreakdown: {
    niisqLevy: number;
    statutoryInsuranceSchemeLevy: number;
    hospitalEmergencyLevy: number;
    nominalDefendantLevy: number;
    tmrAdminFee: number;
  };
  racqMarketExitNote: string;
  criticalCoverageNotice: string;
}

/** Licensed QLD CTP insurers and Class 1 indicative rates — 2026-2027 (MAIC regulated) */
export const QLD_CTP_PROVIDERS: QldCtpProvider[] = [
  {
    name: 'Suncorp Insurance',
    annualTotalEstimate: 414.20,
    insurerBasePortion: 340.40,
    statutoryLeviesPortion: 73.80,
    marketShareNotes: 'Largest QLD CTP underwriter; highly competitive quarterly filings within MAIC band.',
  },
  {
    name: 'Allianz Australia',
    annualTotalEstimate: 418.60,
    insurerBasePortion: 344.80,
    statutoryLeviesPortion: 73.80,
    marketShareNotes: 'Consistently priced near scheme median across all quarters.',
  },
  {
    name: 'QBE Insurance',
    annualTotalEstimate: 422.80,
    insurerBasePortion: 349.00,
    statutoryLeviesPortion: 73.80,
    marketShareNotes: 'Third licensed underwriter in the Queensland private vehicle CTP market.',
  },
];

/** Detailed QLD CTP Class 1 statutory breakdown (Motor Accident Insurance Commission, Oct 2026 schedule) */
export const QLD_CTP_CLASS1_BREAKDOWN: QldCtpClass1Breakdown = {
  regulationBody: 'Motor Accident Insurance Commission (MAIC)',
  governingAct: 'Motor Accident Insurance Act 1994 (Qld)',
  vehicleClass: 'Class 1 (Cars, station wagons, and light utilities under 4.5t GVM)',
  class1MinAnnual: 411.80,
  class1MaxAnnual: 427.80,
  class1AverageAnnual: 419.80,
  insurerPremiumRange: { min: 338.00, max: 354.00 },
  statutoryLeviesTotal: 73.80,
  leviesBreakdown: {
    niisqLevy: 106.60, // National Injury Insurance Scheme Queensland (lifetime catastrophic care)
    statutoryInsuranceSchemeLevy: 1.40,
    hospitalEmergencyLevy: 20.60,
    nominalDefendantLevy: 8.40,
    tmrAdminFee: 8.50,
  },
  racqMarketExitNote:
    'IMPORTANT NOTE: RACQ formally exited the Queensland CTP underwriting market on 1 October 2023. RACQ members choose Suncorp, Allianz, or QBE on their registration renewal notice. RACQ continues to sell voluntary Comprehensive and Third-Party Property policies.',
  criticalCoverageNotice:
    'CRITICAL INSURANCE WARNING: CTP covers $0 of vehicle or property damage! It strictly covers liability for personal injury caused to other people (and catastrophic treatment under NIISQ). If you cause an accident and damage someone else\'s vehicle, CTP pays nothing toward their car repairs. Every driver needs at least Third-Party Property Damage insurance to protect against crippling personal liability.',
};

// ============================================================================
// 3. YOUNG DRIVER INSURANCE PROFILES & EXCESS BENCHMARKS (16-20yo)
// ============================================================================

export interface YoungDriverInsuranceProfile {
  ageGroup: string;
  licenceStage: string;
  comprehensiveRange: { min: number; max: number; median: number };
  thirdPartyPropertyRange: { min: number; max: number; median: number };
  typicalTotalExcess: number;
  riskNotes: string;
}

export interface YoungDriverExcessBreakdown {
  standardExcess: number;
  ageExcessUnder21: number;
  inexperiencedDriverExcess: number;
  unlistedDriverExcess: number;
  totalAtFaultExcessEstimate: number;
}

/** Comprehensive & Third-Party Property Insurance benchmarks for young drivers (16-20yo in QLD, 2026-2027) */
export const YOUNG_DRIVER_INSURANCE_PROFILES: YoungDriverInsuranceProfile[] = [
  {
    ageGroup: '16–17 years old',
    licenceStage: 'Learner (L) to Provisional P1 (Red P)',
    comprehensiveRange: { min: 2100, max: 2800, median: 2450 },
    thirdPartyPropertyRange: { min: 480, max: 680, median: 580 },
    typicalTotalExcess: 2100,
    riskNotes:
      'Highest statistical risk tier. Comprehensive insurance can equal over 50% of the market value of a $4,500 runabout every single year. Third-Party Property Damage (TPPD) is the sensible, cost-effective alternative for older cash cars.',
  },
  {
    ageGroup: '18–19 years old',
    licenceStage: 'Provisional P1 / P2 (Green P)',
    comprehensiveRange: { min: 1800, max: 2500, median: 2150 },
    thirdPartyPropertyRange: { min: 440, max: 620, median: 520 },
    typicalTotalExcess: 1800,
    riskNotes:
      'Gradual decrease as the driver progresses to P2 plates and builds 1–2 years of verified claim-free driving history.',
  },
  {
    ageGroup: '20 years old',
    licenceStage: 'Provisional P2 / Open Licence',
    comprehensiveRange: { min: 1600, max: 2200, median: 1850 },
    thirdPartyPropertyRange: { min: 380, max: 540, median: 450 },
    typicalTotalExcess: 1500,
    riskNotes:
      'Premiums begin easing as drivers approach adult age brackets; inexperience loadings drop substantially after age 21 and 25.',
  },
];

/** Typical out-of-pocket claim excess breakdown for under-21 drivers involved in an at-fault accident */
export const YOUNG_DRIVER_EXCESS_BREAKDOWN: YoungDriverExcessBreakdown = {
  standardExcess: 650,
  ageExcessUnder21: 800,
  inexperiencedDriverExcess: 650,
  unlistedDriverExcess: 1500,
  totalAtFaultExcessEstimate: 2100,
};

/** Young driver insurance money-saving tips & fraud warnings */
export const YOUNG_DRIVER_INSURANCE_TIPS = [
  {
    tip: 'Avoid "Fronting" (Listing a Parent as Primary Driver)',
    detail:
      'Never list a parent as the main driver if the young driver drives the car the majority of the time. Insurers investigate collision claims thoroughly; discovering fronting is treated as insurance fraud, resulting in outright claim denial and policy cancellation.',
  },
  {
    tip: 'Choose Third-Party Property Damage for Sub-$6,000 Cars',
    detail:
      'If your car is worth $4,000 to $5,000, paying $2,400/year for comprehensive insurance means you repurchased the car in insurance fees every 2 years! Third-Party Property Damage ($450–$650/yr) covers up to $20M in damage you cause to other luxury cars while you self-insure your own runabout.',
  },
  {
    tip: 'Pay Annually Instead of Monthly',
    detail:
      'Insurers charge 10% to 18% extra in administration and interest fees when paying month-to-month. Paying annually saves $200–$400 upfront.',
  },
  {
    tip: 'Select Cars with Low Risk Profiles and High ANCAP Safety',
    detail:
      'Small 4-cylinder naturally aspirated hatchbacks (Corolla, i30, Cerato) have the lowest statistical claims rates. Turbocharged, modified, rear-wheel-drive, or older performance cars incur massive risk loadings.',
  },
  {
    tip: 'Take Advantage of Low-Kilometre or Pay-As-You-Drive Discounts',
    detail:
      'If driving under 10,000 km/year (e.g., local commute to school, uni, or part-time work), choose a pay-as-you-drive policy for discounts of 15% to 25%.',
  },
];

export interface FirstCarCostDefaults {
  averagePurchasePrice: number;
  regoAnnual: number;
  ctpAnnual: number;
  comprehensiveInsuranceUnder25: number;
  servicingAnnual: number;
  tiresAndRepairsAnnual: number;
  fuelWeekly: number;
  roadsideAssistanceAnnual: number;
}

/**
 * First-car running-cost defaults for QLD under-25 drivers (2026-2027 parameters) — the single
 * source of truth for the teen-car calculator defaults.
 */
export const FIRST_CAR_COST_DEFAULTS: FirstCarCostDefaults = {
  averagePurchasePrice: 4500, // typical teen first-car budget (used small hatch)
  regoAnnual:
    QLD_REGO_CTP_COSTS.registrationFourCylinder + QLD_REGO_CTP_COSTS.trafficImprovementFee, // $452.70 (4-cyl, excl. CTP)
  ctpAnnual: (QLD_REGO_CTP_COSTS.ctpClass1Min + QLD_REGO_CTP_COSTS.ctpClass1Max) / 2, // $419.80 (midpoint of Class 1 CTP)
  comprehensiveInsuranceUnder25: 1650, // under-25 comprehensive quotes $1,532–$2,178 (iSelect, Oct 2026)
  servicingAnnual: 450, // annual logbook service + fluid changes for a used hatch
  tiresAndRepairsAnnual: 350, // tyres amortised over life + minor repairs
  fuelWeekly: 50, // ~15,000 km/yr @ 6.5–7.0L/100km @ $2.38/L ULP 91 ≈ $49.66/wk
  roadsideAssistanceAnnual: 109, // RACQ Everyday roadside assistance (racq.com.au)
};

// ============================================================================
// 4. FUEL & EV CHARGING BENCHMARKS
// ============================================================================

export interface CarMaintenanceBenchmark {
  model: string;
  category: 'ICE Petrol' | 'Hybrid' | 'Electric (EV)';
  serviceInterval: string;
  annualServiceCost: { min: number; max: number; average: number };
  fiveYearMaintenanceTotal: number;
  brakesLifespanKm: string;
  tyresLifespanKm: string;
  timingMechanism: 'Timing Chain (No replacement)' | 'Timing Belt (Replace every 100k km)' | 'Direct Drive / Reduction Gear';
  keyAdvantages: string;
  firstCarBuyerTips: string;
}

/** Real-world maintenance & reliability benchmarks for popular used first cars in Australia */
export const CAR_MAINTENANCE_BENCHMARKS: CarMaintenanceBenchmark[] = [
  {
    model: 'Toyota Corolla (1.8L / 2.0L Petrol / Hybrid)',
    category: 'ICE Petrol',
    serviceInterval: '12 months or 15,000 km',
    annualServiceCost: { min: 245, max: 350, average: 280 },
    fiveYearMaintenanceTotal: 1750,
    brakesLifespanKm: '50,000 – 70,000 km (Pads) / 100,000 km (Rotors)',
    tyresLifespanKm: '45,000 – 60,000 km',
    timingMechanism: 'Timing Chain (No replacement)',
    keyAdvantages:
      'Gold standard for first-car reliability in Australia; lowest capped-price servicing fees; abundant cheap aftermarket and wreckers parts; rock-solid resale value.',
    firstCarBuyerTips:
      'Check logbook for regular 10,000–15,000 km oil changes. Beware ex-rideshare or delivery vehicles with 250,000+ km disguised with fake stamps.',
  },
  {
    model: 'Hyundai i30 (2.0L / 1.6L Petrol)',
    category: 'ICE Petrol',
    serviceInterval: '12 months or 15,000 km',
    annualServiceCost: { min: 300, max: 420, average: 350 },
    fiveYearMaintenanceTotal: 1950,
    brakesLifespanKm: '45,000 – 65,000 km',
    tyresLifespanKm: '40,000 – 55,000 km',
    timingMechanism: 'Timing Chain (No replacement)',
    keyAdvantages:
      'High reliability record, modern infotainment (Apple CarPlay/Android Auto standard on 2017+ models), extensive independent mechanic familiarity.',
    firstCarBuyerTips:
      'Check clutch pedal engagement on manual models, and ensure dual-clutch automatic transmissions (DCT on 1.6T models) shift cleanly without shuddering at low speeds.',
  },
  {
    model: 'Mazda 3 (2.0L / 2.5L SkyActiv Petrol)',
    category: 'ICE Petrol',
    serviceInterval: '12 months or 10,000 km (shorter interval!)',
    annualServiceCost: { min: 340, max: 480, average: 390 },
    fiveYearMaintenanceTotal: 2350,
    brakesLifespanKm: '40,000 – 60,000 km',
    tyresLifespanKm: '40,000 – 50,000 km',
    timingMechanism: 'Timing Chain (No replacement)',
    keyAdvantages:
      'Premium interior craftsmanship, engaging driving dynamics, durable naturally aspirated SkyActiv engines.',
    firstCarBuyerTips:
      'CRITICAL: Mazda 3 requires servicing every 10,000 km (rather than 15,000 km). Driving 15,000 km/year requires 3 services every 2 years, increasing long-term maintenance costs.',
  },
  {
    model: 'Kia Cerato (2.0L Petrol)',
    category: 'ICE Petrol',
    serviceInterval: '12 months or 15,000 km',
    annualServiceCost: { min: 320, max: 520, average: 380 },
    fiveYearMaintenanceTotal: 2150,
    brakesLifespanKm: '45,000 – 65,000 km',
    tyresLifespanKm: '40,000 – 55,000 km',
    timingMechanism: 'Timing Chain (No replacement)',
    keyAdvantages:
      '7-year factory warranty transfers to subsequent owners if within age and kilometre caps; spacious cabin and practical hatchback cargo volume.',
    firstCarBuyerTips:
      'Minor logbook services are affordable (~$320), but major milestone services (e.g. 4-year / 60,000 km) spike to $650+. Ask the seller if the 60,000 km service has already been completed.',
  },
  {
    model: 'Electric Vehicle (e.g. BYD Dolphin / Atto 3, MG4, Tesla Model 3)',
    category: 'Electric (EV)',
    serviceInterval: '12–24 months or 20,000 km (or condition-based)',
    annualServiceCost: { min: 150, max: 250, average: 190 },
    fiveYearMaintenanceTotal: 980,
    brakesLifespanKm: '100,000 – 150,000+ km (Regenerative braking saves friction pads)',
    tyresLifespanKm: '35,000 – 45,000 km (Faster wear due to battery mass and instant torque)',
    timingMechanism: 'Direct Drive / Reduction Gear',
    keyAdvantages:
      '40% to 60% cheaper annual maintenance than petrol hatches; zero oil changes, spark plugs, timing belts, fuel filters, exhaust mufflers, or catalytic converters; brake pads last over 100,000 km.',
    firstCarBuyerTips:
      'Consumables warning: EV tyres wear 15%–25% faster due to battery weight and instant electric motor torque. Budget $700–$1,000 for quality low-rolling-resistance tyres every 3–4 years. Always request a high-voltage battery State of Health (SOH) readout before purchasing used.',
  },
];

// ============================================================================
// 6. FIRST-CAR BUYER CHECKLIST & RED FLAGS
// ============================================================================

export interface FirstCarBuyerStep {
  stepNumber: number;
  title: string;
  cost: string;
  description: string;
  redFlags: string[];
}

export const FIRST_CAR_BUYER_CHECKLIST: FirstCarBuyerStep[] = [
  {
    stepNumber: 1,
    title: 'Pre-Inspection Online Background Check',
    cost: '$2.00 (ppsr.gov.au)',
    description:
      'Obtain the 17-character VIN from the seller and run a $2 search on ppsr.gov.au. Confirm $0 finance owing, zero statutory/repairable write-off records, and no stolen vehicle alerts.',
    redFlags: [
      'Seller refuses to provide the VIN before meeting.',
      'PPSR shows registered finance interest (bank can repossess car).',
      'Listed as statutory write-off (illegal to register in Australia).',
    ],
  },
  {
    stepNumber: 2,
    title: 'QLD Safety Certificate (Roadworthy / RWC)',
    cost: '$0 (Seller\'s legal obligation)',
    description:
      'In Queensland, private sellers are legally required to obtain a valid Safety Certificate before offering a light vehicle for sale. Certificates are valid for 2 months or 2,000 km (whichever comes first) for private sellers.',
    redFlags: [
      'Seller claims "it will easily pass a roadworthy, you just get it yourself". Never buy without an existing, verified Safety Certificate.',
      'Safety Certificate expired or issued for a different VIN.',
    ],
  },
  {
    stepNumber: 3,
    title: 'Independent Mechanical Pre-Purchase Inspection',
    cost: '$180 – $280',
    description:
      'Hire a mobile mechanic (RACQ, RedBook Inspect, or trusted local workshop) to inspect engine compression, transmission shifting, suspension bushings, cooling system, and underbody structural rust.',
    redFlags: [
      'Seller refuses to allow a professional mobile mechanic to inspect the vehicle.',
      'Milky white substance under engine oil cap (blown head gasket).',
      'Blue or thick white smoke from exhaust upon acceleration.',
    ],
  },
  {
    stepNumber: 4,
    title: 'Test Drive & Operational Checks',
    cost: '$0',
    description:
      'Drive the car from a completely cold start. Test air conditioning, power windows, wipers, lights, reverse gear, emergency brake on a hill, and feel for vibrations at 80–100 km/h on an open road.',
    redFlags: [
      'Engine is already warm when you arrive (seller may be hiding hard cold-start issues or smoky morning starts).',
      'Car pulls to one side when braking in a straight line.',
      'Check engine light illuminated or bulb removed to hide error codes.',
    ],
  },
  {
    stepNumber: 5,
    title: 'Transfer of Vehicle Registration & Duty',
    cost: '$33.65 transfer fee + 3.0%–3.5% stamp duty',
    description:
      'Complete the TMR vehicle transfer application (Form F3520 or via myaccount.qld.gov.au within 14 days). Queensland vehicle registration transfer duty is $3.00 per $100 for 1–4 cylinder/hybrid/EV vehicles up to $4,500.',
    redFlags: [
      'Seller requests understating purchase price on transfer form to dodge stamp duty (violates TMR regulations and voids dispute protections).',
      'Name on registration papers does not match the seller\'s driver licence.',
    ],
  },
];

// ============================================================================
// 7. BRISBANE PARKING ZONES & RULES
// ============================================================================
