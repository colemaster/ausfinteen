import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import {
  BRISBANE_FUEL_PRICES,
  BRISBANE_PRICE_CYCLE,
  BRISBANE_FUEL_CYCLE_METRICS,
  QLD_FUEL_REPORTING_SCHEME,
  EV_CHARGING_TIERS,
} from '@/data/car/fuel-ev';
import { Fuel, Zap, ExternalLink } from 'lucide-react';
import { green_vehicle_guide as __lnk_green_vehicle_guide, racq_fuel as __lnk_racq_fuel, aip_fuel_prices as __lnk_aip_fuel_prices, ev_council as __lnk_ev_council } from '@/data/links/cars-driving';

export function CarFuelTab() {
  return (
          <Card variant="glass" className="p-6 space-y-6">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <Fuel className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-foreground">Brisbane Fuel Prices & EV Charging Benchmarks</h2>
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </div>

            {/* Retail Petrol Cycle Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">E10 (cheapest petrol)</div>
                <div className="text-2xl font-bold font-mono text-foreground">$2.34/L</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">Unleaded 91</div>
                <div className="text-2xl font-bold font-mono text-foreground">$2.38/L</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">Premium 98</div>
                <div className="text-2xl font-bold font-mono text-foreground">$2.63/L</div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                ⛽ Brisbane Retail Fuel Prices (2026-2027 Cycle Highs & Lows)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 pr-3 font-bold text-foreground">Fuel</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Avg $/L</th>
                      <th className="py-2 font-bold text-foreground">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BRISBANE_FUEL_PRICES.map(f => (
                      <tr key={f.fuel} className="border-b border-border/60 last:border-0">
                        <td className="py-2.5 pr-3 font-bold text-foreground whitespace-nowrap">{f.fuel}</td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-foreground whitespace-nowrap">${f.pricePerLitre.toFixed(2)}</td>
                        <td className="py-2.5 text-muted-foreground">{f.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold flex items-center gap-1.5 text-sm text-foreground">
                  ⏱️ Brisbane Fuel Price Cycle Dynamics ({BRISBANE_PRICE_CYCLE.durationRange})
                </span>
                <Badge variant="warning">Annual Commuter Savings: {BRISBANE_PRICE_CYCLE.annualCommuterSavings}</Badge>
              </div>
              <p className="leading-relaxed">{BRISBANE_PRICE_CYCLE.note}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-center font-mono">
                <div className="bg-background/80 p-2.5 rounded-xl border border-border">
                  <div className="text-[10px] text-muted-foreground font-sans">Cycle Bottom (Trough)</div>
                  <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{BRISBANE_PRICE_CYCLE.troughRange}</div>
                  <div className="text-[9px] text-muted-foreground font-sans mt-0.5">{BRISBANE_FUEL_CYCLE_METRICS.discountingPhaseDurationWeeks}</div>
                </div>
                <div className="bg-background/80 p-2.5 rounded-xl border border-border">
                  <div className="text-[10px] text-muted-foreground font-sans">Price Spike (Peak)</div>
                  <div className="text-sm font-bold text-rose-600 dark:text-rose-400">{BRISBANE_PRICE_CYCLE.peakRange}</div>
                  <div className="text-[9px] text-muted-foreground font-sans mt-0.5">{BRISBANE_FUEL_CYCLE_METRICS.hikePhaseDurationHours}</div>
                </div>
                <div className="bg-background/80 p-2.5 rounded-xl border border-border">
                  <div className="text-[10px] text-muted-foreground font-sans">Saving / 50L Tank</div>
                  <div className="text-sm font-bold text-foreground font-mono">${BRISBANE_FUEL_CYCLE_METRICS.savingsPer50LTank.toFixed(2)}</div>
                  <div className="text-[9px] text-muted-foreground font-sans mt-0.5">~50¢/L price spread</div>
                </div>
                <div className="bg-background/80 p-2.5 rounded-xl border border-border">
                  <div className="text-[10px] text-muted-foreground font-sans">QLD Price Reporting</div>
                  <div className="text-sm font-bold text-sky-600 dark:text-sky-400">Within {QLD_FUEL_REPORTING_SCHEME.reportingWindowMinutes} mins</div>
                  <div className="text-[9px] text-muted-foreground font-sans mt-0.5">Mandatory real-time law</div>
                </div>
              </div>
              <div className="text-[11px] text-muted-foreground bg-background/50 p-2.5 rounded-xl border border-border/60">
                <strong>💡 RACQ Fair Fuel Indicator:</strong> {QLD_FUEL_REPORTING_SCHEME.fairFuelIndicatorNotes}
              </div>
            </div>

            {/* EV Charging Tiers Table */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-500" />
                <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
                  ⚡ South East QLD EV Charging Tariffs (Energex Network 2026-2027)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 pr-3 font-bold text-foreground">Charging Tier</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Cost / kWh</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Typical Rate Range</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Provider / Tariff</th>
                      <th className="py-2 font-bold text-foreground">Real-World Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EV_CHARGING_TIERS.map(tier => (
                      <tr key={tier.tier} className="border-b border-border/60 last:border-0">
                        <td className="py-2.5 pr-3 font-bold text-foreground whitespace-nowrap">{tier.tier}</td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                          ${tier.pricePerKwh.toFixed(2)}
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">
                          {tier.typicalRateRange}
                        </td>
                        <td className="py-2.5 pr-3 text-muted-foreground whitespace-nowrap">{tier.sourceOrProvider}</td>
                        <td className="py-2.5 text-muted-foreground">{tier.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-900 dark:text-emerald-200">
              <span className="font-bold block mb-0.5">💰 Cost Per 100km Comparison:</span>
              Petrol Hatch (7.5L/100km @ $2.38/L): <strong>$17.85/100km</strong>. EV Home Off-Peak (15kWh/100km @ $0.20/kWh): <strong>$3.00/100km</strong> (83% cheaper!). EV Public DC Fast (15kWh/100km @ $0.65/kWh): <strong>$9.75/100km</strong>.
            </div>

            <div className="flex flex-wrap gap-2.5">
              <WebReferenceLink link={__lnk_racq_fuel} />
              <WebReferenceLink link={__lnk_aip_fuel_prices} />
              <WebReferenceLink link={__lnk_green_vehicle_guide} />
              <WebReferenceLink link={__lnk_ev_council} />
            </div>
          </Card>
  );
}
