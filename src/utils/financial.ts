/**
 * Shared financial math utilities.
 * Pure functions — no side effects, no imports from React.
 * Use monthly compounding throughout unless stated otherwise.
 */

export function monthlyRepayment(
  principal: number,
  annualRatePct: number,
  years: number,
): number {
  if (principal <= 0 || years <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export function futureValue(present: number, annualRatePct: number, years: number): number {
  if (years <= 0) return present;
  const base = Math.max(0, 1 + annualRatePct / 100);
  return present * Math.pow(base, years);
}

export function futureValueAnnuity(
  annualContribution: number,
  annualRatePct: number,
  years: number,
): number {
  if (years <= 0 || annualContribution === 0) return 0;
  if (annualRatePct === 0) return annualContribution * years;
  const r = annualRatePct / 100;
  return annualContribution * ((Math.pow(1 + r, years) - 1) / r);
}

export function yearsToTarget(
  current: number,
  annualContribution: number,
  targetAmount: number,
  annualRatePct: number,
  maxYears = 100,
): number {
  if (current >= targetAmount) return 0;
  let balance = current;
  const r = annualRatePct / 100;
  for (let y = 1; y <= maxYears; y++) {
    balance = balance * (1 + r) + annualContribution;
    if (balance >= targetAmount) return y;
  }
  return maxYears;
}

export function projectGrowth(
  initial: number,
  annualContribution: number,
  annualRatePct: number,
  years: number,
): number[] {
  if (years <= 0) return [];
  const r = annualRatePct / 100;
  const result: number[] = [];
  let balance = initial;
  for (let y = 1; y <= years; y++) {
    balance = balance * (1 + r) + annualContribution;
    result.push(Math.round(balance));
  }
  return result;
}

export function estimateLMI(loanAmount: number, propertyValue: number): number {
  if (propertyValue <= 0 || loanAmount <= 0) return 0;
  const lvr = loanAmount / propertyValue;
  if (lvr <= 0.80) return 0;
  if (lvr <= 0.85) return loanAmount * 0.006;
  if (lvr <= 0.90) return loanAmount * 0.013;
  if (lvr <= 0.95) return loanAmount * 0.025;
  return loanAmount * 0.040;
}

export function maxBorrowingCapacity(
  grossIncome: number,
  annualRatePct: number,
  years = 30,
  buffer = 3.0,
  maxHousingRatio = 0.30,
): number {
  if (grossIncome <= 0 || years <= 0) return 0;
  const assessmentRate = annualRatePct + buffer;
  const maxMonthlyRepayment = (grossIncome * maxHousingRatio) / 12;
  const r = assessmentRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return maxMonthlyRepayment * n;
  return (maxMonthlyRepayment * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
}
