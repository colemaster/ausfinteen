import { useState, useMemo, useCallback } from 'react';
import { Card } from '@/components/ui/Card';
import { NumberInput } from '@/components/ui/NumberInput';
import { SliderControl } from '@/components/ui/SliderControl';
import { StatCard } from '@/components/ui/StatCard';
import { Badge } from '@/components/ui/Badge';
import { QuickPresetBar, type ScenarioPreset } from '@/components/ui/QuickPresetBar';
import { CalculatorActions } from '@/components/shared/CalculatorActions';
import { fairwork_payslip as __lnk_fairwork_payslip, fairwork_awards as __lnk_fairwork_awards } from '@/data/links/work-career';
import { AGE_PROFILE_DEFAULTS } from '@/data/teen-age-defaults';
import { JUNIOR_AWARD_RATES, PENALTY_RATES, WORKPLACE_ALLOWANCES } from '@/data/teen/awards';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import { Calculator, Info } from 'lucide-react';
import { useTeenProfile } from '@/context/TeenProfileContext';
import { netPayWithAllowances, penaltyRateBreakdown, getJuniorRatePct, type AwardName } from './engine';
import { FirstJobChecklist } from './FirstJobChecklist';
import { formatCurrency } from '@/utils/formatters';

interface JobPreset {
  age: number;
  hours: number;
  rate: number;
  award: AwardName;
  penalty: keyof typeof PENALTY_RATES;
}

const JOB_PRESETS: ScenarioPreset<JobPreset>[] = [
  {
    id: 'fast-food-16',
    label: 'Fast Food (16yo, 15h/wk)',
    badge: 'Fast Food Award',
    description: '16yo casual working 15 hrs/wk at Maccas or Hungry Jacks (2026-27 Level 1 $27.81 adult base)',
    values: { age: 16, hours: 15, rate: JUNIOR_AWARD_RATES.fast_food.adultBaseRate, award: 'fast_food', penalty: 'ordinary' },
  },
  {
    id: 'retail-weekend-17',
    label: 'Retail Sunday (17yo, 12h/wk)',
    badge: '1.5× Penalty',
    description: '17yo retail casual at Coles or Kmart earning Sunday penalty rates (2026-27 Level 1 $27.81 adult base)',
    values: { age: 17, hours: 12, rate: JUNIOR_AWARD_RATES.retail.adultBaseRate, award: 'retail', penalty: 'sunday' },
  },
  {
    id: 'pharmacy-18',
    label: 'Pharmacy Assistant (18yo, 25h/wk)',
    badge: '70% (100% >6mo) + Super',
    description: '18yo working 25 hrs/wk with mandatory 12% Super Guarantee active (70% base, or 100% after 6mo tenure)',
    values: { age: 18, hours: 25, rate: JUNIOR_AWARD_RATES.pharmacy.adultBaseRate, award: 'pharmacy', penalty: 'ordinary' },
  },
];

function inferAdultBaseFromProfile(profileRate: number, age: number, award: AwardName): number {
  const fallbackBase = JUNIOR_AWARD_RATES[award].adultBaseRate;
  if (!Number.isFinite(profileRate) || profileRate <= 0) return fallbackBase;
  const pct = getJuniorRatePct(age, award).pct;
  // Profiles store effective junior casual rate (e.g. $13.90 = 40% x $27.81 x 1.25).
  // Back-calculate adult base only when profileRate is close to an age preset; otherwise use FY26-27 base.
  const backCalculated = Math.round((profileRate / pct) * 100) / 100;
  return backCalculated >= 20 && backCalculated <= 45 ? backCalculated : fallbackBase;
}

export function PayslipAnalyzer() {
  const { profile, updateProfile, applyAgePreset } = useTeenProfile();

  const [age, setAge] = useState<number>(profile.age);
  const [selectedAward, setSelectedAward] = useState<AwardName>('fast_food');
  const [hourlyRate, setHourlyRate] = useState<number>(() =>
    inferAdultBaseFromProfile(profile.hourlyRate, profile.age || 15, 'fast_food'),
  );
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(profile.hoursPerWeek);
  const [claimsThreshold, setClaimsThreshold] = useState<boolean>(profile.claimsTaxFreeThreshold);
  const [penaltyType, setPenaltyType] = useState<keyof typeof PENALTY_RATES>('ordinary');
  const [tenureOver6Months, setTenureOver6Months] = useState<boolean>(false);
  const [hasMealAllowance, setHasMealAllowance] = useState<boolean>(false);
  const [hasUniformAllowance, setHasUniformAllowance] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<string | undefined>();

  const handleApplyPreset = (preset: ScenarioPreset<JobPreset>) => {
    setActivePreset(preset.id);
    if (preset.values.age !== undefined) setAge(preset.values.age);
    if (preset.values.hours !== undefined) setHoursPerWeek(preset.values.hours);
    if (preset.values.rate !== undefined) setHourlyRate(preset.values.rate);
    if (preset.values.award !== undefined) setSelectedAward(preset.values.award);
    if (preset.values.penalty !== undefined) setPenaltyType(preset.values.penalty);
    setTenureOver6Months(false);
  };

  const handleReset = useCallback(() => {
    setActivePreset(undefined);
    const resetAge = profile.age || 16;
    setAge(resetAge);
    setSelectedAward('fast_food');
    setHourlyRate(inferAdultBaseFromProfile(profile.hourlyRate, resetAge, 'fast_food'));
    setHoursPerWeek(profile.hoursPerWeek || 15);
    setClaimsThreshold(true);
    setPenaltyType('ordinary');
    setTenureOver6Months(false);
    setHasMealAllowance(false);
    setHasUniformAllowance(false);
  }, [profile]);

  const handleAgeChange = (targetAge: number) => {
    setAge(targetAge);
    const preset = AGE_PROFILE_DEFAULTS[targetAge] || AGE_PROFILE_DEFAULTS[16];
    // Presets store the teen's effective junior rate; convert back to the
    // adult award base rate so the engine's junior % math stays accurate.
    const juniorPct = getJuniorRatePct(targetAge, 'fast_food').pct;
    const baseRate = Math.round((preset.hourlyRate / juniorPct) * 100) / 100;
    setHourlyRate(baseRate);
    setHoursPerWeek(preset.hoursPerWeek);
    applyAgePreset(targetAge);
  };

  // Allowance calculation
  const weeklyMealAllowance = hasMealAllowance ? WORKPLACE_ALLOWANCES.mealAllowance : 0;
  const weeklyUniformAllowance = hasUniformAllowance ? WORKPLACE_ALLOWANCES.uniformAllowancePerShift * 3 : 0; // assumed 3 shifts
  const totalAllowances = weeklyMealAllowance + weeklyUniformAllowance;

  const penaltyMultiplier = PENALTY_RATES[penaltyType].multiplier;

  const pay = netPayWithAllowances(age, hourlyRate, hoursPerWeek, selectedAward, {
    claimsTaxFreeThreshold: claimsThreshold,
    weeklyAllowances: totalAllowances,
    penaltyMultiplier,
    tenureOver6Months,
  });

  const baseJuniorHourly = hourlyRate * pay.juniorPct;
  const penaltyRows = penaltyRateBreakdown(baseJuniorHourly);
  const sundayPreviewRate = baseJuniorHourly * PENALTY_RATES.sunday.multiplier;
  const supportsTenureUplift =
    age >= 18 && age <= 20 && (selectedAward === 'fast_food' || selectedAward === 'retail' || selectedAward === 'pharmacy');

  const summaryText = useMemo(() => {
    return [
      '--- Teen Payslip & Award Analysis Summary ---',
      `Age: ${age}yo | Modern Award: ${selectedAward.replace('_', ' ').toUpperCase()}`,
      `Hours Worked: ${hoursPerWeek} hrs/wk @ Base $${hourlyRate.toFixed(2)}/hr (${Math.round(pay.juniorPct * 100)}% junior rate)`,
      `Penalty Rate: ${PENALTY_RATES[penaltyType].label} (${penaltyMultiplier}× multiplier)`,
      `Effective Hourly Rate: $${pay.effectiveHourlyRate.toFixed(2)}/hr`,
      `Weekly Gross Pay: ${formatCurrency(pay.grossWeekly)}/wk (${formatCurrency(pay.annualGross)}/yr)`,
      `PAYG Tax Withheld: ${formatCurrency(pay.taxWithheldWeekly)}/wk (${claimsThreshold ? 'Tax-free threshold claimed' : 'No threshold claimed'})`,
      `Net Take-Home Pay into Bank: ${formatCurrency(pay.netWeekly)}/wk (${formatCurrency(pay.netWeekly * 52)}/yr)`,
      `Super Guarantee (12%): ${formatCurrency(pay.superWeekly)}/wk (${pay.isSuperEligible ? 'Eligible' : 'Under 18 working ≤30h rule'})`,
      `Calculated via AusFinTools Fair Work Calculator`,
    ].join('\n');
  }, [age, selectedAward, hoursPerWeek, hourlyRate, pay, penaltyType, penaltyMultiplier, claimsThreshold]);

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Calculator className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Interactive Payslip & Penalty Rate Calculator</h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Calculate your exact gross pay, Saturday/Sunday penalty rates, meal allowances, tax withheld, and super! Rates updated for 2026-27 (4.75% increase from 1 July 2026).
          </p>
        </div>
        <Badge variant="success" className="w-fit">
          2026-27 ATO & Fair Work PACT
        </Badge>
      </div>

      {/* Quick Job Presets */}
      <QuickPresetBar
        presets={JOB_PRESETS}
        activePresetId={activePreset}
        onSelect={handleApplyPreset}
        title="Common Student Award Roles"
      />

      {/* Preset Selector */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-muted-foreground block">Select Age Persona (One-Click Preset)</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {[14, 15, 16, 17, 18, 19].map(a => (
            <button
              key={a}
              type="button"
              onClick={() => handleAgeChange(a)}
              className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                age === a
                  ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                  : 'bg-card border-border hover:bg-muted text-foreground'
              }`}
            >
              {a}yo Preset
            </button>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground">
          Preset pay = your effective junior rate (2026-27 Fast Food/Retail Level 1, $27.81/hr adult base). From 1 December 2026, 18-20yo workers move to the full adult rate after 6 months with the same employer (FWC [2026] FWCFB 75).
        </p>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Inputs */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1">Modern Award</label>
            <select
              value={selectedAward}
              onChange={e => {
                const newAward = e.target.value as AwardName;
                setSelectedAward(newAward);
                const awardBase = JUNIOR_AWARD_RATES[newAward]?.adultBaseRate;
                if (awardBase) {
                  setHourlyRate(awardBase);
                  const juniorPct = getJuniorRatePct(age, newAward).pct;
                  const effective = Math.round(awardBase * juniorPct * 100) / 100;
                  updateProfile({ hourlyRate: effective });
                }
              }}
              className="w-full px-3.5 py-2 rounded-xl bg-card border border-border text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {Object.entries(JUNIOR_AWARD_RATES).map(([key, award]) => (
                <option key={key} value={key}>
                  {award.name}
                </option>
              ))}
            </select>
            {JUNIOR_AWARD_RATES[selectedAward]?.note && (
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground bg-muted/40 p-2.5 rounded-xl border border-border/60">
                <span className="font-semibold text-foreground">Award Rules: </span>
                {JUNIOR_AWARD_RATES[selectedAward].note}
              </p>
            )}
          </div>

          <NumberInput
            label="Adult Award Base Rate ($)"
            value={hourlyRate}
            onChange={v => {
              setHourlyRate(v);
              const juniorPct = getJuniorRatePct(age, selectedAward).pct;
              const effective = Math.round(v * juniorPct * 100) / 100;
              updateProfile({ hourlyRate: effective });
            }}
            min={10}
            max={60}
            step={0.5}
            prefix="$"
          />

          <SliderControl
            label="Hours Worked Per Week"
            value={hoursPerWeek}
            onChange={v => {
              setHoursPerWeek(v);
              updateProfile({ hoursPerWeek: v });
            }}
            min={1}
            max={45}
            step={1}
            suffix=" hrs/wk"
          />

          {supportsTenureUplift && (
            <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/25 space-y-1.5">
              <div className="flex items-center justify-between text-xs gap-2">
                <span className="font-semibold text-foreground">
                  &gt;6 Months Tenure with Employer (FWC [2026] FWCFB 75)?
                </span>
                <button
                  type="button"
                  aria-pressed={tenureOver6Months}
                  onClick={() => setTenureOver6Months(v => !v)}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition-all shrink-0 ${
                    tenureOver6Months ? 'bg-emerald-500 text-white' : 'bg-muted border border-border text-muted-foreground'
                  }`}
                >
                  {tenureOver6Months ? '100% ADULT' : 'NO'}
                </button>
              </div>
              <p className="text-[11px] text-muted-foreground">
                From 1 December 2026, 18–20yo staff in Fast Food, Retail &amp; Pharmacy with over 6 months tenure receive 100% of the adult rate.
              </p>
            </div>
          )}
        </div>

        {/* Right Inputs: Penalty Rates & Allowances */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground block mb-1">Shift Type (Penalty Rate)</label>
            <select
              value={penaltyType}
              onChange={e => setPenaltyType(e.target.value as any)}
              className="w-full px-3.5 py-2 rounded-xl bg-card border border-border text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {Object.entries(PENALTY_RATES).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.icon} {item.label}
                </option>
              ))}
            </select>
          </div>

          {/* Allowances Toggles */}
          <div className="p-3.5 rounded-xl bg-muted/60 border border-border space-y-2 text-xs">
            <span className="font-semibold text-foreground block mb-1">Workplace Allowances</span>
            <div className="flex items-center justify-between">
              <span>Overtime Meal Allowance ($15.50)</span>
              <button
                type="button"
                onClick={() => setHasMealAllowance(!hasMealAllowance)}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                  hasMealAllowance ? 'bg-emerald-500 text-white' : 'bg-muted border border-border text-muted-foreground'
                }`}
              >
                {hasMealAllowance ? 'ADDED' : 'NO'}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span>Uniform Laundry Allowance ($4.50/wk)</span>
              <button
                type="button"
                onClick={() => setHasUniformAllowance(!hasUniformAllowance)}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                  hasUniformAllowance ? 'bg-emerald-500 text-white' : 'bg-muted border border-border text-muted-foreground'
                }`}
              >
                {hasUniformAllowance ? 'ADDED' : 'NO'}
              </button>
            </div>
          </div>

          {/* Tax Free Threshold Toggle */}
          <div className="p-3.5 rounded-xl bg-muted/60 border border-border space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-foreground">Claim Tax-Free Threshold ($22,866 Effective)?</span>
              <button
                type="button"
                onClick={() => setClaimsThreshold(!claimsThreshold)}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                  claimsThreshold ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                }`}
              >
                {claimsThreshold ? 'YES (Recommended)' : 'NO'}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {claimsThreshold
                ? 'Under $439/wk ($18,200 statutory, $22,866 effective with $700 LITO), $0 tax is withheld from your paycheck!'
                : 'Warning: 15% tax will be withheld from your first dollar earned.'}
            </p>
          </div>
        </div>
      </div>

      {/* Results Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
        <StatCard
          label="Effective Hourly Rate"
          value={`$${pay.effectiveHourlyRate.toFixed(2)}/hr`}
          numericValue={pay.effectiveHourlyRate}
          format="currency"
          color="blue"
          subtext={`Base $${hourlyRate.toFixed(2)} x ${pay.juniorPct * 100}% junior x ${penaltyMultiplier}x penalty`}
        />
        <StatCard
          label="Weekly Gross Pay"
          value={`$${pay.grossWeekly.toFixed(2)}`}
          numericValue={pay.grossWeekly}
          format="currency"
          color="purple"
          subtext={totalAllowances > 0 ? `Incl. $${totalAllowances.toFixed(2)} allowances` : `$${pay.annualGross.toLocaleString()}/yr`}
        />
        <StatCard
          label="Take-Home Pay (Bank)"
          value={`$${pay.netWeekly.toFixed(2)}`}
          numericValue={pay.netWeekly}
          format="currency"
          color="green"
          subtext={`Tax withheld: $${pay.taxWithheldWeekly.toFixed(2)}`}
        />
        <StatCard
          label="Super Guarantee (12%)"
          value={`$${pay.superWeekly.toFixed(2)}`}
          numericValue={pay.superWeekly}
          format="currency"
          color={pay.isSuperEligible ? 'cyan' : 'red'}
          subtext={
            pay.isSuperEligible
              ? 'Paid to your Super Fund'
              : 'Under 18 rule: requires >30h/wk'
          }
        />
      </div>

      {/* Penalty Rate Breakdown */}
      <div className="rounded-2xl border border-border bg-card/60 p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Full Penalty Rate Breakdown — Base ${hourlyRate.toFixed(2)}/hr ({Math.round(pay.juniorPct * 100)}% junior)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {penaltyRows.map(row => (
            <div
              key={row.type}
              className={`rounded-xl border p-2.5 text-center transition-all ${
                row.type === penaltyType
                  ? 'border-primary/50 bg-primary/10'
                  : 'border-border bg-card'
              }`}
            >
              <div className="text-[10px] font-semibold text-muted-foreground leading-tight">{row.label}</div>
              <div className="text-sm font-extrabold font-mono text-foreground mt-1">${row.effectiveRate.toFixed(2)}/hr</div>
              <div className="text-[10px] font-mono text-muted-foreground">×{row.multiplier.toFixed(2)}</div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground">
          Penalty loadings apply on top of your base junior rate. A Sunday shift ({PENALTY_RATES.sunday.multiplier.toFixed(2)}×) at your age pays{' '}
          <span className="font-mono font-bold">${baseJuniorHourly.toFixed(2)} × {PENALTY_RATES.sunday.multiplier.toFixed(2)} = ${sundayPreviewRate.toFixed(2)}/hr</span>.
        </p>
      </div>

      {/* Super Eligibility & Penalty Alert */}
      {!pay.isSuperEligible && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5">Under 18 Super Guarantee ATO Rule:</span>
            Because you are under 18 and working {hoursPerWeek} hours/week (30 or fewer hours), your employer is not legally required to pay the 12% super guarantee under ATO rules. If you work 31+ hours in any week, super becomes compulsory!
          </div>
        </div>
      )}

      {/* Action buttons */}
      <CalculatorActions
        onReset={handleReset}
        summaryText={summaryText}
        summaryTitle="Payslip Estimate"
      />

      <div className="flex flex-wrap gap-2 pt-2">
        <WebReferenceLink link={__lnk_fairwork_payslip} />
        <WebReferenceLink link={__lnk_fairwork_awards} />
      </div>

      <FirstJobChecklist />
    </Card>
  );
}
