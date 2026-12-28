export interface RoadmapMilestone {
  step: number;
  title: string;
  badge: string;
  summary: string;
  action: string;
  linkKey: string;
  formCode?: string;
  statutoryRef?: string;
  checkpoints: string[];
  proTip: string;
}

/** 15-Year-Old Independence Roadmap Milestones */
export const FIFTEEN_YO_ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    step: 1,
    title: 'Apply for Your Free Tax File Number (TFN)',
    badge: 'Step 1 • Legal Prerequisite',
    summary: 'Apply online through Australia Post or myGov using your 100-point ID (Birth Certificate [70pts] + School Student ID [40pts] = 110pts). It is 100% free (never pay a third-party fee!). Giving your TFN to your employer (via ATO Form NAT 3092) and bank stops 47% top marginal withholding tax.',
    action: 'Book a free identity appointment at Australia Post with your Birth Certificate (70pts) and Student Photo ID (40pts).',
    linkKey: 'auspost_tfn',
    formCode: 'ATO NAT 3092 / AusPost',
    statutoryRef: 'Taxation Administration Act 1953',
    checkpoints: [
      'Gather 100 points of ID (Australian Birth Certificate [70 pts] + School Photo ID [40 pts] = 110 pts)',
      'Complete the online TFN application for Australian residents on ato.gov.au',
      'Print or save the official application summary barcode',
      'Book and attend your free 5-minute identity appointment at Australia Post',
      'Store your 9-digit TFN securely once it arrives by mail within 28 days',
    ],
    proTip: 'Never pay private third-party websites claiming to process a TFN for $50-$100. Applying through Australia Post and the ATO is completely free by law.',
  },
  {
    step: 2,
    title: 'Open a Zero-Fee 5.0%+ Youth Bank Account',
    badge: 'Step 2 • Banking & Savings',
    summary: 'Open a fee-free youth transaction account with Visa/Mastercard Debit and Apple Pay / Google Wallet. Provide your TFN to stop 47% tax on savings interest, and set up a cardless Mojo buffer.',
    action: 'Compare BOQ Future Saver (5.80% up to 35yo, waived under 18), Newcastle Permanent (5.75%), Great Southern Bank (5.50%), or Macquarie (5.00% from 12yo).',
    linkKey: 'moneysmart_banking',
    formCode: 'APRA $250k FCS Guarantee',
    statutoryRef: 'Banking Act 1959 & AML/CTF Act 2006',
    checkpoints: [
      'Compare high-interest youth accounts (e.g. BOQ 5.80%, Newcastle Perm 5.75%, Great Southern 5.50%)',
      'Open account independently at 15 with your 100-point ID (Birth Certificate + School Photo ID)',
      'Provide your TFN to your bank to stop 47% withholding tax on earned interest',
      'Link your digital debit card to Apple Wallet or Google Pay on your phone',
      'Create a separate cardless sub-account dedicated to your $500 Mojo emergency buffer',
    ],
    proTip: 'Australian banks allow 15-year-olds to open accounts in their own name without parent co-signers at most major institutions once 100 points of ID are verified.',
  },
  {
    step: 3,
    title: 'Claim Your Own Green Medicare Card',
    badge: 'Step 3 • Healthcare Independence',
    summary: 'From age 15 in Australia, Services Australia allows you to get your own separate green Medicare card (via myGov or Form MS011 / MS004) to visit bulk-billing doctors independently with 100% confidential medical privacy. Parents are not notified.',
    action: 'Submit Services Australia Form MS011/MS004 or apply online via myGov under "Get a new card and number".',
    linkKey: 'services_australia_medicare_15',
    formCode: 'Form MS004 & Form MS011',
    statutoryRef: 'Health Insurance Act 1973',
    checkpoints: [
      'Link Medicare to your personal myGov account online or download Form MS004/MS011',
      'Choose "Copy" to get your own green card while keeping family Medicare Safety Net coverage',
      'Provide 2 identity documents (Birth Certificate or Passport + School Photo ID)',
      'Download Express Plus Medicare app for instant digital card in Apple/Google Wallet',
      'Understand your medical privacy: parents cannot view doctor visits from age 15',
    ],
    proTip: 'Choosing a "Copy" rather than a full "Transfer" allows your medical expenses to continue contributing toward your family’s Medicare Safety Net threshold.',
  },
  {
    step: 4,
    title: 'Land Your First Casual Job & Master Junior Pay',
    badge: 'Step 4 • First Paycheck',
    summary: 'Understand your junior rate ($11.12–$15.64/hr base + 25% casual loading = $13.90–$16.53/hr) across 10 Modern Awards. Enforce the 3-hour minimum shift rule (or 1.5-hr Retail clause 11.3/15.7 school day exception), paid 10-minute rest pauses, mandatory parent consent (e.g. QLD Form CE1, WA Wageline form, VIC employer licence), and the 1-hour unpaid trial limit.',
    action: 'Submit applications to Woolies, Coles, Maccas, or sports refereeing, and provide QLD Form CE1 / state parent consent before starting.',
    linkKey: 'fairwork_awards',
    formCode: 'Form CE1 / Awards',
    statutoryRef: 'Fair Work Act 2009 & State Child Employment Legislation',
    checkpoints: [
      'Build a teen resume highlighting school achievements, sports, reliability, and references',
      'Provide required parent consent before starting (e.g. QLD Form CE1 under Child Employment Act 2006, WA Wageline permission form)',
      'Check your Award junior rate (e.g. Fast Food MA000003: $13.90/hr casual under 16; Retail MA000004: $15.64/hr casual)',
      'Enforce the 3-hour minimum shift rule and 1-hour maximum unpaid skill trial limit',
      'Ensure work hours stay within statutory limits (e.g. max 12h/school-week, 6am-10pm curfew, never during school hours)',
    ],
    proTip: 'Unpaid trials longer than 1 hour are illegal under the Fair Work Act. You must be paid full award wages for any induction shifts or regular working hours.',
  },
  {
    step: 5,
    title: 'Claim the $22,866 Effective Tax-Free Threshold',
    badge: 'Step 5 • Zero Tax & Super',
    summary: 'Select YES to Question 8 on ATO Form NAT 3092. Combined with the $700 Low Income Tax Offset (LITO) and the 15% 2026-27 second bracket, you pay $0 tax up to $22,866 (up from $22,575). Fill out NAT 13080 to staple your super (12.0% SG over 30h/wk).',
    action: 'Submit Form NAT 3092 (TFN Declaration) and Form NAT 13080 (Super Choice) to your new employer.',
    linkKey: 'ato_tfn_form',
    formCode: 'NAT 3092 & NAT 13080',
    statutoryRef: 'ITAA 1997 s 6-1 & SGAA 1992 s 27(1)(a)',
    checkpoints: [
      'Complete ATO Form NAT 3092 Question 8 by selecting "YES" to claim the tax-free threshold',
      'Confirm $0 net tax is payable on annual earnings up to $22,866 (with $700 LITO offset at 15% bracket)',
      'Fill out Section B of ATO Form NAT 13080 with your stapled super fund USI & Member ID',
      'Verify 12.0% Superannuation Guarantee is paid on any week you work >30 hours (SGAA s 27(1)(a)) within 7 business days (Payday Super)',
      'Receive mandatory Fair Work Information Statement (FWIS) and Casual Statement (CEIS)',
    ],
    proTip: 'Starting a job mid-year does NOT pro-rate your $18,200 threshold as an Australian tax resident. Even if you start in November, you have the full $22,866 effective threshold available for the financial year.',
  },
  {
    step: 6,
    title: 'Automate Barefoot 3-Buckets ($500 Mojo Buffer)',
    badge: 'Step 6 • Paycheck Wealth',
    summary: 'Take advantage of $0 rent: allocate 60% Blow, 20% Mojo (until $500 safety buffer is reached), and 20% -> 40% Grow in a high-interest savings account for a first car bought in cash.',
    action: 'Set up T+0 payday bank automation so your Mojo and Grow funds transfer the instant your pay lands.',
    linkKey: 'moneysmart_budget',
    formCode: '60/20/20 Barefoot Split',
    statutoryRef: 'Moneysmart Barefoot Framework',
    checkpoints: [
      'Bucket 1 (Daily / Blow): Allocate 60% of each paycheck for social outings, lunches, and clothes',
      'Bucket 2 (Mojo / Safety): Allocate 20% into high-interest savings until you hit $500 buffer',
      'Bucket 3 (Grow / Goals): Allocate 20% (rising to 40% once Mojo is full) for a first car fund',
      'Schedule payday auto-transfers so savings are moved the same minute pay arrives (T+0 automation)',
      'Enforce the $500 Mojo rule: never spend emergency money on non-emergencies',
    ],
    proTip: 'Living with parents at 15 means zero rent and groceries. This is your lifetime peak savings rate window—saving 40% builds a $5,000 car fund in just over a year.',
  },
  {
    step: 7,
    title: 'Study PrepL / DKT for Your Ls at 16',
    badge: 'Step 7 • Driving Prep',
    summary: 'At 15 years and 11 months you can enrol in PrepL (QLD $29.70) or practice the DKT (NSW) so your Learner licence issues on your 16th birthday. Remember: 10 professional lessons count as 30 logbook hours!',
    action: 'Run free practice road rules quizzes on your state transport portal and budget for lessons.',
    linkKey: 'qld_prepl',
    formCode: 'PrepL / DKT Test',
    statutoryRef: 'QLD Transport Operations / NSW Road Transport Act',
    checkpoints: [
      'Check your state eligibility age (QLD: PrepL from 15 years 11 months; NSW: DKT at 16)',
      'Complete online PrepL learning modules and pass the road rules knowledge test',
      'Prepare 100-point ID and vision test documents for your 16th birthday licence issue',
      'Download your state learner logbook app (QLD Learner Logbook / NSW Learner Log)',
      'Leverage the 3-for-1 rule: First 10 professional instructor hours count as 30 logbook hours',
    ],
    proTip: 'In Queensland, completing PrepL at 15.9 allows you to walk straight into TMR on your 16th birthday, pay the licence fee, and walk out with your physical yellow L plates!',
  },
  {
    step: 8,
    title: 'Unlock Student Concessions & Scam Protection',
    badge: 'Step 8 • Real World Savings',
    summary: 'Get 50c public transport fares (QLD) or Concession Opal (NSW), join Student Edge / UNiDAYS for $3,000+/yr in discounts across tech, transport, food & entertainment, and protect against money muling recruitment scams.',
    action: 'Download Student Edge, verify your high school status, and never let anyone transfer money through your account.',
    linkKey: 'student_edge',
    formCode: 'Student Edge / Translink 50c',
    statutoryRef: 'ACCC Scamwatch & Translink Concessions',
    checkpoints: [
      'Activate your secondary student public transport concession (50c fares in QLD / Student Opal in NSW)',
      'Register for free verified student discount apps (Student Edge and UNiDAYS)',
      'Save $3,000+/yr on tech (Apple/JB Hi-Fi), phone plans, clothing, and movie tickets',
      'Learn Scamwatch money muling warnings: never let anyone transfer money through your bank account',
      'Audit every pay slip: check your hourly rate, 25% casual loading, and super guarantee line',
    ],
    proTip: 'Organised crime networks target Australian teens on social media offering easy money to receive transfers. This is illegal money muling that can lead to permanent banking bans and criminal charges.',
  },
];
