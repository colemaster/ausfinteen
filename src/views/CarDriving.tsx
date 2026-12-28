import { lazy, Suspense, useEffect } from 'react';
import { ClientOnly } from '@/components/shared/ClientOnly';
import { FirstCarCostCalculator } from '@/calculators/teen-car/FirstCarCostCalculator';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import { PrintShareFAB } from '@/components/shared/PrintShareFAB';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { Car, CarFront, ExternalLink, GraduationCap, PiggyBank, AlertTriangle } from 'lucide-react';
import { useSearchParams } from '@/lib/router';
import {
  QLD_LICENCE_PATH,
  QLD_LICENCE_FEES,
  QLD_STANDARD_PATHWAY_GOV_COST,
  QLD_STANDARD_PATHWAY_5YR_COST,
  QLD_ROAD_RULES_FINES,
  QLD_DRIVING_LESSON_RANGE,
} from '@/data/car/licence';
import {
  bcc_council_carparks as __lnk_bcc_council_carparks,
  bcc_parking as __lnk_bcc_parking,
  ppsr_check as __lnk_ppsr_check,
  qld_getting_licence as __lnk_qld_getting_licence,
  qld_hpt as __lnk_qld_hpt,
  qld_licence_fees as __lnk_qld_licence_fees,
  qld_licence_steps as __lnk_qld_licence_steps,
  qld_practical_test as __lnk_qld_practical_test,
  qld_prepl as __lnk_qld_prepl,
} from '@/data/links/brisbane-qld';
import {
  nsw_dkt_practice as __lnk_nsw_dkt_practice,
  vic_learner_practice as __lnk_vic_learner_practice,
} from '@/data/links/general';
import {
  aip_fuel_prices as __lnk_aip_fuel_prices,
  green_vehicle_guide as __lnk_green_vehicle_guide,
  moneysmart_car as __lnk_moneysmart_car,
  racq_fuel as __lnk_racq_fuel,
} from '@/data/links/cars-driving';
import { SmartImage } from '@/components/ui/SmartImage';
import { ModulePrevNext } from '@/components/shared/ModulePrevNext';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useTeenProfile } from '@/context/TeenProfileContext';

const EvVsPetrolCalculator = lazy(() =>
  import('@/calculators/teen-car/EvVsPetrolCalculator').then((m) => ({ default: m.EvVsPetrolCalculator })),
);
const CarBuyingTab = lazy(() =>
  import('./tabs/CarBuyingTab').then((m) => ({ default: m.CarBuyingTab })),
);
const CarFuelTab = lazy(() =>
  import('./tabs/CarFuelTab').then((m) => ({ default: m.CarFuelTab })),
);
const CarParkingTab = lazy(() =>
  import('./tabs/CarParkingTab').then((m) => ({ default: m.CarParkingTab })),
);
const CarTopics = lazy(() =>
  Promise.all([
    import('@/data/modules/car-driving'),
    import('@/components/shared/TopicGuideAccordion'),
  ]).then(([dataMod, accMod]) => ({
    default: () => (
      <accMod.TopicGuideAccordion
        topics={dataMod.carDrivingModule.topics}
        title="What Will I Learn in Cars & Driving?"
      />
    ),
  })),
);
const TAB_FALLBACK = <div className="h-48 rounded-2xl bg-card/50 border border-border/50 animate-pulse" aria-hidden="true" />;

const CAR_TABS = ['licence', 'buying', 'fuel', 'parking'] as const;
type CarTab = (typeof CAR_TABS)[number];

function readCarTab(searchParams: URLSearchParams): CarTab {
  const raw = searchParams.get('tab');
  if (raw === 'car-costs' || raw === 'calculators') return 'buying';
  return CAR_TABS.includes(raw as CarTab) ? (raw as CarTab) : 'licence';
}

const CAR_WEB_SOURCES = [
  __lnk_qld_licence_fees,
  __lnk_qld_getting_licence,
  __lnk_qld_hpt,
  __lnk_qld_practical_test,
  __lnk_qld_licence_steps,
  __lnk_bcc_parking,
  __lnk_bcc_council_carparks,
  __lnk_green_vehicle_guide,
  __lnk_racq_fuel,
  __lnk_aip_fuel_prices,
  __lnk_moneysmart_car,
  __lnk_ppsr_check,
];

export function CarDriving() {
  usePageTitle('Cars & Driving · QLD Licence');
  const { applyAgePreset } = useTeenProfile();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = readCarTab(searchParams);

  useEffect(() => {
    const rawAge = Number(searchParams.get('preset') ?? searchParams.get('age'));
    if (Number.isInteger(rawAge) && rawAge >= 14 && rawAge <= 19) {
      applyAgePreset(rawAge);
    }
  }, [searchParams, applyAgePreset]);

  const setTab = (id: string) => {
    if (!CAR_TABS.includes(id as CarTab)) return;
    setSearchParams(
      prev => {
        const cp = new URLSearchParams(prev);
        cp.delete('topic');
        if (id === 'licence') cp.delete('tab');
        else cp.set('tab', id);
        return cp;
      },
      { replace: true },
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-500/20 via-emerald-500/10 to-primary/20 p-6 sm:p-10 border border-sky-500/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-4xl" aria-hidden="true">🚗</span>
              <Badge variant="default" className="text-xs font-bold uppercase tracking-wider">
                Module 10 • Cars & Driving
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Cars & Driving
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Calculate the total cost of buying a first car, QLD L/P plate rules, peer passenger limits, camera fines, petrol vs EV running costs, rego, and insurance.
            </p>
          </div>
          <div className="md:col-span-4 hidden md:flex justify-center">
            <SmartImage
              src="/assets/graphics/popmart_car.jpg"
              alt="Futuristic Electric Car 3D Popmart Toy"
              className="w-36 h-36 rounded-2xl object-cover border-2 border-sky-500/30 shadow-xl hover:scale-105 transition-transform duration-300"
              loading="lazy"
              width={144}
              height={144}
            />
          </div>
        </div>
      </div>

      {/* Interactive Tools */}
      <FirstCarCostCalculator />
      <ClientOnly><Suspense fallback={TAB_FALLBACK}><EvVsPetrolCalculator /></Suspense></ClientOnly>

      {/* Tabs: Licence / Fuel / Parking */}
      <div className="space-y-5">
        <Tabs
          tabs={[
            { id: 'licence', label: '🪪 QLD Licence Path' },
            { id: 'buying', label: '🛡️ PPSR, CTP & Buying' },
            { id: 'fuel', label: '⛽ Fuel & EVs' },
            { id: 'parking', label: '🅿️ Brisbane Parking' },
          ]}
          activeTab={tab}
          onChange={setTab}
          sticky={true}
        />

        {tab === 'licence' && (
          <Card variant="glass" className="p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <GraduationCap className="w-5 h-5 text-emerald-500" />
              <h2 className="text-lg font-bold text-foreground">QLD Graduated Licensing Path (Under 25)</h2>
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </div>

            {/* Licence steps timeline */}
            <div className="space-y-0">
              {QLD_LICENCE_PATH.map((step, i) => (
                <div key={step.stage} className="relative pl-6 pb-5 last:pb-0">
                  {i < QLD_LICENCE_PATH.length - 1 && (
                    <div className="absolute left-[7px] top-5 bottom-0 w-px bg-border" />
                  )}
                  <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full bg-emerald-500/20 border-2 border-emerald-500" />
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-foreground text-sm">
                        {step.stage} <span className="text-muted-foreground font-semibold text-xs">({step.plates})</span>
                      </h3>
                      <Badge variant="default" className="text-[10px]">
                        Age {step.minAge}+ • {step.holdTime}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed mb-2">
                      <span className="font-semibold text-foreground">Fees:</span> {step.fees}
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-relaxed mb-1.5">
                      <span className="font-semibold text-foreground">Requirements:</span> {step.requirements}
                    </p>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      <span className="font-semibold text-foreground">Restrictions:</span> {step.restrictions}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Fees table */}
            <div className="rounded-2xl border border-border bg-background/60 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-foreground">QLD Licence Fees (2026-2027 Schedule)</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="success" className="text-[10px]">
                    Standard Pathway (PrepL → Open 1-yr) = ${QLD_STANDARD_PATHWAY_GOV_COST.toFixed(2)}
                  </Badge>
                  <Badge variant="default" className="text-[10px]">
                    Pathway (with Open 5-yr) = ${QLD_STANDARD_PATHWAY_5YR_COST.toFixed(2)}
                  </Badge>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 pr-3 font-bold text-foreground">Item</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Cost</th>
                      <th className="py-2 font-bold text-foreground">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {QLD_LICENCE_FEES.map(f => (
                      <tr key={f.item} className="border-b border-border/60 last:border-0">
                        <td className="py-2.5 pr-3 font-semibold text-foreground whitespace-nowrap">{f.item}</td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                          ${f.cost.toFixed(2)}
                        </td>
                        <td className="py-2.5 text-muted-foreground">{f.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Add driving lessons at ${QLD_DRIVING_LESSON_RANGE.min}–${QLD_DRIVING_LESSON_RANGE.max}/hr in
                South East Queensland — most learners book around 10 lessons before their practical test. 💡 Pro-tip: In QLD, 1 hour with a qualified driving instructor counts as 3 logbook hours (up to 10 instructor hours = 30 logbook hours!).
              </p>
            </div>

            {/* Road Rules, Camera Fines & Demerits Table */}
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rose-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  <h3 className="text-base font-bold text-foreground">
                    QLD Road Rules, Camera Fines & Demerit Points (2026-2027 Schedule)
                  </h3>
                </div>
                <Badge variant="danger" className="text-[10px] w-fit">
                  P-Plater Cap: 4 Points / Year
                </Badge>
              </div>

              {/* The 4 Demerit Point Cliff Warning */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <span>⚠️ The 4-Demerit Point Cliff for Young Drivers:</span>
                </div>
                <p className="leading-relaxed">
                  Queensland Learner and Provisional (P1 & P2) drivers have a strict threshold of <strong>4 demerit points in a 1-year period</strong>.
                  A single mobile phone camera fine (<strong>$1,295 + 4 demerit points</strong>), seatbelt camera offence (<strong>$1,295 + 4 points</strong>),
                  or moderate speeding offence (21–30 km/h over: <strong>$777 + 4 points</strong>) instantly triggers an immediate 3-month licence suspension
                  or a 1-year good driving behaviour bond!
                </p>
                <p className="leading-relaxed font-semibold text-rose-600 dark:text-rose-400">
                  ⚡ Year-Round Double Demerits: Queensland applies double demerit points all year round for repeat offences committed within 12 months (e.g. 2nd mobile phone fine = 8 demerit points + $1,295).
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="py-2 pr-3 font-bold text-foreground">Offence</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Fine</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Demerits</th>
                      <th className="py-2 pr-3 font-bold text-foreground">Applies To</th>
                      <th className="py-2 font-bold text-foreground">Note / Rule Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {QLD_ROAD_RULES_FINES.map(rf => (
                      <tr key={rf.offence} className="border-b border-border/60 last:border-0">
                        <td className="py-2.5 pr-3 font-semibold text-foreground whitespace-nowrap">{rf.offence}</td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-rose-600 dark:text-rose-400 whitespace-nowrap">
                          ${rf.fine.toLocaleString()}
                        </td>
                        <td className="py-2.5 pr-3 font-mono font-bold text-foreground whitespace-nowrap">
                          {rf.demeritPoints > 0 ? `${rf.demeritPoints} ${rf.demeritPoints === 1 ? 'pt' : 'pts'}` : 'Court Disqual.'}
                        </td>
                        <td className="py-2.5 pr-3 text-muted-foreground whitespace-nowrap">{rf.appliesTo}</td>
                        <td className="py-2.5 text-muted-foreground">{rf.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 rounded-xl bg-card border border-border text-[11px] text-muted-foreground space-y-1">
                <p>
                  <strong>Zero Alcohol Limit (0.00% BAC):</strong> Learner, P1, and P2 provisional drivers must strictly maintain <strong>0.00% BAC</strong> (supervisors must remain under 0.05% BAC). Any detectable alcohol triggers an immediate 24-hour police suspension, mandatory Magistrates Court appearance, minimum <strong>3 to 9 months licence disqualification</strong>, and up to 14 penalty units ($2,417) in court fines.
                </p>
                <p>
                  <strong>Peer Passenger Restriction (P1 under 25):</strong> Between 11:00 PM and 5:00 AM, you are restricted to a maximum of <strong>1 peer passenger under 21</strong> who is not an immediate family member. Penalty: <strong>$518 fine (3 penalty units @ $172.70) + 3 demerit points</strong>, leaving only a 1-point margin before licence suspension.
                </p>
                <p>
                  <strong>Plate Display Rules:</strong> L and P plates must be clean, undamaged, and visible from 20 metres front and rear. Failing to display plates (or displaying plates when an open licence holder is driving) carries a <strong>$276 fine + 2 demerit points</strong>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <WebReferenceLink link={__lnk_qld_prepl} />
              <WebReferenceLink link={__lnk_nsw_dkt_practice} />
              <WebReferenceLink link={__lnk_vic_learner_practice} />
              <WebReferenceLink link={__lnk_qld_licence_steps} />
              <WebReferenceLink link={__lnk_qld_licence_fees} />
              <WebReferenceLink link={__lnk_qld_hpt} />
              <WebReferenceLink link={__lnk_qld_practical_test} />
            </div>
          </Card>
        )}

        {tab !== 'licence' && (
          <ClientOnly><Suspense fallback={TAB_FALLBACK}>
            {tab === 'buying' && <CarBuyingTab />}
            {tab === 'fuel' && <CarFuelTab />}
            {tab === 'parking' && <CarParkingTab />}
          </Suspense></ClientOnly>
        )}
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 w-fit">
            <CarFront className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">P's By 17, Full Licence By 20</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Start Ls at 16, knock out 100 logbook hours, pass HPT + practical, then P1 → P2 → Open. Total gov fees ≈ $543.
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-fit">
            <Car className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Cash Cars Beat Dealer Loans</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            A $4,500 cash car avoids 3 years of 12.5% dealer interest and forced full insurance. Always do a $2 PPSR check first.
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 w-fit">
            <PiggyBank className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">EV Only Saves If You Charge At Home</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Home off-peak EV charging is ~2.5× cheaper than petrol; public fast chargers cost about the same as petrol.
          </p>
        </Card>
      </div>

      {/* Accordion Topics */}
      <div className="calculator-section">
        <ClientOnly><Suspense fallback={TAB_FALLBACK}><CarTopics /></Suspense></ClientOnly>
      </div>

      {/* Continue the money journey */}
      <ModulePrevNext currentId="car-driving" />

      {/* Web Sources */}
      <div className="calculator-section">
        <Card variant="glass" className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <ExternalLink className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-bold text-foreground">Official QLD & Car Sources</h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Curated government and research resources for QLD licensing, car costs, fuel and Brisbane parking.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {CAR_WEB_SOURCES.map((link, i) => (
              <WebReferenceLink key={i} link={link} />
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Based on 2026 data. For education only — not financial advice. Verify licence fees, test requirements, fuel
            prices and parking rates against official QLD Government and Brisbane City Council sources.
          </p>
        </Card>
      </div>

      <PrintShareFAB />
    </div>
  );
}
