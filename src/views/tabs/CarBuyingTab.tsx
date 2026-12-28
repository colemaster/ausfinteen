import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import {
  OFFICIAL_PPSR_DATA,
  QLD_CTP_PROVIDERS,
  QLD_CTP_CLASS1_BREAKDOWN,
  YOUNG_DRIVER_INSURANCE_PROFILES,
  YOUNG_DRIVER_EXCESS_BREAKDOWN,
  YOUNG_DRIVER_INSURANCE_TIPS,
  CAR_MAINTENANCE_BENCHMARKS,
  FIRST_CAR_BUYER_CHECKLIST,
  QLD_REGO_CYLINDER_TIERS,
  QLD_VEHICLE_DUTY_RATES,
  ROADSIDE_ASSISTANCE_BENCHMARKS,
} from '@/data/car/buying';
import { Car, CarFront, ShieldCheck, AlertTriangle, Wrench, CheckCircle2, FileText } from 'lucide-react';
import { ppsr_check as __lnk_ppsr_check, qld_rego as __lnk_qld_rego } from '@/data/links/brisbane-qld';
import { moneysmart_car as __lnk_moneysmart_car } from '@/data/links/cars-driving';

export function CarBuyingTab() {
  return (
          <div className="space-y-6">
            {/* PPSR Section */}
            <Card variant="glass" className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <h2 className="text-lg font-bold text-foreground">Official PPSR Vehicle Check (ppsr.gov.au)</h2>
                </div>
                <Badge variant="success" className="w-fit">
                  Official Gov Fee: $2.00 (GST-Free)
                </Badge>
              </div>

              {/* Scam Warning Alert */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs flex items-start gap-3 text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-extrabold text-sm block">⚠️ Scam Alert: Beware $25–$35+ Third-Party Markups!</span>
                  <p className="leading-relaxed">
                    {OFFICIAL_PPSR_DATA.thirdPartyWarning} Always check the URL in your browser bar says{' '}
                    <strong className="underline">ppsr.gov.au</strong> before entering your credit card details.
                  </p>
                </div>
              </div>

              {/* What PPSR Checks Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {OFFICIAL_PPSR_DATA.whatItChecks.map(check => (
                  <div key={check.factor} className="rounded-xl border border-border bg-card p-3.5 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span className="text-xs font-bold text-foreground">{check.factor}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">{check.description}</p>
                    <div className="text-[10px] text-rose-600 dark:text-rose-400 font-semibold bg-rose-500/10 p-2 rounded-lg">
                      <strong>Risk if skipped:</strong> {check.riskIfNotChecked}
                    </div>
                  </div>
                ))}
              </div>

              {/* Buyer Checklist */}
              <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
                  🛡️ PPSR First-Car Golden Rules
                </h3>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  {OFFICIAL_PPSR_DATA.buyerChecklist.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold shrink-0">✓</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <WebReferenceLink link={__lnk_ppsr_check} />
                <WebReferenceLink link={__lnk_moneysmart_car} />
              </div>
            </Card>

            {/* QLD CTP Insurance Section */}
            <Card variant="glass" className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-sky-500" />
                  <h2 className="text-lg font-bold text-foreground">QLD Class 1 CTP Insurance (2026-2027)</h2>
                </div>
                <Badge variant="default" className="w-fit">
                  Scheme Band: ${QLD_CTP_CLASS1_BREAKDOWN.class1MinAnnual.toFixed(2)} – ${QLD_CTP_CLASS1_BREAKDOWN.class1MaxAnnual.toFixed(2)}/yr
                </Badge>
              </div>

              {/* Critical Notice */}
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs flex items-start gap-3 text-rose-900 dark:text-rose-200">
                <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-extrabold text-sm block">CTP Covers $0 In Property Damage!</span>
                  <p className="leading-relaxed">{QLD_CTP_CLASS1_BREAKDOWN.criticalCoverageNotice}</p>
                </div>
              </div>

              {/* Providers Table */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Licensed QLD CTP Underwriters (Class 1 Private)
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="py-2 pr-3 font-bold text-foreground">Insurer</th>
                        <th className="py-2 pr-3 font-bold text-foreground">Total Annual</th>
                        <th className="py-2 pr-3 font-bold text-foreground">Insurer Base</th>
                        <th className="py-2 pr-3 font-bold text-foreground">Statutory Levies</th>
                        <th className="py-2 font-bold text-foreground">Scheme Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {QLD_CTP_PROVIDERS.map(p => (
                        <tr key={p.name} className="border-b border-border/60 last:border-0">
                          <td className="py-2.5 pr-3 font-semibold text-foreground whitespace-nowrap">{p.name}</td>
                          <td className="py-2.5 pr-3 font-mono font-bold text-sky-600 dark:text-sky-400 whitespace-nowrap">
                            ${p.annualTotalEstimate.toFixed(2)}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                            ${p.insurerBasePortion.toFixed(2)}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                            ${p.statutoryLeviesPortion.toFixed(2)}
                          </td>
                          <td className="py-2.5 text-muted-foreground">{p.marketShareNotes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-muted-foreground italic">
                  {QLD_CTP_CLASS1_BREAKDOWN.racqMarketExitNote}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <WebReferenceLink link={__lnk_qld_rego} />
                <WebReferenceLink link={__lnk_moneysmart_car} />
              </div>
            </Card>

            {/* QLD Registration & Vehicle Transfer Duty Section */}
            <Card variant="glass" className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <Car className="w-5 h-5 text-indigo-500" />
                  <h2 className="text-lg font-bold text-foreground">QLD Registration by Engine Cylinders & Transfer Duty (2026-2027)</h2>
                </div>
                <Badge variant="default" className="w-fit">
                  TMR & QRO Statutory Rates
                </Badge>
              </div>

              {/* Economic Cylinder Warning */}
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-xs flex items-start gap-3 text-indigo-950 dark:text-indigo-200">
                <AlertTriangle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-extrabold text-sm block">⚠️ The Cylinder Count Trap: Falcons & Commodores Cost Hundreds More!</span>
                  <p className="leading-relaxed">
                    Queensland calculates annual light vehicle registration based strictly on <strong>cylinder count</strong>, NOT vehicle weight. A 6-cylinder car costs <strong>+$217/year more</strong> in rego than a 4-cylinder hatchback, while a V8 costs <strong>+$453/year more</strong> ($2,265 extra over 5 years!). Furthermore, QLD vehicle registration duty (stamp duty) climbs from 3.0% on 4-cylinders to 3.5% on 6-cylinders and 4.0% on 8-cylinders (hybrids and EVs enjoy a discounted 2.0% rate).
                  </p>
                </div>
              </div>

              {/* Cylinders Rego & Duty Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 pr-3 font-bold text-foreground">Engine Cylinders</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Base Rego</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Traffic Fee</th>
                      <th className="py-2 pr-3 font-bold text-foreground">CTP Est.</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Total / yr</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Transfer Duty</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Duty on $5k</th>
                      <th className="py-2 font-bold text-foreground">Duty on $10k</th>
                      <th className="py-2 font-bold text-foreground">Typical Models & Warning</th>
                    </tr>
                  </thead>
                  <tbody>
                    {QLD_REGO_CYLINDER_TIERS.map(tier => (
                      <tr key={tier.category} className="border-b border-border/60 last:border-0">
                        <td className="py-2.5 pr-3 font-bold text-foreground whitespace-nowrap">
                          <div>{tier.category}</div>
                          <span className="text-[10px] text-muted-foreground font-normal">{tier.cylinders}</span>
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                          ${tier.registrationFee.toFixed(2)}
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                          ${tier.trafficImprovementFee.toFixed(2)}
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                          ${tier.ctpClass1Estimate.toFixed(2)}
                        </td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                          ${tier.totalAnnualRego.toFixed(2)}
                        </td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                          {tier.transferDutyRatePct.toFixed(1)}% (${tier.dutyPer100}/$100)
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                          ${tier.transferDutyOn5k}
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                          ${tier.transferDutyOn10k}
                        </td>
                        <td className="py-2.5 text-muted-foreground text-[11px] leading-relaxed">
                          <div><span className="font-semibold text-foreground">{tier.examples}</span></div>
                          <div className="text-[10px] text-muted-foreground">{tier.economicWarning}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Transfer Duty Rules Callout */}
              <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
                  📋 QLD Vehicle Transfer Requirements (14-Day Statutory Deadline)
                </h3>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold shrink-0">•</span>
                    <span>
                      <strong>TMR Vehicle Transfer Fee:</strong> A mandatory flat title transfer fee of <strong>${QLD_VEHICLE_DUTY_RATES.transferFee.toFixed(2)}</strong> applies to all private vehicle ownership transfers in addition to stamp duty.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold shrink-0">•</span>
                    <span>
                      <strong>14-Day Lodgement Window:</strong> The buyer is legally required to lodge the vehicle transfer application (Form F3520 or online via myaccount.qld.gov.au) within <strong>{QLD_VEHICLE_DUTY_RATES.lodgementDeadlineDays} calendar days</strong> of sale.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold shrink-0">•</span>
                    <span>
                      <strong>Dutiable Value:</strong> Transfer duty is calculated on the higher of the actual purchase price or fair market value. Under-declaring purchase price on the transfer paperwork is an offence investigated by the Queensland Revenue Office (QRO).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold shrink-0">•</span>
                    <span>
                      <strong>Day-One Outlay Reality:</strong> When buying a $5,000 4-cylinder car, you must budget <strong>$5,185.65 upfront</strong>: $5,000 (car) + $2.00 (PPSR) + $33.65 (TMR transfer) + $150.00 (3% transfer duty), plus immediate insurance cover!
                    </span>
                  </li>
                </ul>
              </div>
            </Card>

            {/* Young Driver Insurance (16-20yo) Section */}
            <Card variant="glass" className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <CarFront className="w-5 h-5 text-purple-500" />
                  <h2 className="text-lg font-bold text-foreground">Young Driver Insurance Quotes (16–20yo QLD)</h2>
                </div>
                <Badge variant="warning" className="w-fit">
                  Provisional Age Inexperience Loading
                </Badge>
              </div>

              {/* Profiles Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 pr-3 font-bold text-foreground">Driver Age</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Licence Stage</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Comprehensive / yr</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Third-Party Property / yr</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Typical Excess</th>
                      <th className="py-2 font-bold text-foreground">Risk Guidance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {YOUNG_DRIVER_INSURANCE_PROFILES.map(prof => (
                      <tr key={prof.ageGroup} className="border-b border-border/60 last:border-0">
                        <td className="py-2.5 pr-3 font-bold text-foreground whitespace-nowrap">{prof.ageGroup}</td>
                        <td className="py-2.5 pr-3 text-muted-foreground whitespace-nowrap">{prof.licenceStage}</td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-purple-600 dark:text-purple-400 whitespace-nowrap">
                          ${prof.comprehensiveRange.min.toLocaleString()} – ${prof.comprehensiveRange.max.toLocaleString()}
                        </td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                          ${prof.thirdPartyPropertyRange.min} – ${prof.thirdPartyPropertyRange.max}
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                          ~${prof.typicalTotalExcess.toLocaleString()}
                        </td>
                        <td className="py-2.5 text-muted-foreground">{prof.riskNotes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Stacked Excess Breakdown Card */}
              <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
                  💥 Young Driver Stacked Claim Excess Breakdown
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-background/80 border border-border">
                    <div className="text-[10px] text-muted-foreground uppercase font-semibold">Standard Excess</div>
                    <div className="text-base font-bold font-mono text-foreground">${YOUNG_DRIVER_EXCESS_BREAKDOWN.standardExcess}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-background/80 border border-border">
                    <div className="text-[10px] text-muted-foreground uppercase font-semibold">Under 21 Age Excess</div>
                    <div className="text-base font-bold font-mono text-foreground">+${YOUNG_DRIVER_EXCESS_BREAKDOWN.ageExcessUnder21}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-background/80 border border-border">
                    <div className="text-[10px] text-muted-foreground uppercase font-semibold">Inexperienced Driver</div>
                    <div className="text-base font-bold font-mono text-foreground">+${YOUNG_DRIVER_EXCESS_BREAKDOWN.inexperiencedDriverExcess}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30">
                    <div className="text-[10px] text-rose-700 dark:text-rose-300 uppercase font-bold">Total At-Fault Excess</div>
                    <div className="text-base font-extrabold font-mono text-rose-600 dark:text-rose-400">
                      ${YOUNG_DRIVER_EXCESS_BREAKDOWN.totalAtFaultExcessEstimate}
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  If an 18-year-old P1 driver has an at-fault crash, all three excesses stack together! Make sure you maintain an emergency fund to cover this out-of-pocket amount.
                </p>
              </div>

              {/* Insurance Tips */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  💡 Tips to Cut Insurance Premiums Without Breaking Rules
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {YOUNG_DRIVER_INSURANCE_TIPS.map((tip, idx) => (
                    <div key={idx} className="rounded-xl border border-border bg-background/60 p-3 space-y-1">
                      <div className="font-bold text-xs text-foreground">{tip.tip}</div>
                      <div className="text-[11px] text-muted-foreground leading-relaxed">{tip.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Maintenance Benchmarks: Used Hatchback vs EV */}
            <Card variant="glass" className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-amber-500" />
                  <h2 className="text-lg font-bold text-foreground">Maintenance Benchmarks: Popular Hatchbacks vs EV</h2>
                </div>
                <Badge variant="default" className="w-fit">
                  Australian Real-World Workshop Rates
                </Badge>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 pr-3 font-bold text-foreground">Model & Type</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Service Interval</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Annual Service</th>
                      <th className="py-2 pr-3 font-bold text-foreground">5-Yr Total</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Brakes & Tyres</th>
                      <th className="py-2 font-bold text-foreground">First-Car Insights</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CAR_MAINTENANCE_BENCHMARKS.map(car => (
                      <tr key={car.model} className="border-b border-border/60 last:border-0">
                        <td className="py-2.5 pr-3 font-bold text-foreground whitespace-nowrap">
                          <div>{car.model}</div>
                          <span className="text-[10px] text-muted-foreground font-normal">({car.category})</span>
                        </td>
                        <td className="py-2.5 pr-3 text-muted-foreground whitespace-nowrap">{car.serviceInterval}</td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                          ${car.annualServiceCost.min} – ${car.annualServiceCost.max}
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                          ~${car.fiveYearMaintenanceTotal.toLocaleString()}
                        </td>
                        <td className="py-2.5 pr-3 text-muted-foreground text-[11px]">
                          <div><strong>Brakes:</strong> {car.brakesLifespanKm}</div>
                          <div><strong>Tyres:</strong> {car.tyresLifespanKm}</div>
                        </td>
                        <td className="py-2.5 text-muted-foreground text-[11px] leading-relaxed">
                          {car.firstCarBuyerTips}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Roadside Assistance Breakdown */}
              <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-foreground flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    Roadside Assistance Cover: RACQ & NRMA Benchmarks (~$109–$139/yr)
                  </h3>
                  <Badge variant="success" className="text-[10px] w-fit">
                    Essential Teen Safety Net
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  A private commercial tow truck callout across South East Queensland or NSW costs <strong>$200 to $350+</strong>. For just ~$2.10/week ($109/yr), an RACQ Everyday roadside membership provides 24/7 unlimited breakdown attendance, battery jumpstarts, emergency fuel, lockout rescue, and free towing.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                  {ROADSIDE_ASSISTANCE_BENCHMARKS.map(item => (
                    <div key={`${item.provider}-${item.planName}`} className="rounded-xl border border-border bg-background/60 p-3.5 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-foreground">{item.provider} — {item.planName}</span>
                        <Badge variant="default" className="text-[10px] font-mono">
                          ${item.annualFee}/yr
                        </Badge>
                      </div>
                      <div className="text-[11px] text-muted-foreground space-y-1">
                        <div><strong>Free Towing:</strong> up to {item.towingDistanceKm} km</div>
                        <div><strong>Attendance:</strong> {item.calloutsPerYear}</div>
                        <div className="text-[10px] pt-1 text-muted-foreground leading-tight">{item.keyFeatures}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* First-Car Buyer 5-Step Checklist */}
            <Card variant="glass" className="p-6 space-y-5">
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <FileText className="w-5 h-5 text-emerald-500" />
                <h2 className="text-lg font-bold text-foreground">First-Car Buyer Checklist & Inspection Red Flags</h2>
              </div>

              <div className="space-y-4">
                {FIRST_CAR_BUYER_CHECKLIST.map(step => (
                  <div key={step.stepNumber} className="rounded-2xl border border-border bg-card p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-black flex items-center justify-center">
                          {step.stepNumber}
                        </span>
                        {step.title}
                      </h3>
                      <Badge variant="default" className="text-[10px]">
                        Cost: {step.cost}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                    <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 p-2.5 space-y-1">
                      <span className="text-[11px] font-bold text-rose-700 dark:text-rose-300 block">
                        🚩 Walk-Away Red Flags:
                      </span>
                      <ul className="text-[11px] text-rose-600 dark:text-rose-400 space-y-0.5">
                        {step.redFlags.map((flag, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="shrink-0">•</span>
                            <span>{flag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
  );
}
