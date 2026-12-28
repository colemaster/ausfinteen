import { Card } from '@/components/ui/Card';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import { BRISBANE_SUBURBS } from '@/data/brisbane/realestate-help';
import { Home, ExternalLink } from 'lucide-react';
import { translink_gocard as __lnk_translink_gocard, qld_rta as __lnk_qld_rta } from '@/data/links/brisbane-qld';

export function BrisbaneRealEstateTab() {
  return (
          <Card variant="glass" className="p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <Home className="w-5 h-5 text-sky-500" />
              <h2 className="text-lg font-bold text-foreground">Brisbane Rent, Sharehouses & Suburbs</h2>
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">Median House Rent</div>
                <div className="text-2xl font-bold font-mono text-foreground">$700/wk</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">Median Unit Rent</div>
                <div className="text-2xl font-bold font-mono text-foreground">$600/wk</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">Shared Room (5km CBD)</div>
                <div className="text-2xl font-bold font-mono text-foreground">$286/wk</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">Vacancy Rate (SQM)</div>
                <div className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">0.8%</div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-2 pr-3 font-bold text-foreground">Suburb</th>
                    <th className="py-2 pr-3 font-bold text-foreground">Ring</th>
                    <th className="py-2 pr-3 font-bold text-foreground">Sharehouse Room</th>
                    <th className="py-2 pr-3 font-bold text-foreground">Unit Median</th>
                    <th className="py-2 pr-3 font-bold text-foreground">Commute</th>
                    <th className="py-2 font-bold text-foreground">Vibe</th>
                  </tr>
                </thead>
                <tbody>
                  {BRISBANE_SUBURBS.map(s => (
                    <tr key={s.suburb} className="border-b border-border/60 last:border-0">
                      <td className="py-2.5 pr-3 font-bold text-foreground whitespace-nowrap">{s.suburb}</td>
                      <td className="py-2.5 pr-3 text-[11px] text-muted-foreground whitespace-nowrap">{s.ring ?? 'Middle'}</td>
                      <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">{s.sharedWeekly}</td>
                      <td className="py-2.5 pr-3 font-mono text-muted-foreground whitespace-nowrap">{s.unitWeekly}</td>
                      <td className="py-2.5 pr-3 text-muted-foreground whitespace-nowrap">{s.commute}</td>
                      <td className="py-2.5 text-muted-foreground">{s.vibe}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Figures are 2026-27 medians from CoreLogic, SQM Research (0.7%–0.9% vacancy rate), and the Student Accommodation Council ($286/wk within 5km).
              Under Queensland tenancy legislation, rental bonds are strictly capped at a maximum of 4 weeks rent across all properties (lodged with the RTA within 10 days using Form 2),
              rent increases are limited to once every 12 months attached to the property with mandatory 2 months written notice, and rent bidding is strictly prohibited.
            </p>

            <div className="flex flex-wrap gap-2.5">
              <WebReferenceLink link={__lnk_qld_rta} />
              <WebReferenceLink link={__lnk_translink_gocard} />
            </div>
          </Card>
  );
}
