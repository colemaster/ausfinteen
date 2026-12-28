import { lazy, Suspense } from 'react';
import { ClientOnly } from '@/components/shared/ClientOnly';
import { TeenCompoundGrowthCalc } from '@/calculators/teen-investing/TeenCompoundGrowthCalc';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import { ModulePrevNext } from '@/components/shared/ModulePrevNext';
import { PrintShareFAB } from '@/components/shared/PrintShareFAB';
import { TrendingUp, Layers, AlertTriangle, ExternalLink, GraduationCap } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { asx_etf_centre, asx_invest_education, asic_day_trading_warning, betashares_direct, betashares_etfs, blackrock_etfs, etfinfo, fool_etf_news, moneysmart_compound, moneysmart_investing, moneysmart_micro_investing, moomoo_au, moomoo_dividend_etfs, moomoo_etf_guide, pearler_headstart, reviewetf, vanguard_etfs } from '@/data/links/investing-banking';
import { SmartImage } from '@/components/ui/SmartImage';
import { usePageTitle } from '@/hooks/usePageTitle';

const ASXETFExplorer = lazy(() =>
  import('@/calculators/teen-investing/ASXETFExplorer').then((m) => ({ default: m.ASXETFExplorer })),
);
const ETFPortfolioPicker = lazy(() =>
  import('@/calculators/teen-investing/ETFPortfolioPicker').then((m) => ({ default: m.ETFPortfolioPicker })),
);
const NextBigEtfs = lazy(() =>
  import('@/calculators/teen-investing/NextBigEtfs').then((m) => ({ default: m.NextBigEtfs })),
);
const MicroInvestingPlatformMatrix = lazy(() =>
  import('@/calculators/teen-investing/MicroInvestingPlatformMatrix').then((m) => ({ default: m.MicroInvestingPlatformMatrix })),
);
const FrankingAndDrpVisualizer = lazy(() =>
  import('@/calculators/teen-investing/FrankingAndDrpVisualizer').then((m) => ({ default: m.FrankingAndDrpVisualizer })),
);
const InvestingTopics = lazy(() =>
  Promise.all([
    import('@/data/modules/investing-shares'),
    import('@/components/shared/TopicGuideAccordion'),
  ]).then(([dataMod, accMod]) => ({
    default: () => (
      <accMod.TopicGuideAccordion
        topics={dataMod.investingSharesModule.topics}
        title="What Will I Learn in Investing & Shares?"
      />
    ),
  })),
);

const SECTION_FALLBACK = <div className="h-44 rounded-2xl bg-card/50 border border-border/50 animate-pulse" aria-hidden="true" />;

const INVESTING_WEB_SOURCES = [
  moomoo_au,
  moomoo_etf_guide,
  moomoo_dividend_etfs,
  asx_etf_centre,
  asx_invest_education,
  moneysmart_investing,
  moneysmart_compound,
  moneysmart_micro_investing,
  asic_day_trading_warning,
  pearler_headstart,
  betashares_direct,
  vanguard_etfs,
  betashares_etfs,
  blackrock_etfs,
  reviewetf,
  etfinfo,
  fool_etf_news,
];

export function InvestingShares() {
  usePageTitle('Investing & Shares · ASX ETFs');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-primary/20 p-6 sm:p-10 border border-emerald-500/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-4xl" aria-hidden="true">📈</span>
              <Badge variant="success" className="text-xs font-bold uppercase tracking-wider">
                Module 7 • Investing & Shares
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Investing & Shares
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              The ASX, ETFs, compounding, dividend reinvestment, franking credits, micro-investing platforms and how to avoid crypto hype and scams.
            </p>
          </div>
          <div className="md:col-span-4 hidden md:flex justify-center">
            <div className="float-slow relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 blur-md opacity-40 group-hover:opacity-70 transition duration-500" />
              <SmartImage
                src="/assets/graphics/popmart_invest.jpg"
                alt="ASX ETF Growth 3D Popmart Toy"
                className="relative w-36 h-36 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-xl"
                loading="lazy"
                width={144}
                height={144}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tool (eager above-the-fold) */}
      <TeenCompoundGrowthCalc />

      {/* Below-the-fold interactive modules (lazy-loaded) */}
      <ClientOnly><Suspense fallback={SECTION_FALLBACK}>
        <ASXETFExplorer />
      </Suspense></ClientOnly>
      <ClientOnly><Suspense fallback={SECTION_FALLBACK}>
        <ETFPortfolioPicker />
      </Suspense></ClientOnly>
      <ClientOnly><Suspense fallback={SECTION_FALLBACK}>
        <NextBigEtfs />
      </Suspense></ClientOnly>
      <ClientOnly><Suspense fallback={SECTION_FALLBACK}>
        <MicroInvestingPlatformMatrix />
      </Suspense></ClientOnly>
      <ClientOnly><Suspense fallback={SECTION_FALLBACK}>
        <FrankingAndDrpVisualizer />
      </Suspense></ClientOnly>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass" className="p-5 space-y-2">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-fit">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Shares & ASX 200</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            A share is a piece of real business ownership. Over long periods, share markets outperform cash savings.
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2">
          <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 w-fit">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">ETFs & Diversification</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Exchange Traded Funds let you buy hundreds of top companies in one trade to spread risk safely.
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 w-fit">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Crypto Hype Warning</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Crypto is high-risk and speculative with no earnings. Never gamble money you can't afford to lose!
          </p>
        </Card>
      </div>

      {/* Accordion Topics (lazy-loaded) */}
      <ClientOnly><Suspense fallback={SECTION_FALLBACK}>
        <InvestingTopics />
      </Suspense></ClientOnly>

      <ModulePrevNext currentId="investing-shares" />

      {/* Web Sources & Learning Hub */}
      <Card variant="glass" className="p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <GraduationCap className="w-5 h-5 text-emerald-500" />
          <h2 className="text-xl font-bold text-foreground">Learn More — Official Sources & Guides</h2>
          <ExternalLink className="w-4 h-4 text-muted-foreground" />
        </div>
        <p className="text-xs text-muted-foreground">
          Curated official resources for first-time investors: moomoo Australia, the ASX, Moneysmart (ASIC) and the
          major ETF issuers. Always check the latest PDS and ATO rules before investing.
        </p>
        <div className="flex flex-wrap gap-2.5">
          {INVESTING_WEB_SOURCES.map((link, i) => (
            <WebReferenceLink key={i} link={link} />
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          Based on 2026-27 data. This module is for education only and is not financial advice — do your own research
          before investing.
        </p>
      </Card>
      <PrintShareFAB />
    </div>
  );
}
