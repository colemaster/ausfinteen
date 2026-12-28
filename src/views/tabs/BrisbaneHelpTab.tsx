import { Card } from '@/components/ui/Card';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import { QLD_FIRST_HOME_HELP } from '@/data/brisbane/realestate-help';
import { Landmark, ExternalLink } from 'lucide-react';
import { qld_fhog as __lnk_qld_fhog, qld_boost_to_buy as __lnk_qld_boost_to_buy } from '@/data/links/brisbane-qld';

export function BrisbaneHelpTab() {
  return (
          <Card variant="glass" className="p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <Landmark className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-foreground">First-Home Buyer Help in Queensland</h2>
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {QLD_FIRST_HOME_HELP.map(h => (
                <div key={h.name} className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                  <div className="text-[11px] font-bold text-foreground leading-snug">{h.name}</div>
                  <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400">{h.amount}</div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{h.note}</p>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Queensland offers the most generous state-level first home owner grant in Australia (up to $30,000 on new
              homes under $750,000) plus stamp duty concessions and the Boost to Buy shared equity scheme. Rules change
              often — check the QLD Revenue Office before relying on any figure.
            </p>

            <div className="flex flex-wrap gap-2.5">
              <WebReferenceLink link={__lnk_qld_fhog} />
              <WebReferenceLink link={__lnk_qld_boost_to_buy} />
            </div>
          </Card>
  );
}
