export interface BrisbaneFuelPrice {
  fuel: string;
  pricePerLitre: number; // avg $/L 2026-2027
  note: string;
}

/** Brisbane retail fuel prices (FuelRadar, PetrolSpy, BP terminal gate prices, RACQ quarterly reports) */
export const BRISBANE_FUEL_PRICES: BrisbaneFuelPrice[] = [
  { fuel: 'E10', pricePerLitre: 2.34, note: 'Cheapest ethanol blend — typically 2–5c under ULP 91; cycle range ~$2.05 to $2.34/L' },
  { fuel: 'Unleaded 91', pricePerLitre: 2.38, note: 'Brisbane daily cycle peak 237.7c/L; cycle average ~$2.10–$2.38/L (sawtooth cycle trough dips to ~$1.80–$1.95/L)' },
  { fuel: 'Premium 95', pricePerLitre: 2.50, note: 'For engines requiring 95 RON min — ~12–15c over 91 (Fuel Daddy Brisbane avg U95: 250.0c–255.0c)' },
  { fuel: 'Premium 98', pricePerLitre: 2.63, note: 'Brisbane ULP 98 average ~$2.63/L at cycle peaks' },
  { fuel: 'Diesel', pricePerLitre: 2.66, note: 'Brisbane diesel ~265.5c/L — steadier pricing with no retail sawtooth price cycle' },
  { fuel: 'LPG', pricePerLitre: 1.15, note: 'Australia average ~115c/L — scarce availability; requires dedicated LPG conversion' },
];

export interface BrisbaneFuelCycleMetrics {
  typicalCycleDaysMin: number; // ~28 days (4 weeks)
  typicalCycleDaysMax: number; // ~45 days (6.5 weeks)
  averageCycleDays: number; // ~35 days (5 weeks)
  troughPriceUlp91Min: number; // 1.80 AUD/L
  troughPriceUlp91Max: number; // 1.95 AUD/L
  peakPriceUlp91Min: number; // 2.30 AUD/L
  peakPriceUlp91Max: number; // 2.45 AUD/L
  priceDifferencePerLitre: number; // ~0.40 - $0.55/L spread (avg 0.50)
  savingsPer50LTank: number; // $20.00 - $27.50 per tank
  annualCommuterSavings: number; // $400 - $600/year (15,000km/yr @ 7.5L/100km = 1,125L/yr)
  discountingPhaseDurationWeeks: string; // "4 to 5 weeks gradual price erosion (~1-2c/day)"
  hikePhaseDurationHours: string; // "Rapid 24 to 48 hours spike (+25c to +50c/L)"
}

export const BRISBANE_FUEL_CYCLE_METRICS: BrisbaneFuelCycleMetrics = {
  typicalCycleDaysMin: 28,
  typicalCycleDaysMax: 45,
  averageCycleDays: 35,
  troughPriceUlp91Min: 1.80,
  troughPriceUlp91Max: 1.95,
  peakPriceUlp91Min: 2.30,
  peakPriceUlp91Max: 2.45,
  priceDifferencePerLitre: 0.50,
  savingsPer50LTank: 25.00,
  annualCommuterSavings: 562.50,
  discountingPhaseDurationWeeks: '4 to 5 weeks gradual price drop (~1–2¢/day)',
  hikePhaseDurationHours: '24 to 48 hours rapid surge (+25¢ to +50¢/L)',
};

export interface QldFuelReportingScheme {
  regulation: string;
  governingAct: string;
  enforcementAgency: string;
  reportingWindowMinutes: number;
  maximumPenaltyUnits: number;
  openDataAggregation: string;
  consumerApps: string[];
  fairFuelIndicatorNotes: string;
}

/** Mandatory real-time fuel price reporting in Queensland (Fair Trading Regulation 2018) */
export const QLD_FUEL_REPORTING_SCHEME: QldFuelReportingScheme = {
  regulation: 'Fair Trading (Fuel Price Reporting) Regulation 2018',
  governingAct: 'Fair Trading Act 1989 (Qld)',
  enforcementAgency: 'Queensland Office of Fair Trading (OFT)',
  reportingWindowMinutes: 30, // Retailers must report price changes to state aggregator within 30 mins
  maximumPenaltyUnits: 20, // Infringement notices and statutory fines up to 20 penalty units
  openDataAggregation: 'Central electronic aggregation system publishing real-time open data to authorised publishers',
  consumerApps: ['RACQ Fuel and Deals (Fair Fuel Finder)', 'PetrolSpy', 'FuelRadar', 'MotorMouth', 'Simples'],
  fairFuelIndicatorNotes:
    'RACQ Fair Fuel monitors live open data to rate bowser prices (fair vs unfair) and track Brisbane cycle phases (bottom/trough vs spike/peak), steering motorists to fill up before price hikes.',
};

/** Brisbane fuel price cycle — historically an extended ~4 to 6.5-week "sawtooth" (ACCC & RACQ). Fill at the trough or use live fuel apps. */
export const BRISBANE_PRICE_CYCLE = {
  days: 35,
  durationRange: '4 to 6.5 weeks (28–45 days)',
  troughRange: '$1.80 – $1.95 / L',
  peakRange: '$2.30 – $2.45 / L',
  annualCommuterSavings: '$400 – $600 / year',
  note: 'Brisbane and South East Queensland run an asymmetric ~4 to 6.5-week "sawtooth" price cycle tracked by RACQ and the ACCC. Prices fall slowly by 1–2¢/day over 4–5 weeks until bottoming out at ~$1.80–$1.95/L, then surge 25–50¢/L in just 24–48 hours to peak at ~$2.30–$2.45/L. Filling only during the trough saves $20–$27.50 per 50L tank — yielding $400–$600/year in annual commuting savings for a typical driver!',
};

export interface EvChargingTier {
  tier: string;
  pricePerKwh: number;
  typicalRateRange: string;
  sourceOrProvider: string;
  notes: string;
}

/** EV charging tariff tiers in South East Queensland (Energex network, 2026-2027) */
export const EV_CHARGING_TIERS: EvChargingTier[] = [
  {
    tier: 'Rooftop Solar Self-Consumption',
    pricePerKwh: 0.07,
    typicalRateRange: '$0.05 – $0.08 / kWh',
    sourceOrProvider: 'Home Solar PV System',
    notes: 'Opportunity cost of solar feed-in tariff (FIT) forgone. The cheapest possible way to fuel an EV in Queensland.',
  },
  {
    tier: 'Home Dedicated EV / Super Off-Peak',
    pricePerKwh: 0.20,
    typicalRateRange: '$0.18 – $0.22 / kWh',
    sourceOrProvider: 'Energex Controlled Load 2 / Retailer EV Night Tariffs (e.g. 12am–6am)',
    notes: 'Dedicated overnight EV charging window. Fully replenishes a 60 kWh battery from 10% to 80% for ~$8.40.',
  },
  {
    tier: 'Home Flat Residential Tariff',
    pricePerKwh: 0.28,
    typicalRateRange: '$0.26 – $0.30 / kWh',
    sourceOrProvider: 'AER Default Market Offer (DMO 2026-27, Energex Network: 27.97c/kWh)',
    notes: 'Standard single-rate home tariff. Charging at any time of day costs ~2.5x less than equivalent petrol per 100km.',
  },
  {
    tier: 'Public Destination AC (7kW–22kW)',
    pricePerKwh: 0.40,
    typicalRateRange: '$0.35 – $0.50 / kWh',
    sourceOrProvider: 'Shopping centres, councils, hotels (Chargefox, Exploren)',
    notes: 'Slow AC charging while parked for 2–4 hours. Some council and shopping centres offer free 1–2 hr top-ups.',
  },
  {
    tier: 'Public DC Fast / Ultra-Rapid (50kW–350kW)',
    pricePerKwh: 0.65,
    typicalRateRange: '$0.55 – $0.75 / kWh',
    sourceOrProvider: 'Evie Networks, Chargefox, BP Pulse, Tesla Supercharger',
    notes: 'High-speed highway corridor charging (adds ~250km in 20-30 min). Per-km cost approaches efficient petrol hatchbacks.',
  },
];

export interface EvVsPetrolDefaults {
  kmPerYear: number;
  petrolLPer100km: number;
  petrolPricePerLitre: number;
  evKwhPer100km: number;
  homeOffPeakPricePerKwh: number;
  publicFastPricePerKwh: number;
  publicFastSharePct: number; // % of EV charging done at public fast chargers
}

/** Default 2026-2027 assumptions for the EV vs Petrol comparator */
export const EV_VS_PETROL_DEFAULTS: EvVsPetrolDefaults = {
  kmPerYear: 15000,
  petrolLPer100km: 7.5, // typical small hatchback in mixed Brisbane traffic (2026-2027)
  petrolPricePerLitre: 2.38, // Brisbane ULP 91 cycle benchmark
  evKwhPer100km: 15.0, // typical compact EV (e.g. BYD Dolphin / MG4 / Atto 3)
  homeOffPeakPricePerKwh: 0.28, // AER Default Market Offer 2026-27: Energex flat residential 27.97c/kWh
  publicFastPricePerKwh: 0.65, // DC public fast charging ~55–75c/kWh; ~65c at Evie/Chargefox hubs
  publicFastSharePct: 10, // 90% home charging / 10% public fast charging
};

// ============================================================================
// 5. MAINTENANCE BENCHMARKS: USED HATCHBACK VS EV
// ============================================================================
