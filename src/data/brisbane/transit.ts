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
