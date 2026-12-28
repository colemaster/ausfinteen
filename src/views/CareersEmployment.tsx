import { lazy, Suspense, useEffect } from 'react';
import { ClientOnly } from '@/components/shared/ClientOnly';
import { useSearchParams } from '@/lib/router';
import { ModulePrevNext } from '@/components/shared/ModulePrevNext';
import { PayslipAnalyzer } from '@/calculators/teen-job/PayslipAnalyzer';
import { Briefcase, FileText, ShieldAlert, MessageSquare, Award, BookOpen, Clock, Compass } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useTeenProfile } from '@/context/TeenProfileContext';
import { PrintShareFAB } from '@/components/shared/PrintShareFAB';

const FifteenYearOldRoadmap = lazy(() =>
  import('@/components/teen/FifteenYearOldRoadmap').then((m) => ({ default: m.FifteenYearOldRoadmap })),
);
const PenaltyShiftCalculatorWidget = lazy(() =>
  import('@/components/career/PenaltyShiftCalculatorWidget').then((m) => ({ default: m.PenaltyShiftCalculatorWidget })),
);
const GovernmentFormsVault = lazy(() =>
  import('@/components/career/GovernmentFormsVault').then((m) => ({ default: m.GovernmentFormsVault })),
);
const WorkplaceRightsGuide = lazy(() =>
  import('@/components/career/WorkplaceRightsGuide').then((m) => ({ default: m.WorkplaceRightsGuide })),
);
const WorkplaceScriptGenerator = lazy(() =>
  import('@/components/career/WorkplaceScriptGenerator').then((m) => ({ default: m.WorkplaceScriptGenerator })),
);
const TeenResumeBuilder = lazy(() =>
  import('@/components/career/TeenResumeBuilder').then((m) => ({ default: m.TeenResumeBuilder })),
);
const CareersTopicsTab = lazy(() =>
  Promise.all([
    import('@/data/modules/careers-employment'),
    import('@/components/shared/TopicGuideAccordion'),
  ]).then(([dataMod, accMod]) => ({
    default: () => (
      <accMod.TopicGuideAccordion
        title="First Job & Work Rights Knowledge Base"
        topics={dataMod.careersEmploymentModule.topics}
      />
    ),
  })),
);

const TAB_FALLBACK = <div className="h-48 rounded-2xl bg-card/50 border border-border/50 animate-pulse" aria-hidden="true" />;

const TABS = [
  { id: 'roadmap', label: '15yo Roadmap', icon: Compass },
  { id: 'calc', label: 'Payslip & Junior Pay', icon: Briefcase },
  { id: 'penalty', label: 'Penalty Rate Simulator', icon: Clock },
  { id: 'forms', label: 'Official Forms Vault', icon: FileText },
  { id: 'rights', label: 'Workplace Rights & WHS', icon: ShieldAlert },
  { id: 'scripts', label: 'Barefoot & Workplace Scripts', icon: MessageSquare },
  { id: 'resume', label: 'Resume & Interview Prep', icon: Award },
  { id: 'topics', label: '30+ Q&A Topic Library', icon: BookOpen },
] as const;

type TabId = (typeof TABS)[number]['id'];

function readTab(searchParams: URLSearchParams): TabId {
  const raw = searchParams.get('tab');
  if (raw === 'first-job' || raw === 'calculators') return 'calc';
  if (TABS.some(t => t.id === raw)) return raw as TabId;
  // Deep links like ?topic=ce-7 must land on the Q&A accordion tab
  if (searchParams.has('topic')) return 'topics';
  return 'calc';
}

export function CareersEmployment() {
  usePageTitle('Careers & Employment · First Job Pay');
  const { applyAgePreset } = useTeenProfile();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = readTab(searchParams);

  useEffect(() => {
    const rawAge = Number(searchParams.get('preset') ?? searchParams.get('age'));
    if (Number.isInteger(rawAge) && rawAge >= 14 && rawAge <= 19) {
      applyAgePreset(rawAge);
    }
  }, [searchParams, applyAgePreset]);

  const setActiveTab = (id: TabId) => {
    setSearchParams(
      prev => {
        const cp = new URLSearchParams(prev);
        cp.delete('topic');
        if (id === 'calc') cp.delete('tab');
        else cp.set('tab', id);
        return cp;
      },
      { replace: true },
    );
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Hero Banner with Floating Popmart Graphic */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-500/20 via-indigo-500/10 to-primary/20 p-6 sm:p-10 border border-blue-500/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-4xl" aria-hidden="true">💼</span>
              <Badge variant="default" className="text-xs font-bold uppercase tracking-wider">
                Module 2 • First Job & Career Super-Module
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Careers & Employment
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Everything you need for your first Australian job: Junior Award pay rates, Saturday/Sunday penalty rates, ATO TFN & Super forms, unpaid trial shift rules, Barefoot Investor paycheck automation, and workplace conversation scripts!
              <br/><br/>
              <strong>💡 2026 First Job Tips:</strong> Find jobs on Seek.com.au, Indeed, Jora, local community boards, or by dropping resumes in-store. School-based apprenticeships and traineeships are available from Year 10 (age 15). For the gig economy, note that Airtasker requires 18+, but tutoring platforms may accept 16+.
            </p>
          </div>

          <div className="md:col-span-4 hidden md:flex justify-center">
            <div className="float-slow relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 blur-md opacity-40 group-hover:opacity-70 transition duration-500" />
              <SmartImage
                src="/assets/graphics/popmart_job.jpg"
                alt="First Job 3D Popmart Vinyl Figure"
                className="relative w-36 h-36 rounded-2xl object-cover border-2 border-primary/40 shadow-xl"
                loading="lazy"
                width={144}
                height={144}
              />
            </div>
          </div>
        </div>

        {/* 8 Sub-Tabs Navigation Bar — CSS pill, no layout-animation runtime */}
        <div className="mt-6 pt-4 border-t border-blue-500/20 flex flex-wrap gap-2 sticky top-16 z-20 backdrop-blur-xl bg-card/85 p-2 rounded-2xl shadow-sm border border-border/60" role="tablist" aria-label="Careers & Employment sections">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground font-extrabold shadow-md'
                    : 'bg-card/80 hover:bg-card border border-border text-foreground'
                }`}
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content — default tab eager, secondary tabs lazy-loaded on demand. */}
      <div key={activeTab} className="animate-fade-in space-y-6">
        {activeTab === 'calc' && <PayslipAnalyzer />}
        {activeTab !== 'calc' && (
          <ClientOnly><Suspense fallback={TAB_FALLBACK}>
            {activeTab === 'roadmap' && <FifteenYearOldRoadmap />}
            {activeTab === 'penalty' && <PenaltyShiftCalculatorWidget />}
            {activeTab === 'forms' && <GovernmentFormsVault />}
            {activeTab === 'rights' && <WorkplaceRightsGuide />}
            {activeTab === 'scripts' && <WorkplaceScriptGenerator />}
            {activeTab === 'resume' && <TeenResumeBuilder />}
            {activeTab === 'topics' && <CareersTopicsTab />}
          </Suspense></ClientOnly>
        )}
      </div>

      <PrintShareFAB />
      <ModulePrevNext currentId="careers-employment" />
    </div>
  );
}
