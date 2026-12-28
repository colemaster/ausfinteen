import { lazy, Suspense } from 'react';
import { ClientOnly } from '@/components/shared/ClientOnly';
import { TeenSuperCalculator } from '@/calculators/teen-super/TeenSuperCalculator';
import { ModulePrevNext } from '@/components/shared/ModulePrevNext';
import { PrintShareFAB } from '@/components/shared/PrintShareFAB';
import { Star, ShieldAlert, Award } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { usePageTitle } from '@/hooks/usePageTitle';

const SuperRetirementTopics = lazy(() =>
  Promise.all([
    import('@/data/modules/super-retirement'),
    import('@/components/shared/TopicGuideAccordion'),
  ]).then(([dataMod, accMod]) => ({
    default: () => (
      <accMod.TopicGuideAccordion
        topics={dataMod.superRetirementModule.topics}
        title="What Will I Learn in Super & Retirement?"
      />
    ),
  })),
);
const FALLBACK = <div className="h-40 rounded-2xl bg-card/50 border border-border/50 animate-pulse" aria-hidden="true" />;

export function SuperRetirement() {
  usePageTitle('Super & Retirement');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-primary/20 p-6 sm:p-10 border border-amber-500/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-4xl" aria-hidden="true">⭐️</span>
              <Badge variant="warning" className="text-xs font-bold uppercase tracking-wider">
                Module 3 • Superannuation Guide
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Super & Retirement
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Master Australia's 12.0% Super Guarantee, find and consolidate lost super via myGov, understand Payday Super, and harness 44-year compound growth in low-cost indexed funds.
            </p>
          </div>
          <div className="md:col-span-4 hidden md:flex justify-center">
            <div className="float-slow relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 blur-md opacity-40 group-hover:opacity-70 transition duration-500" />
              <SmartImage
                src="/assets/graphics/popmart_super.jpg"
                alt="12% Super Guarantee Astronaut 3D Popmart Toy"
                className="relative w-36 h-36 rounded-2xl object-cover border-2 border-amber-500/40 shadow-xl"
                loading="lazy"
                width={144}
                height={144}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tool */}
      <TeenSuperCalculator />

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 w-fit">
            <Star className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">12% Employer Super</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your employer pays 12% on top of your wage into your super fund to invest for your future.
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 w-fit">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Under 18 30-Hour Rule</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Under 18 workers receive super in any calendar week where they work MORE than 30 hours.
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-fit">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Super Stapling</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your super fund stays stapled to you when changing jobs—stopping multiple account fees!
          </p>
        </Card>
      </div>

      {/* Accordion Topics */}
      <div className="calculator-section">
        <ClientOnly><Suspense fallback={FALLBACK}>
        <SuperRetirementTopics />
      </Suspense></ClientOnly>
      </div>

      <ModulePrevNext currentId="super-retirement" />
      <PrintShareFAB />
    </div>
  );
}
