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
