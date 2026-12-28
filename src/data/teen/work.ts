export { JUNIOR_AWARD_RATES, PENALTY_RATES, WORKPLACE_ALLOWANCES } from "./awards";

/**
 * Australian State & Territory Working Age & School Hours Rules for 15-Year-Olds.
 * Sources: Fair Work Ombudsman, State Child Employment Acts across all 8 jurisdictions.
 */
export interface StateWorkingHoursRule {
  state: string;
  stateCode: 'QLD' | 'NSW' | 'VIC' | 'WA' | 'SA' | 'TAS' | 'ACT' | 'NT';
  legislation: string;
  regulator: string;
  minAgeGeneral: string;
  minAgeLightOrDelivery: string;
  parentConsentMandatory: boolean;
  parentConsentDetails: string;
  schoolTermMaxHours: string;
  schoolDayMaxHours: string;
  nonSchoolDayMaxHours?: string;
  holidayMaxHours: string;
  nightWorkRestrictions: string;
  mandatoryRestBreaks: string;
  rulesFor15YearOlds: string;
  keyRule: string;
}

export const AU_STATE_WORKING_HOURS_RULES: StateWorkingHoursRule[] = [
  {
    state: 'Queensland (QLD)',
    stateCode: 'QLD',
    legislation: 'Child Employment Act 2006 & Child Employment Regulation 2016',
    regulator: 'Office of Industrial Relations / Business Queensland',
    minAgeGeneral: '13 years (retail, fast food, hospitality)',
    minAgeLightOrDelivery: '11 years (supervised delivery of newspapers & pamphlets between 6:00am and 6:00pm)',
    parentConsentMandatory: true,
    parentConsentDetails: 'Mandatory signed Parent Consent Form CE1 (chief-executive approved form under Child Employment Act 2006 s 10(3); formerly Form 1) required BEFORE first shift; must state student DOB and official school hours, be updated within 14 days if school hours change, and be retained on file by the employer for 2 years.',
    schoolTermMaxHours: 'Max 12 hours per week during school terms (combined across all employers)',
    schoolDayMaxHours: 'Max 4 hours on a school day (zero work permitted during school hours)',
    nonSchoolDayMaxHours: 'Max 8 hours on a non-school day (weekend / student-free day)',
    holidayMaxHours: 'Max 38 hours per week in school holidays (max 8 hrs/day; working >30 hrs/wk for one employer triggers compulsory 12.0% Super Guarantee under SGAA 1992 s 27(1)(a))',
    nightWorkRestrictions: 'Strict curfew: No work between 10:00pm and 6:00am (6:00pm to 6:00am for 11–12yo deliveries); if finishing after 6:00pm, employer must ensure child is accompanied or safe transport home is arranged',
    mandatoryRestBreaks: '1-hour rest pause after 4 continuous hours; minimum 12-hour break between shifts',
    rulesFor15YearOlds: 'Under QLD law, 15-year-olds (Year 9/10) who have not completed Year 10 are classified as "school-aged children" and protected by the 12 hr/week term cap, 4 hr school-day limit, 38 hr/week holiday cap, mandatory signed Form CE1, 10pm curfew, and safe transport rules after 6pm (enforced by OIR Child Employment Inspectorate on 1300 362 128).',
    keyRule: 'School attendance is compulsory; employers cannot roster students during school hours. Form CE1 is legally mandatory for all workers under 16 (unless Year 10 is completed).',
  },
  {
    state: 'Victoria (VIC)',
    stateCode: 'VIC',
    legislation: 'Child Employment Act 2003 (as amended by Child Employment Amendment Act 2022) & Education and Training Reform Act 2006',
    regulator: 'Wage Inspectorate Victoria (Department of Premier and Cabinet)',
    minAgeGeneral: '15 years without licence (13–14 requires employer Child Employment Licence; 11 for deliveries)',
    minAgeLightOrDelivery: '11 years for delivery of newspapers/pamphlets; 13–14 years for light work (retail, food, delivery) with employer licence; under 13 entertainment only',
    parentConsentMandatory: true,
    parentConsentDetails: 'Mandatory written parental consent for under-15 Child Employment Licence; employer must hold licence before child works; all adult supervisors must hold valid WWCC.',
    schoolTermMaxHours: 'Max 12 hours per week during school terms (for under 15)',
    schoolDayMaxHours: 'Max 3 hours on a school day (for under 15)',
    nonSchoolDayMaxHours: 'Max 6 hours on a non-school day (for under 15)',
    holidayMaxHours: 'Max 30 hours per week in school holidays (max 6 hrs/day for under 15; 38 hrs/wk for 15+)',
    nightWorkRestrictions: 'Strict curfew: No work between 9:00pm and 6:00am (for under 15)',
    mandatoryRestBreaks: '30-minute rest break after 3 continuous hours; minimum 12-hour break between shifts for under-15s; direct adult supervision with WWCC required',
    rulesFor15YearOlds: 'At 15, teens are no longer classified as "children" under the Child Employment Act 2003; employers do not need a licence for retail/hospitality. However, school is compulsory until 17 so work during school hours is prohibited.',
    keyRule: 'Under Child Employment Act 2003, at 15 you can work in retail or hospitality without an employer licence. Under-15s require an employer licence from Wage Inspectorate Victoria and direct WWCC adult supervision.',
  },
  {
    state: 'New South Wales (NSW)',
    stateCode: 'NSW',
    legislation: 'Children and Young Persons (Care and Protection) Act 1998, Industrial Relations (Child Employment) Act 2006 & Education Act 1990',
    regulator: 'NSW Industrial Relations / Office of the Children\'s Guardian',
    minAgeGeneral: 'No statutory minimum age for general retail/hospitality (Modern Awards apply; employer policies typically 14 or 15)',
    minAgeLightOrDelivery: '11 years for newspaper/pamphlet/pharmacy delivery; Office of Children\'s Guardian Authority & Code of Practice mandatory for entertainment, modelling & door-to-door',
    parentConsentMandatory: false,
    parentConsentDetails: 'Standard employer HR onboarding practice for minors; legally mandatory in entertainment, modelling, and door-to-door sales under OCG Code of Practice.',
    schoolTermMaxHours: 'No strict statutory hour cap in retail; compulsory schooling until 17 (work cannot interfere with education; guideline max 50h combined school+work)',
    schoolDayMaxHours: 'Max 4 hours on a school day (under 15 guideline); strictly outside school hours (8:30am–3:30pm)',
    nonSchoolDayMaxHours: 'Standard award limits (up to 8 hrs/day)',
    holidayMaxHours: 'Standard award full-time limits apply (max 38 hrs/week)',
    nightWorkRestrictions: 'Cannot work after 9:00pm on school nights (under 15 guideline); safe travel home required for late shifts',
    mandatoryRestBreaks: '1-hour rest break after 4 hours of work; minimum 12-hour break between shifts (under 15 Code of Practice guideline)',
    rulesFor15YearOlds: '15-year-olds can work in retail, supermarkets, and cafes outside school hours under Modern Awards (e.g. Retail or Fast Food Award). No child employment permit required for 15yos. Compulsory schooling applies until 17.',
    keyRule: 'Work must not interfere with education or health. Compulsory schooling applies until 17; shifts must not clash with school hours and employers must ensure safe transport home.',
  },
  {
    state: 'Western Australia (WA)',
    stateCode: 'WA',
    legislation: 'Children and Community Services Act 2004 (Part 7) & School Education Act 1999',
    regulator: 'Department of Energy, Mines, Industry Regulation and Safety (DEMIRS) / Wageline',
    minAgeGeneral: '15 years for general retail, food services & hospitality',
    minAgeLightOrDelivery: '13–14 years for light work (shops, cafes, trolley collection, pamphlet delivery) with written parent permission; 10–12 years for delivery accompanied by an adult (6:00am–7:00pm)',
    parentConsentMandatory: true,
    parentConsentDetails: 'Mandatory written Wageline Parental Permission Form for 13–14 year olds before starting work; severe statutory penalties up to $24,000 (individual) / $120,000 (body corporate) under s 190.',
    schoolTermMaxHours: 'No work during school hours; max 12–16 hrs/week recommended outside school times; must not cause school fatigue',
    schoolDayMaxHours: 'Outside school hours only (after 3:30pm; between 6:00am and 10:00pm for 13–14yos)',
    nonSchoolDayMaxHours: 'Standard award limits (between 6:00am and 10:00pm for 13–14yos)',
    holidayMaxHours: 'Standard award full-time limits apply (max 38 hrs/week)',
    nightWorkRestrictions: 'Strict curfew: No work between 10:00pm and 6:00am for 13–14 year olds (6:00pm–6:00am for 10–12yo deliveries)',
    mandatoryRestBreaks: 'Modern award meal and rest break rules apply; shifts must end with safe travel arrangements',
    rulesFor15YearOlds: '15-year-olds can work in retail, hospitality, and fast food outside school hours without the statutory 13–14 parent permission form. School attendance is compulsory until end of year turned 17.',
    keyRule: 'Parental permission form is legally mandatory for 13–14 year olds under s 190 (fines up to $120k). 15-year-olds can work retail and hospitality freely outside school hours.',
  },
  {
    state: 'South Australia (SA)',
    stateCode: 'SA',
    legislation: 'Education and Children\'s Services Act 2019 (s 74) & Work Health and Safety Act 2012',
    regulator: 'SafeWork SA / Department for Education',
    minAgeGeneral: 'No statutory minimum age (businesses set hiring policies, typically 14 or 15 in line with Modern Awards)',
    minAgeLightOrDelivery: 'No statutory minimum age for light work',
    parentConsentMandatory: false,
    parentConsentDetails: 'Standard employer onboarding practice for minors; formal exemption from school principal required for full-time work at 15.',
    schoolTermMaxHours: 'Cannot work during school hours; work must not render child unfit for school/education or cause fatigue (s 74 offence)',
    schoolDayMaxHours: 'Outside school hours only (afternoons/evenings)',
    nonSchoolDayMaxHours: 'Standard award limits (up to 8 hrs/day)',
    holidayMaxHours: 'Standard award full-time limits apply (max 38 hrs/week)',
    nightWorkRestrictions: 'No work that compromises sleep, health, safety, or school fitness (s 74 offence, max $10,000 fine)',
    mandatoryRestBreaks: 'Standard Modern Award rest and meal break schedules apply',
    rulesFor15YearOlds: '15-year-olds can work part-time/casual shifts in retail and hospitality outside school hours. Full-time employment (30+ hrs/wk) requires a formal school exemption from the school principal.',
    keyRule: 'Section 74 of the Education and Children\'s Services Act 2019 makes it an offence (max $10,000 fine) to employ a school-aged child during school hours or if it causes school fatigue.',
  },
  {
    state: 'Tasmania (TAS)',
    stateCode: 'TAS',
    legislation: 'Education Act 2016 (s 247) & Work Health and Safety Act 2012',
    regulator: 'WorkSafe Tasmania / Department for Education, Children and Young People (DECYP)',
    minAgeGeneral: 'No statutory minimum age (employer policy applies, typically 14 or 15 in line with Modern Awards)',
    minAgeLightOrDelivery: 'No statutory minimum age for light work',
    parentConsentMandatory: false,
    parentConsentDetails: 'Standard onboarding policy for under-16/18 employees; formal DECYP Secretary authorization needed for work during learning hours.',
    schoolTermMaxHours: 'Work must not conflict with school attendance (compulsory until 18 or Year 12 / Cert III completion)',
    schoolDayMaxHours: 'Outside school hours only (after 3:30pm)',
    nonSchoolDayMaxHours: 'Standard award limits (up to 8 hrs/day)',
    holidayMaxHours: 'Standard award full-time limits apply (max 38 hrs/week)',
    nightWorkRestrictions: 'Modern Award late-night conditions; WorkSafe guidelines require safe transport home after dark',
    mandatoryRestBreaks: 'Modern Award break schedules apply (e.g. 10-min paid rest per 4 hrs, 30-min unpaid meal per 5+ hrs)',
    rulesFor15YearOlds: '15-year-olds are eligible for casual/part-time roles in supermarkets, fast food, and retail outside school hours. Education is compulsory until 18 unless in approved full-time vocational training.',
    keyRule: 'Under Section 247 of the Education Act 2016, employment during school or approved learning hours is unlawful without DECYP Secretary authorization (fine up to 100 penalty units). Work outside school must not interfere with education or wellbeing.',
  },
  {
    state: 'Australian Capital Territory (ACT)',
    stateCode: 'ACT',
    legislation: 'Children and Young People Act 2008 (Chapter 21) & Education Act 2004',
    regulator: 'Access Canberra / ACT Community Services Directorate',
    minAgeGeneral: '15 years ("young person" — 10 hr/wk light work cap lifts)',
    minAgeLightOrDelivery: 'Under 15 ("child" — restricted to light work, max 10 hrs/wk total across all employers, max 6 hrs/day for 12–14yo, 1 shift/day)',
    parentConsentMandatory: true,
    parentConsentDetails: 'Mandatory written parental consent for children under 15; employer must notify Director-General within 7 days for regular work; prohibited from high-risk work.',
    schoolTermMaxHours: 'Max 10 hours per week of light work for under-15s; no statutory cap for 15+ outside school hours',
    schoolDayMaxHours: 'Outside school hours only (max 1 shift per day; max 6 hrs/day for 12–14yo)',
    nonSchoolDayMaxHours: 'Outside school hours; subject to 10 hr/wk total cap for under-15s',
    holidayMaxHours: 'Max 10 hours per week for under-15s; max 38 hours per week for 15+ under Modern Awards',
    nightWorkRestrictions: 'Strict curfew: No work between 10:00pm and 6:00am for children under 15',
    mandatoryRestBreaks: 'Minimum 12 continuous hours break between shifts; safe travel home required for late evening shifts',
    rulesFor15YearOlds: 'Under ACT law, 15-year-olds are classified as "young persons" rather than "children", meaning the 10 hr/week light work cap does not apply. They can work award hours outside compulsory school hours.',
    keyRule: 'Children under 15 are restricted to 10 hrs/week of light work across all employers with mandatory parental consent. 15-year-olds can work general award hours outside school times.',
  },
  {
    state: 'Northern Territory (NT)',
    stateCode: 'NT',
    legislation: 'Care and Protection of Children Act 2007 (Chapter 3, Part 3.2, s 203) & Education Act 2015',
    regulator: 'Territory Families, Housing and Communities / NT WorkSafe',
    minAgeGeneral: '15 years for general employment without child employment permit restrictions',
    minAgeLightOrDelivery: 'Under 15 subject to Part 3.2 child employment protections, curfew, and parent consent',
    parentConsentMandatory: true,
    parentConsentDetails: 'Mandatory written parental consent for workers under 15; must be retained by employer.',
    schoolTermMaxHours: 'Work must not interfere with school attendance or education (compulsory until 17 or Year 12)',
    schoolDayMaxHours: 'Outside school hours only',
    nonSchoolDayMaxHours: 'Standard award limits (up to 8 hrs/day)',
    holidayMaxHours: 'Standard award full-time limits apply (max 38 hrs/week)',
    nightWorkRestrictions: 'Strict curfew: Section 203 prohibits work between 10:00pm and 6:00am for children under 15 (offence for employer and parent)',
    mandatoryRestBreaks: 'Minimum 12 continuous hours of rest between consecutive shifts for under-15s',
    rulesFor15YearOlds: 'At 15, Part 3.2 night curfew and child restrictions lift. 15-year-olds who have completed Year 10 can transition to full-time work or work casual/part-time award hours outside school times.',
    keyRule: 'Under Section 203 of the Care and Protection of Children Act 2007, under-15s cannot work 10pm–6am, must have 12-hour rest between shifts, and require written parent consent. 15-year-olds work under standard Modern Awards.',
  },
];

/** Minimum Shift Lengths Under Australian Modern Awards */
export const MINIMUM_SHIFT_LENGTHS = [
  { award: 'Fast Food Industry Award [MA000003]', casualMin: '3 Hours', partTimeMin: '3 Hours', note: 'If sent home early, employer must still pay the full 3 hours.' },
  { award: 'General Retail Industry Award [MA000004]', casualMin: '3 Hours (1.5h school exception)', partTimeMin: '3 Hours', note: 'Standard 3-hour minimum shift. Clause 11.3 / 15.7 exception: 1.5-hour minimum shift permitted for full-time secondary school students working between 3:00pm–6:30pm on school days with written parent/guardian consent.' },
  { award: 'Restaurant Industry Award [MA000119]', casualMin: '2 Hours (4h on Public Holidays)', partTimeMin: '3 Hours', note: 'Applies to cafes, restaurants and takeaway outlets. 4-hour minimum engagement on public holidays. Liquor service pays 100% adult rate.' },
  { award: 'Hospitality Industry Award [MA000009]', casualMin: '2 Hours', partTimeMin: '3 Hours', note: 'Applies to hotels, resorts, event catering and function centres. Liquor service pays 100% adult rate regardless of age.' },
  { award: 'Registered and Licensed Clubs Award [MA000058]', casualMin: '2 Hours', partTimeMin: '3 Hours', note: 'Applies to sporting, RSL, and community clubs. Clause 13.1: Liquor service pays 100% full adult rate regardless of age. Min 18 for alcohol service.' },
  { award: 'Pharmacy Industry Award [MA000012]', casualMin: '3 Hours', partTimeMin: '3 Hours', note: 'Applies to pharmacy assistants and dispensary support staff. Dispensary technician Level 3+ pays full adult rate.' },
  { award: 'Fitness Industry Award [MA000094]', casualMin: '3 Hours', partTimeMin: '3 Hours', note: 'Applies to pool lifeguards, gym receptionists, and instructors. Clause 15.2 junior percentages apply across classification levels (20yo receives 100% adult pay).' },
  { award: 'Hair and Beauty Industry Award [MA000005]', casualMin: '3 Hours', partTimeMin: '3 Hours', note: 'Applies to salon assistants, shampooists, and junior stylists. 3-hour minimum casual engagement. Adult rate applies from age 18.' },
  { award: 'Cleaning Services Award [MA000022]', casualMin: '1–4 Hours (site-based)', partTimeMin: '3 Hours', note: 'Cleaners get 100% adult pay ($27.08–$27.81/hr). Casual minimum engagement tiered by floor area: 1 hr ≤300m², 2 hrs ≤2000m², 3 hrs 2000–5000m², 4 hrs 5000m²+.' },
  { award: 'Amusement, Events & Recreation Award [MA000080]', casualMin: '3 Hours', partTimeMin: '3 Hours', note: 'Applies to theme parks, bowling alleys, showgrounds, and sports stadiums.' },
  { award: 'Broadcasting & Cinema Industry Award [MA000091]', casualMin: '3 Hours', partTimeMin: '3 Hours', note: 'Covers commercial cinemas (Hoyts, Event, Village) — box office, candy bar, ushering.' },
];

/** Legal Meal & Rest Break Entitlements Under Modern Awards */
export const MEAL_AND_REST_BREAKS = [
  { shiftLength: 'Under 4 Hours', restPause: 'None required', mealBreak: 'None', isPaid: 'N/A' },
  { shiftLength: '4 to 5 Hours', restPause: '1 × 10-minute rest break', mealBreak: 'None', isPaid: '10-min break is 100% PAID by employer' },
  { shiftLength: '5 to 7 Hours', restPause: '1 × 10-minute rest break', mealBreak: '1 × 30-to-60 minute meal break', isPaid: 'Rest break is PAID; meal break is UNPAID' },
  { shiftLength: '7 to 10 Hours', restPause: '2 × 10-minute rest breaks', mealBreak: '1 × 30-to-60 minute meal break', isPaid: 'Both 10-min breaks are PAID; meal break is UNPAID' },
];

/** 100-Point Identification Checklist for 15-Year-Olds (Bank Accounts, TFN & Medicare) */
export interface TeenIdDocument {
  type: string;
  points: number;
  examples: string;
  note: string;
  howToObtain?: string;
}

export const TEEN_ID_CHECKLIST_15YO: TeenIdDocument[] = [
  {
    type: 'Primary ID (70 Points)',
    points: 70,
    examples: 'Australian Full Birth Certificate, Australian Passport (current or expired <2 yrs), Australian Citizenship Certificate',
    note: 'Mandatory primary document for 15yos (worth 70 of the 100 points required).',
    howToObtain: 'Order replacement birth certificate via state Registry of Births, Deaths & Marriages (BDM) if misplaced ($55–$65).',
  },
  {
    type: 'Secondary Photo ID (40 Points)',
    points: 40,
    examples: 'Current High School Student ID Card (with photo and full legal name), State Proof of Age Card / Photo Card, Learner Driver Licence',
    note: 'Combines with Primary ID (70 + 40 = 110 Points) to instantly surpass the 100-point threshold for banks and AusPost!',
    howToObtain: 'Issued annually by secondary school administration or apply for a state Proof of Age Card / Photo Card at transport customer centre.',
  },
  {
    type: 'Supporting Documents (25 Points each)',
    points: 25,
    examples: 'Medicare Card (as a dependant on parent card or own green card at 15), Bank Debit Card / Passbook, Official signed Letter from School Principal, Youth Transport Concession Card',
    note: 'Validates legal name and residential address. Any 2 supporting documents provide 50 points.',
    howToObtain: 'Request Medicare card via Services Australia myGov app, or obtain official signed letter from school principal on school letterhead.',
  },
];

/** Top Australian Employers for 15-Year-Old First Job Seekers */
export const TOP_TEEN_EMPLOYERS_AU = [
  {
    company: "McDonald's Australia",
    minAge: "14 Years (15 in WA)",
    award: "Fast Food Industry Award [MA000003]",
    roles: "Crew Member (Kitchen, Front Counter, Drive-Thru, Delivery)",
    howToApply: "Apply online via McDonald's Careers (Maccas Careers portal) or drop in a resume to store manager",
    tip: "Structured national training modules, flexible shifts around school timetable, and automatic super on 30+ hr weeks.",
  },
  {
    company: "Coles Supermarkets",
    minAge: "15 Years (14 in QLD/SA/ACT with parent consent)",
    award: "General Retail Industry Award [MA000004]",
    roles: "Customer Service, Checkout Operator, Dairy/Freezer, Online Order Fulfillment (Click & Collect)",
    howToApply: "Apply via Coles Careers online portal; set up job alerts for local suburban supermarkets",
    tip: "5% staff discount card (Coles Group) applies after probation period; consistent weekly weekend shifts available.",
  },
  {
    company: "Woolworths Supermarkets",
    minAge: "15 Years",
    award: "General Retail Industry Award [MA000004]",
    roles: "Checkout Team Member, Fresh Produce, Grocery Replenishment, Night Fill",
    howToApply: "Apply via Woolworths Careers (WOW Careers) online talent community",
    tip: "Team member discount card (5% off groceries, 10% off BIG W) provided to all permanent and casual staff.",
  },
  {
    company: "ALDI Supermarkets (18+ Strictly)",
    minAge: "18 Years (STRICT REQUIREMENT)",
    award: "ALDI Enterprise Agreement / Retail Award [MA000004]",
    roles: "Retail Assistant, Store Associate",
    howToApply: "Apply online via ALDI Careers portal (applicants must be at least 18 years old)",
    tip: "CRITICAL YOUTH RULE: ALDI requires workers to be 18+ due to operating electric power pallet jacks, hydraulic balers, and selling packaged liquor. In exchange, ALDI starts workers on market-leading adult wages ($30+/hr). Teenagers should apply to Coles, Woolworths, or IGA instead!",
  },
  {
    company: "KFC Australia (Collins Foods / Restaurant Brands)",
    minAge: "14 Years (15 in WA)",
    award: "Fast Food Industry Award [MA000003]",
    roles: "Team Member (Customer Service, Cook, Drive-Thru)",
    howToApply: "Apply online via KFC Careers or local franchise operator portal",
    tip: "Fast-paced team environment with heavy weekend hours; uniform and laundry allowances apply.",
  },
  {
    company: "Hungry Jack's Australia",
    minAge: "14 Years (15 in WA)",
    award: "Fast Food Industry Award [MA000003]",
    roles: "Crew Member (Front Counter, Flame Grill Cook, Drive-Thru)",
    howToApply: "Apply via Hungry Jack's Careers website or apply directly in restaurant",
    tip: "Reliable shifts for high schoolers with clear pathways to shift supervisor positions by age 17–18.",
  },
  {
    company: "Domino's Pizza",
    minAge: "14–15 Years (In-store) / 18 Years (Delivery Driver)",
    award: "Fast Food Industry Award [MA000003]",
    roles: "In-store Pizza Maker, Customer Service / Delivery Driver (e-bike 16+, car 18+)",
    howToApply: "Apply online via Domino's Jobs portal or directly to local franchise manager",
    tip: "In-store team members prepare pizzas, box orders, and take counter orders. E-bike delivery requires age 16+ and car delivery requires age 18+ with provisional driver licence.",
  },
  {
    company: "Subway Australia",
    minAge: "14–15 Years",
    award: "Fast Food Industry Award [MA000003]",
    roles: "Sandwich Artist, Food Preparation, Cashier",
    howToApply: "Drop a resume in-store during quiet mid-afternoon hours (2pm–4pm) and ask to meet the franchise owner",
    tip: "Calmer pace than burger drive-thrus; excellent for learning food hygiene standards and customer dialogue.",
  },
  {
    company: "Target Australia & Kmart (Wesfarmers Group)",
    minAge: "15 Years (16 in some departments)",
    award: "General Retail Industry Award [MA000004]",
    roles: "Store Team Member (Apparel, Home, Register Operator, Online Pick)",
    howToApply: "Apply online via Kmart Careers / Target Careers portal",
    tip: "Wesfarmers team member discount card applies across Kmart, Target, Bunnings, and Officeworks.",
  },
  {
    company: "Bunnings Warehouse",
    minAge: "15–16 Years",
    award: "General Retail Industry Award [MA000004]",
    roles: "Team Member (Registers, Nursery, Customer Service, Stock Replenishment)",
    howToApply: "Apply online via Bunnings Careers portal",
    tip: "Outstanding positive workplace culture, paid training modules, and strong team member discount.",
  },
  {
    company: "Boost Juice (Retail Zoo)",
    minAge: "14–15 Years",
    award: "Fast Food Industry Award [MA000003]",
    roles: "Juice Bar Crew Member, Blender Operator, Cashier",
    howToApply: "Apply online via Boost Juice Careers or in person with positive, energetic attitude",
    tip: "Upbeat, high-energy environment. Emphasise enthusiasm, speed, and customer smile in your interview!",
  },
  {
    company: "Event Cinemas & HOYTS Australia",
    minAge: "15 Years",
    award: "Amusement, Events and Recreation Award [MA000080]",
    roles: "Cinema Crew, Box Office, Candy Bar Assistant, Usher",
    howToApply: "Apply online via Event Hospitality Careers or HOYTS Careers portal",
    tip: "Generous free movie passes for staff and friends, late evening weekend penalty rates, and fun team culture.",
  },
  {
    company: "Rebel Sport (Super Retail Group)",
    minAge: "16 Years (STRICT REQUIREMENT)",
    award: "General Retail Industry Award [MA000004]",
    roles: "Retail Sales Assistant (Footwear, Apparel, Fitness Equipment)",
    howToApply: "Apply online via Super Retail Group Careers portal (minimum age 16 required)",
    tip: "Fantastic role for sports and fitness lovers; 20% team member discount across Rebel, BCF, Supercheap Auto, and Macpac.",
  },
  {
    company: "Guzman y Gomez (GYG)",
    minAge: "14–15 Years",
    award: "Fast Food Industry Award [MA000003]",
    roles: "Crew Member (Kitchen, Assembly Line, Cashier)",
    howToApply: "Apply online via GYG Careers or visit local restaurant with a polished resume",
    tip: "One of Australia's fastest growing fresh food brands with rapid progression to assistant shift leader.",
  },
  {
    company: "Bakers Delight & Local Bakeries",
    minAge: "14–15 Years",
    award: "General Retail or Fast Food Award",
    roles: "Customer Service Assistant, Bakery Trainee, Product Packaging",
    howToApply: "Drop in during early afternoon (1:30pm–3:00pm) with a clean 1-page resume and ask for the franchise owner",
    tip: "Early morning weekend shifts allow teens to earn high penalty rates and still enjoy the entire rest of their Saturday and Sunday!",
  },
  {
    company: "Sports Refereeing & Umpiring (Football, Basketball, Netball)",
    minAge: "13–15 Years",
    award: "Independent Match Fees ($30–$65 per match)",
    roles: "Junior Soccer Referee, Basketball Umpire, Netball Umpire, Touch Football Referee",
    howToApply: "Register for a Level 4 / Community Referee Course with Football QLD, Basketball NSW, etc.",
    tip: "Earn $35–$45 per 50-minute match in cash or direct bank transfer. Ref 3 matches on a Saturday morning to earn $105–$135 while staying fit and building authoritative leadership skills!",
  },
  {
    company: "Swim Teaching & Pool Deck Attendant",
    minAge: "15–16 Years",
    award: "Fitness Industry Award [MA000094]",
    roles: "Assistant Swim Instructor, Deck Attendant, Kiosk Assistant",
    howToApply: "Apply directly to local aquatic centres or swim schools (Kingswim, Rackley, Sam Riley)",
    tip: "Earn $20–$28/hr! Complete HLTAID009 CPR certificate to instantly qualify for assistant instructor roles.",
  },
  {
    company: "Babysitting & Local Childcare",
    minAge: "14–15 Years",
    award: "Independent Private Rate ($20–$30/hr)",
    roles: "Evening Babysitter, After-School Mother's Helper",
    howToApply: "Word of mouth through family friends, neighbours, school parents, and local community noticeboards",
    tip: "Reliability and trust are everything. Complete a basic first-aid/CPR course and provide 2 solid non-parent character references.",
  },
];
