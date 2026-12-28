import { Card } from '@/components/ui/Card';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import {
  BRISBANE_PARKING_ZONES,
  BRISBANE_FREE_PARKING_TIPS,
  BRISBANE_OFFSTREET_PARKING,
} from '@/data/car/parking';
import { ParkingCircle, ExternalLink } from 'lucide-react';
import { bcc_parking as __lnk_bcc_parking, bcc_council_carparks as __lnk_bcc_council_carparks } from '@/data/links/brisbane-qld';

export function CarParkingTab() {
  return (
          <Card variant="glass" className="p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <ParkingCircle className="w-5 h-5 text-sky-500" />
              <h2 className="text-lg font-bold text-foreground">Brisbane On-Street Parking Zones</h2>
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-2 pr-3 font-bold text-foreground">Zone</th>
                    <th className="py-2 pr-3 font-bold text-foreground">Area</th>
                    <th className="py-2 pr-3 font-bold text-foreground">Weekday $/hr</th>
                    <th className="py-2 pr-3 font-bold text-foreground">Weekend Rates</th>
                    <th className="py-2 pr-3 font-bold text-foreground">Free After 7pm?</th>
                    <th className="py-2 font-bold text-foreground">Zone Details & Limits</th>
                  </tr>
                </thead>
                <tbody>
                  {BRISBANE_PARKING_ZONES.map(z => (
                    <tr key={z.zone} className="border-b border-border/60 last:border-0">
                      <td className="py-2.5 pr-3 font-bold text-foreground whitespace-nowrap">{z.zone}</td>
                      <td className="py-2.5 pr-3 text-muted-foreground">{z.area}</td>
                      <td className="py-2.5 pr-3 font-mono font-bold text-foreground whitespace-nowrap">~${z.weekdayHourly.toFixed(2)}</td>
                      <td className="py-2.5 pr-3 text-muted-foreground whitespace-nowrap">{z.weekendHourly}</td>
                      <td className="py-2.5 pr-3 text-muted-foreground">{z.freeAfter7pm}</td>
                      <td className="py-2.5 text-muted-foreground">{z.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl border border-border bg-emerald-500/10 p-4 space-y-2">
              <h3 className="text-sm font-bold text-foreground">🎁 Free Parking Golden Rules</h3>
              {BRISBANE_FREE_PARKING_TIPS.map((tip, i) => (
                <p key={i} className="text-[11px] text-muted-foreground leading-relaxed flex gap-2">
                  <span className="text-emerald-500 shrink-0">✓</span>
                  <span>{tip}</span>
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold mb-1">Off-street daily max (CBD)</div>
                <div className="text-2xl font-bold font-mono text-foreground">{BRISBANE_OFFSTREET_PARKING.dailyMax}</div>
                <p className="text-[11px] text-muted-foreground leading-relaxed mt-1.5">{BRISBANE_OFFSTREET_PARKING.note}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold mb-1">Council car parks</div>
                <div className="text-lg font-bold text-foreground leading-tight">King George Sq • Wickham Tce</div>
                <p className="text-[11px] text-muted-foreground leading-relaxed mt-1.5">{BRISBANE_OFFSTREET_PARKING.councilCarParks}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <WebReferenceLink link={__lnk_bcc_parking} />
              <WebReferenceLink link={__lnk_bcc_council_carparks} />
            </div>
          </Card>
  );
}
