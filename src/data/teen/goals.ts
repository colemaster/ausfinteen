/**
 * Proven Savings Goals & Paycheck Allocation Frameworks for Teens
 */
export const SAVINGS_GOALS_FRAMEWORKS = {
  barefoot3Bucket: {
    name: 'The Barefoot Investor 3-Bucket System for Teens',
    author: 'Scott Pape',
    description: 'Adapted specifically for Australian teenagers aged 14–17 living at home with $0 rent and $0 utility expenses. When Mojo reaches the $500 safety buffer, Mojo contributions stop and cascade into Grow, expanding long-term savings to 40%!',
    allocations: [
      { name: 'Blow (60%)', purpose: 'Daily expenses, transport (50c QLD fares / Concession Opal), lunch with friends, phone plan, and everyday spending.' },
      { name: 'Mojo (20%)', purpose: 'High-interest $500 cash emergency cushion stored in a separate bank with NO debit card to create psychological friction against impulse buys.' },
      { name: 'Grow (20% -> 40%)', purpose: 'Long-term goal: first car bought in cash, 10 driving lessons ($700), Year 12 formal, or first ETF investing at 18. Expands to 40% once Mojo is fully funded!' },
    ],
    paycheckModels: [
      {
        hoursPerWeek: 8,
        hourlyRate: 13.90, // 15yo casual base $11.12 + 25% loading
        weeklyGross: 111.20,
        blow: 66.72,
        mojo: 22.24,
        grow: 22.24,
        weeksToFundMojo500: 23, // $500 / $22.24 = 22.5 weeks
        note: 'After 23 weeks, Mojo ($500) is locked! Weekly Grow increases to $44.48/wk ($2,313/year saved in HISA).'
      },
      {
        hoursPerWeek: 12,
        hourlyRate: 14.50, // 15yo casual restaurant / retail
        weeklyGross: 174.00,
        blow: 104.40,
        mojo: 34.80,
        grow: 34.80,
        weeksToFundMojo500: 15, // $500 / $34.80 = 14.4 weeks
        note: 'After 15 weeks, Mojo is fully funded! Weekly Grow leaps to $69.60/wk ($3,619/year saved in HISA).'
      }
    ],
  },
  teen50_30_20: {
    name: 'Inverted Teen 50/30/20 Rule',
    description: 'Traditional adult 50/30/20 budgets allocate 50% to "Needs" (rent, groceries, electricity). Because a 15-year-old living with family has $0 accommodation costs, the traditional rule fails. The Inverted Rule flips this advantage to supercharge future wealth!',
    allocations: [
      { name: 'Grow & Wealth (50%)', purpose: 'Capitalise on living at home with $0 rent by allocating 50% directly into high-interest savings (BOQ 5.80% / Newcastle Perm 5.75%) and car funds.' },
      { name: 'Guilt-Free Splurge (30%)', purpose: 'Dining out with mates, gaming, sneakers, concert tickets, and social life — completely guilt-free.' },
      { name: 'Daily Essentials (20%)', purpose: 'Personal admin, mobile plan ($15-$25/mo MVNO), transport fares, school stationery, and haircut.' },
    ],
    automationTip: 'Set up T+0 payday automation: schedule automatic bank transfers on payday evening so 50% Grow moves into your HISA before you ever touch your transaction debit card.',
  },
  fourBucketSystem: {
    name: 'The 4-Bucket Envelope System',
    allocations: [
      { name: 'Daily Spend (Blow)', purpose: 'Everyday transaction account with debit card and Apple Pay / Google Wallet for contactless taps.' },
      { name: 'Sinking Funds (Smile)', purpose: 'Dedicated sub-accounts for predictable irregular expenses (school formal, festival tickets, gifts).' },
      { name: 'Mojo Safety Buffer', purpose: '$500 locked cash safety cushion in a separate 5.0%+ HISA with no linked debit card.' },
      { name: 'Big Goal (Grow)', purpose: 'Used car purchase, professional driving lessons, university laptop, or index ETF compounding at 18.' },
    ],
  },
  hoursWorkedRule: {
    name: 'The Hours of Work Psychology Conversion',
    formula: 'Cost of Item / Junior Hourly Take-Home Wage = Hours of Physical Labour Required',
    example: 'At $13.90/hr (15yo casual retail/fast food rate), a $140 pair of sneakers requires 10.1 hours of continuous dishwashing or burger-flipping. Asking yourself "Is this hoodie worth 8 hours on my feet?" instantly breaks impulse dopamine shopping.',
  },
  coolingOffRule: {
    name: 'The 24-Hour & 7-Day Cooling Off System',
    tier1: 'Under $100: Enforce a mandatory 24-hour waiting period before tapping your card. If the urge fades, you just saved $50–$100.',
    tier2: 'Over $100: Add the item to a 7-day or 30-day "Cooling-Off Wishlist" note in your phone. If you still want it after 7 days and your sinking fund is funded, buy it with zero regret.',
    deInfluencingTip: 'Beware social media "haul" culture and TikTok affiliate links. 90% of promoted products are paid sponsorships designed to trigger artificial FOMO.',
  },
  sinkingFundsGuide: {
    name: 'SMART Teen Sinking Funds Target Blueprint',
    shortTerm: 'Short-Term ($50–$300, 1–3 months): Concert/festival tickets ($120–$250), new sneakers ($140), gaming releases ($90). Weekly target: $15–$30/wk.',
    mediumTerm: 'Medium-Term ($300–$1,500, 3–12 months): $500 Mojo buffer ($22–$35/wk), 10 professional driving lessons ($700–$850 total = $18/wk over 9 months), Year 12 formal outfit and ticket ($400–$800 = $15/wk), study laptop ($900–$1,400 = $25/wk).',
    longTerm: 'Long-Term ($2,000–$10,000, 1–3 years): Reliable used first car ($4,000–$7,000) PLUS first-year car running costs sinking fund ($2,500–$3,500 for rego, CTP, young driver comprehensive insurance, and servicing). Weekly target: $50–$80/wk.',
    tip: 'Open named savings spaces in apps like Up, Great Southern Bank, or ANZ Plus. Watching a bar fill to 100% harnesses visual gamification psychology!',
  },
  drivingLessonEconomics: {
    name: 'Queensland Driving Lesson Economics & 3-for-1 Rule',
    tmrPrepL: 'Enrol in PrepL at age 15 years and 11 months ($29.70 fee, 12-month access, free unlimited retests) so your Learner licence issues on your 16th birthday ($80.15 for 3 years).',
    threeForOneRule: 'Under TMR regulations, 1 hour of professional driving lessons with an accredited instructor counts as 3 hours in your logbook (capped at 10 actual hours = 30 logbook hours!).',
    nightHoursNuance: 'Night lessons cannot double-dip: an instructor night hour either counts as 3 daytime logbook hours OR 1 night hour at 1-for-1. Complete your 10 instructor hours during the day, and do night hours with parents.',
    parentTimeSaved: '10 professional lessons save parents 20 hours in the passenger seat. Valued at adult average earnings ($45–$55/hr), this represents $900–$1,100 of parent opportunity cost saved!',
    vehicleWearSaved: '20 avoided suburban hours = ~750 km of avoided driving on the family car (~$660 in fuel, tyres, brakes, and servicing at ATO 88c/km benchmark).',
    safetyBenefit: 'Dual-control instructor pedals prevent novice curb strikes and fender benders during the most dangerous early learning phase, while professional defensive training dramatically lowers the risk of failing the $69.40 Q-SAFE practical test.',
  },
  compoundGrowthComparison: {
    name: 'The Mathematical Magic of Starting at Age 15 (15yo vs 25yo Comparison)',
    scenarioA: 'Investor A starts at 15. Contributes $30/week ($1,560/year) for 10 years until age 25 (total cash invested: $15,600). Stops contributing completely at 25 and lets the balance compound at 8.0% p.a. (ASX 200 historical long-term average with dividends reinvested) for 40 years until age 65.',
    scenarioB: 'Investor B starts at 25. Contributes $30/week ($1,560/year) continuously for 40 years until age 65 (total cash invested: $62,400 — FOUR TIMES MORE CASH!). Compounds at the same 8.0% p.a.',
    resultAt65: 'Investor A ends up with ~$518,000 to $584,000 at age 65! Investor B ends up with ~$410,000 to $458,000 at age 65. Investor A finishes with over $100,000 MORE money despite investing $46,800 LESS cash and never adding a cent after their 25th birthday!',
    ruleOf72: 'Rule of 72 doubling times: At 5.5% HISA = doubles every 13.1 years. At 8.0% ASX index ETF = doubles every 9.0 years. At 10.0% high growth = doubles every 7.2 years.',
    inflationPurchasingPowerWarning: 'Inflation destroys idle cash: at 3.0% CPI inflation, $10,000 left in a 0.05% everyday bank account loses 58.8% of its real purchasing power over 30 years (dropping to just $4,120 in real value). Keeping long-term wealth in a high-yield HISA (5.0%+) or diversified index ETFs is essential to beat inflation.',
    moral: 'Time in the market beats timing the market. The money you invest between 15 and 25 has up to 50 years to compound, making every dollar worth up to 45 times its initial value at retirement!',
  },
};
