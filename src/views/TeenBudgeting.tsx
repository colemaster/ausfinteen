import { lazy, Suspense, useEffect } from 'react';
import { ClientOnly } from '@/components/shared/ClientOnly';
import { FirstPaycheckSplitter } from '@/calculators/teen-budget/FirstPaycheckSplitter';
import { ModulePrevNext } from '@/components/shared/ModulePrevNext';
import { PrintShareFAB } from '@/components/shared/PrintShareFAB';
import { Wallet, PieChart, Layers, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useSearchParams } from '@/lib/router';
import { useTeenProfile } from '@/context/TeenProfileContext';

const SavingsGoalsPlanner = lazy(() =>
  import('@/components/teen/SavingsGoalsPlanner').then((m) => ({ default: m.SavingsGoalsPlanner })),
);
const TeenBudgetingTopics = lazy(() =>
  Promise.all([
    import('@/data/modules/teen-budgeting'),
    import('@/components/shared/TopicGuideAccordion'),
  ]).then(([dataMod, accMod]) => ({
    default: () => (
      <accMod.TopicGuideAccordion
        topics={dataMod.teenBudgetingModule.topics}
        title="What Will I Learn in Budgeting & Paychecks?"
      />
    ),
  })),
);
const FALLBACK = <div className="h-40 rounded-2xl bg-card/50 border border-border/50 animate-pulse" aria-hidden="true" />;

export function TeenBudgeting() {
  usePageTitle('Teen Budgeting · 50/30/20 Paycheck Plan');
  const [searchParams] = useSearchParams();
  const { applyAgePreset } = useTeenProfile();

  useEffect(() => {
    const rawAge = Number(searchParams.get('preset') ?? searchParams.get('age'));
    if (Number.isInteger(rawAge) && rawAge >= 14 && rawAge <= 19) {
      applyAgePreset(rawAge);
    }
  }, [searchParams, applyAgePreset]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-500/20 via-pink-500/10 to-primary/20 p-6 sm:p-10 border border-purple-500/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-4xl" aria-hidden="true">💵</span>
              <Badge variant="default" className="text-xs font-bold uppercase tracking-wider">
                Module 5 • Paycheck & Budgeting
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Budgeting & Paychecks
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Master your first casual paychecks with the Barefoot 3-bucket system, Inverted 50/30/20 rules, automated Pay Yourself First transfers, digital pocket money apps, cost-of-living hacks, and sinking funds for school formals, phones, and first cars.
            </p>
          </div>
          <div className="md:col-span-4 hidden md:flex justify-center">
            <div className="float-slow relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 blur-md opacity-40 group-hover:opacity-70 transition duration-500" />
              <SmartImage
                src="/assets/graphics/popmart_budget.jpg"
                alt="Barefoot 3-Bucket Budget 3D Popmart Toy"
                className="relative w-36 h-36 rounded-2xl object-cover border-2 border-purple-500/40 shadow-xl"
                loading="lazy"
                width={144}
                height={144}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Tool */}
      <FirstPaycheckSplitter />

      {/* Interactive Teen Savings Goals & Sinking Funds Planner */}
      <ClientOnly><Suspense fallback={FALLBACK}>
        <SavingsGoalsPlanner />
      </Suspense></ClientOnly>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 w-fit">
            <PieChart className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Inverted 50/30/20</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            50% Future/Save, 30% Fun/Wants, 20% Needs/Admin. Zero rent at home is your superpower!
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 w-fit">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Barefoot 3 Buckets</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Blow (60%), Mojo ($500 safety cushion), and Grow (20% for first car or index ETFs at 18).
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 w-fit">
            <Wallet className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Pay Yourself First</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Automate transfers the second pay deposits. Defeat Parkinson&apos;s Law without willpower!
          </p>
        </Card>

        <Card variant="glass" className="p-5 space-y-2 hover:border-primary/40 hover:shadow-md">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-fit">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-foreground">Sinking Funds & Formals</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Smooth out $800–$1,000 milestones (formals, car rego, tech) at $20/wk with zero stress.
          </p>
        </Card>
      </div>

      {/* Accordion Topics */}
      <div className="calculator-section">
        <ClientOnly><Suspense fallback={FALLBACK}>
          <TeenBudgetingTopics />
        </Suspense></ClientOnly>
      </div>

      <ModulePrevNext currentId="teen-budgeting" />
      <PrintShareFAB />
    </div>
  );
}
