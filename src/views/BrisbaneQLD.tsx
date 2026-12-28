import { lazy, Suspense, useEffect } from 'react';
import { ClientOnly } from '@/components/shared/ClientOnly';
import { BrisbaneBudgetCalculator } from '@/calculators/teen-brisbane/BrisbaneBudgetCalculator';
import { BrisbaneUniExplorer } from '@/calculators/teen-brisbane/BrisbaneUniExplorer';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { MapPin, ExternalLink } from 'lucide-react';
import { useSearchParams } from '@/lib/router';
import { HECS_BANDS_2026 } from '@/data/brisbane/unis';
import { QLD_TEEN_RULES } from '@/data/brisbane/realestate-help';
import {
  acu_study as __lnk_acu_study,
  griffith_study as __lnk_griffith_study,
  qcaa as __lnk_qcaa,
  qce_atar as __lnk_qce_atar,
  qilt_survey as __lnk_qilt_survey,
  qld_boost_to_buy as __lnk_qld_boost_to_buy,
  qld_fhog as __lnk_qld_fhog,
  qld_rego as __lnk_qld_rego,
  qld_rta as __lnk_qld_rta,
  qld_school_based as __lnk_qld_school_based,
  qtac as __lnk_qtac,
  qut_study as __lnk_qut_study,
  studyassist_hecs as __lnk_studyassist_hecs,
  tafe_qld as __lnk_tafe_qld,
  translink_50c_fares as __lnk_translink_50c_fares,
  translink_gocard as __lnk_translink_gocard,
  translink_smart_ticketing as __lnk_translink_smart_ticketing,
  unisc_study as __lnk_unisc_study,
  unisq_study as __lnk_unisq_study,
  uq_study as __lnk_uq_study,
} from '@/data/links/brisbane-qld';
import { useTeenProfile } from '@/context/TeenProfileContext';
import { SmartImage } from '@/components/ui/SmartImage';
import { ModulePrevNext } from '@/components/shared/ModulePrevNext';
import { PrintShareFAB } from '@/components/shared/PrintShareFAB';
import { usePageTitle } from '@/hooks/usePageTitle';

const QldSchoolsYear12 = lazy(() =>
  import('@/calculators/teen-brisbane/QldSchoolsYear12').then((m) => ({ default: m.QldSchoolsYear12 })),
);
const BrisbaneFirstJobTab = lazy(() =>
  import('./tabs/BrisbaneFirstJobTab').then((m) => ({ default: m.BrisbaneFirstJobTab })),
);
const BrisbaneTransitTab = lazy(() =>
  import('./tabs/BrisbaneTransitTab').then((m) => ({ default: m.BrisbaneTransitTab })),
);
const BrisbaneRealEstateTab = lazy(() =>
  import('./tabs/BrisbaneRealEstateTab').then((m) => ({ default: m.BrisbaneRealEstateTab })),
);
const BrisbaneHelpTab = lazy(() =>
  import('./tabs/BrisbaneHelpTab').then((m) => ({ default: m.BrisbaneHelpTab })),
);
const BrisbaneTopics = lazy(() =>
  Promise.all([
    import('@/data/modules/brisbane-qld'),
    import('@/components/shared/TopicGuideAccordion'),
  ]).then(([dataMod, accMod]) => ({
    default: () => (
      <accMod.TopicGuideAccordion
        topics={dataMod.brisbaneQldModule.topics}
        title="What Will I Learn in Brisbane, QLD?"
      />
    ),
  })),
);
const TAB_FALLBACK = <div className="h-48 rounded-2xl bg-card/50 border border-border/50 animate-pulse" aria-hidden="true" />;


const BNE_TABS = ['unis', 'schools', 'firstjob', 'transit', 'realestate', 'help'] as const;
type BneTab = (typeof BNE_TABS)[number];

function readBneTab(searchParams: URLSearchParams): BneTab {
  const raw = searchParams.get('tab');
  if (raw === 'uni-compare') return 'unis';
  return BNE_TABS.includes(raw as BneTab) ? (raw as BneTab) : 'unis';
}

const BRISBANE_WEB_SOURCES = [
  __lnk_translink_50c_fares,
  __lnk_translink_smart_ticketing,
  __lnk_translink_gocard,
  __lnk_qld_school_based,
  __lnk_uq_study,
  __lnk_qut_study,
  __lnk_griffith_study,
  __lnk_unisc_study,
  __lnk_unisq_study,
  __lnk_acu_study,
  __lnk_tafe_qld,
  __lnk_qtac,
  __lnk_qilt_survey,
  __lnk_studyassist_hecs,
  __lnk_qld_rta,
  __lnk_qld_fhog,
  __lnk_qld_boost_to_buy,
  __lnk_qld_rego,
  __lnk_qcaa,
  __lnk_qce_atar,
];

export function BrisbaneQLD() {
  usePageTitle('Brisbane, QLD · Living & Uni Guide');
  const { profile, updateProfile, applyAgePreset } = useTeenProfile();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = readBneTab(searchParams);

  useEffect(() => {
    const rawAge = Number(searchParams.get('preset') ?? searchParams.get('age'));
    if (Number.isInteger(rawAge) && rawAge >= 14 && rawAge <= 19) {
      applyAgePreset(rawAge);
    }
  }, [searchParams, applyAgePreset]);

  const setTab = (id: string) => {
    if (!BNE_TABS.includes(id as BneTab)) return;
    setSearchParams(
      prev => {
        const cp = new URLSearchParams(prev);
        cp.delete('topic');
        if (id === 'unis') cp.delete('tab');
        else cp.set('tab', id);
        return cp;
      },
      { replace: true },
    );
  };

  const isBrisbane = profile.location === 'Brisbane, QLD';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-500/20 via-emerald-500/10 to-primary/20 p-6 sm:p-10 border border-sky-500/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <span className="text-4xl" aria-hidden="true">🏙️</span>
              <Badge variant="default" className="text-xs font-bold uppercase tracking-wider">
                Location Module • Brisbane, QLD
              </Badge>
              {isBrisbane && (
                <Badge variant="success" className="text-xs font-bold uppercase tracking-wider">
                  ✓ Set as My Location
                </Badge>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Brisbane, QLD
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Budgeting for young Aussies in Brisbane: Translink 50c flat fares, QCE & ATAR, 9 SEQ universities, suburb rent, top high schools, and Brisbane 2032 Olympic career opportunities.
            </p>
            {!isBrisbane && (
              <button
                type="button"
                onClick={() => updateProfile({ location: 'Brisbane, QLD' })}
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs"
              >
                <MapPin className="w-3.5 h-3.5" />
                Set My Location to Brisbane, QLD
              </button>
            )}
          </div>
          <div className="md:col-span-4 hidden md:flex justify-center">
            <SmartImage
              src="/assets/graphics/popmart_bne.jpg"
              alt="Brisbane Nights 3D Popmart Toy"
              className="w-36 h-36 rounded-2xl object-cover border-2 border-sky-500/30 shadow-xl hover:scale-105 transition-transform duration-300"
              loading="lazy"
              width={144}
              height={144}
            />
          </div>
        </div>
      </div>

      {/* Interactive Budget Tool */}
      <BrisbaneBudgetCalculator />

      {/* Tabs: Unis / Real Estate */}
      <div className="space-y-5">
        <Tabs
          tabs={[
            { id: 'unis', label: '🎓 Brisbane Unis & HECS' },
            { id: 'schools', label: '🏫 Year 12 & Schools' },
            { id: 'firstjob', label: '💼 15yo First Job Deep Analysis' },
            { id: 'transit', label: '🚌 50¢ TransLink Transit' },
            { id: 'realestate', label: '🏠 Real Estate & Renting' },
            { id: 'help', label: '💰 First-Home Help' },
          ]}
          activeTab={tab}
          onChange={setTab}
          sticky={true}
        />

        {tab === 'unis' && (
          <div className="space-y-6">
            <BrisbaneUniExplorer />

            <Card variant="glass" className="p-6 space-y-5">
              <div className="rounded-2xl border border-border bg-background/60 p-4">
                <h3 className="text-sm font-bold text-foreground mb-2">HECS-HELP Student Contribution Bands (2026/2027)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {HECS_BANDS_2026.map(b => (
                    <div key={b.band} className="rounded-xl border border-border bg-card p-3">
                      <div className="text-[11px] text-muted-foreground font-semibold leading-snug">{b.band}</div>
                      <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400">{b.label}</div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground mt-2.5">
                  You never pay upfront — HECS-HELP loans the amount, and you only start repaying once your income passes
                  the marginal HELP repayment threshold ($69,528 in 2026-27). Apply via QTAC in Queensland.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <WebReferenceLink link={__lnk_uq_study} />
                <WebReferenceLink link={__lnk_qut_study} />
                <WebReferenceLink link={__lnk_griffith_study} />
                <WebReferenceLink link={__lnk_unisc_study} />
                <WebReferenceLink link={__lnk_unisq_study} />
                <WebReferenceLink link={__lnk_acu_study} />
                <WebReferenceLink link={__lnk_tafe_qld} />
                <WebReferenceLink link={__lnk_qtac} />
                <WebReferenceLink link={__lnk_qilt_survey} />
                <WebReferenceLink link={__lnk_studyassist_hecs} />
              </div>
            </Card>
          </div>
        )}

        {tab !== 'unis' && (
          <ClientOnly><Suspense fallback={TAB_FALLBACK}>
            {tab === 'schools' && <QldSchoolsYear12 />}
            {tab === 'firstjob' && <BrisbaneFirstJobTab />}
            {tab === 'transit' && <BrisbaneTransitTab />}
            {tab === 'realestate' && <BrisbaneRealEstateTab />}
            {tab === 'help' && <BrisbaneHelpTab />}
          </Suspense></ClientOnly>
        )}
      </div>

      {/* QLD State Rules for Teens */}
      <div className="calculator-section">
        <Card variant="glass" className="p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <MapPin className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">QLD State Rules That Matter for Teens</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {QLD_TEEN_RULES.map(rule => (
              <div key={rule.title} className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">{rule.emoji}</span>
                  <h3 className="font-bold text-foreground text-sm">{rule.title}</h3>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">{rule.detail}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <WebReferenceLink link={__lnk_qld_rego} />
            <WebReferenceLink link={__lnk_translink_50c_fares} />
            <WebReferenceLink link={__lnk_translink_smart_ticketing} />
            <WebReferenceLink link={__lnk_translink_gocard} />
          </div>
        </Card>
      </div>

      {/* Accordion Topics */}
      <div className="calculator-section">
        <ClientOnly><Suspense fallback={TAB_FALLBACK}><BrisbaneTopics /></Suspense></ClientOnly>
      </div>

      {/* Continue the money journey */}
      <div className="calculator-section">
        <ModulePrevNext currentId="brisbane-qld" />
      </div>

      {/* Web Sources */}
      <div className="calculator-section">
        <Card variant="glass" className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <ExternalLink className="w-5 h-5 text-emerald-500" />
            <h2 className="text-lg font-bold text-foreground">Official QLD & Brisbane Sources</h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Curated government and university resources for Brisbane living, uni applications and QLD state rules.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {BRISBANE_WEB_SOURCES.map((link, i) => (
              <WebReferenceLink key={i} link={link} />
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Based on 2026-27 data (verified 6 November 2026). For education only — not financial advice. Verify rates and rules against official QLD
            Government and university sources.
          </p>
        </Card>
      </div>

      <PrintShareFAB />
    </div>
  );
}
