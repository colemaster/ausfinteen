export const SUPPORTED_PRESET_AGES = [14, 15, 16, 17, 18, 19, 20] as const;
export type SupportedPresetAge = typeof SUPPORTED_PRESET_AGES[number];

export interface AgeProfileDefaults {
  age: number;
  label: string;
  stageName: string;
  jobTitle: string;
  hourlyRate: number;
  hoursPerWeek: number;
  claimsTaxFreeThreshold: boolean;
  savingsGoalName: string;
  savingsGoalTarget: number;
  currentSavings: number;
}

export const AGE_PROFILE_DEFAULTS: Record<number, AgeProfileDefaults> = {
  14: {
    age: 14,
    label: '14yo First Hustle',
    stageName: 'First Cash & Savings Habit',
    jobTitle: 'Junior Casual / Referee / Babysitter / Odd Jobs',
    hourlyRate: 13.90,
    hoursPerWeek: 5,
    claimsTaxFreeThreshold: true,
    savingsGoalName: 'Mini Mojo Safety Buffer ($300) & Tech Goal',
    savingsGoalTarget: 600,
    currentSavings: 180,
  },
  15: {
    age: 15,
    label: '15yo First Job',
    stageName: 'First Job, TFN & Medicare Independence',
    jobTitle: 'Fast Food / Retail Junior (Casual)',
    hourlyRate: 13.90,
    hoursPerWeek: 8,
    claimsTaxFreeThreshold: true,
    savingsGoalName: 'Mojo Safety Buffer ($500) & First Phone',
    savingsGoalTarget: 800,
    currentSavings: 250,
  },
  16: {
    age: 16,
    label: '16yo Part-Timer & Ls',
    stageName: 'L-Plates, 25% Birthday Pay Rise & Car Savings',
    jobTitle: 'Supermarket Service Assistant / Cafe Junior',
    hourlyRate: 17.39,
    hoursPerWeek: 12,
    claimsTaxFreeThreshold: true,
    savingsGoalName: 'First Car Deposit & Driving Lessons',
    savingsGoalTarget: 3500,
    currentSavings: 950,
  },
  17: {
    age: 17,
    label: '17yo Senior Student',
    stageName: 'P-Plates, Year 12, QTAC & Senior Casual',
    jobTitle: 'Cafe / Bakery Front-of-House / Senior Retail',
    hourlyRate: 20.86,
    hoursPerWeek: 15,
    claimsTaxFreeThreshold: true,
    savingsGoalName: 'Car Rego, CTP & Insurance Sinking Fund',
    savingsGoalTarget: 4500,
    currentSavings: 2100,
  },
  18: {
    age: 18,
    label: '18yo Adult & School Leaver',
    stageName: 'Legal Adulthood, 12% Super & Micro-Investing',
    jobTitle: 'Retail Level 1 / Barista / Apprentice / Sports Referee',
    hourlyRate: 24.34,
    hoursPerWeek: 20,
    claimsTaxFreeThreshold: true,
    savingsGoalName: 'Emergency Buffer ($2,000) & First Index ETF Portfolio',
    savingsGoalTarget: 6000,
    currentSavings: 3400,
  },
  19: {
    age: 19,
    label: '19yo Uni / TAFE / Apprentice',
    stageName: 'Tertiary Study, HECS-HELP & Sharehousing',
    jobTitle: 'Customer Service & Admin / 2nd-Yr Apprentice / Senior Barista',
    hourlyRate: 27.81,
    hoursPerWeek: 22,
    claimsTaxFreeThreshold: true,
    savingsGoalName: 'Uni Laptop, Textbooks & Rental Bond Fund',
    savingsGoalTarget: 8000,
    currentSavings: 4800,
  },
  20: {
    age: 20,
    label: '20yo Young Adult',
    stageName: 'Career Progression & Wealth Acceleration',
    jobTitle: 'Shift Supervisor / Department Coordinator / 3rd-Yr Apprentice',
    hourlyRate: 31.29,
    hoursPerWeek: 28,
    claimsTaxFreeThreshold: true,
    savingsGoalName: 'First Home Deposit & ETF Portfolio',
    savingsGoalTarget: 15000,
    currentSavings: 8200,
  },
};
