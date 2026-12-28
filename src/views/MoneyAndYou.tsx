import { lazy, Suspense } from 'react';
import { ClientOnly } from '@/components/shared/ClientOnly';
import { MoneyMindsetQuiz } from '@/components/shared/MoneyMindsetQuiz';
import { ModulePrevNext } from '@/components/shared/ModulePrevNext';
import { PrintShareFAB } from '@/components/shared/PrintShareFAB';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { usePageTitle } from '@/hooks/usePageTitle';

const FifteenYearOldRoadmap = lazy(() =>
  import('@/components/teen/FifteenYearOldRoadmap').then((m) => ({ default: m.FifteenYearOldRoadmap })),
);
const MoneyAndYouTopics = lazy(() =>
  Promise.all([
    import('@/data/modules/money-and-you'),
    import('@/components/shared/TopicGuideAccordion'),
  ]).then(([dataMod, accMod]) => ({
    default: () => (
      <accMod.TopicGuideAccordion
        topics={dataMod.moneyAndYouModule.topics}
        title="Money & You Q&A Library"
      />
    ),
  })),
);
const FALLBACK = <div className="h-40 rounded-2xl bg-card/50 border border-border/50 animate-pulse" aria-hidden="true" />;

export function MoneyAndYou() {
  usePageTitle('Money & You · Mindset & Identity');

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500/20 via-orange-500/10 to-primary/20 p-6 sm:p-10 border border-amber-500/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-4xl" aria-hidden="true">🤠</span>
              <Badge variant="warning" className="text-xs font-bold uppercase tracking-wider">
                Module 1 • Money Psychology & Identity
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Money & You
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Master your money mindset, defeat Gen Z doom spending, evaluate finfluencers under ASIC INFO 269, crush peer pressure with proven scripts, and protect your mental health with an emergency Mojo buffer.
            </p>
          </div>
          <div className="md:col-span-4 hidden md:flex justify-center">
            <SmartImage
              src="/assets/graphics/popmart_mascot.jpg"
              alt="Issy Koala Star Mascot 3D Popmart Toy"
              className="w-36 h-36 rounded-2xl object-cover border-2 border-amber-500/30 shadow-xl hover:scale-105 transition-transform duration-300"
              loading="lazy"
              width={144}
              height={144}
            />
          </div>
        </div>
      </div>

      <ClientOnly><Suspense fallback={FALLBACK}>
        <FifteenYearOldRoadmap />
      </Suspense></ClientOnly>

      <MoneyMindsetQuiz />

      <div className="calculator-section">
        <ClientOnly><Suspense fallback={FALLBACK}>
          <MoneyAndYouTopics />
        </Suspense></ClientOnly>
      </div>

      <ModulePrevNext currentId="money-and-you" />
      <PrintShareFAB />
    </div>
  );
}
