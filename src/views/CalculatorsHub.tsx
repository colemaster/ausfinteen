import { Link } from '@/lib/router';
import {
  GraduationCap,
  Coins,
  Zap,
  FileText,
  ShieldAlert,
  TrendingUp,
  CreditCard,
  Building,
  PiggyBank,
  Sparkles,
  ArrowRight,
  Search,
  Home,
  MapPin,
} from 'lucide-react';
import { soundLazy as sound } from '@/lib/sound-lazy';
import { prefetchRoute } from '@/utils/prefetch';
import { PrintShareFAB } from '@/components/shared/PrintShareFAB';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useUrlParams } from '@/hooks/useUrlParams';

interface CalcCard {
  id: string;
  title: string;
  category: 'tax_super' | 'property' | 'investing' | 'debt_budget' | 'stress';
  badge: string;
  badgeColor: string;
  description: string;
  route: string;
  icon: typeof GraduationCap;
  stats: string;
}

const CALCULATORS_LIST: CalcCard[] = [
  {
    id: 'hecs-payoff',
    title: 'HECS-HELP Payoff vs Investing Simulator',
    category: 'tax_super',
    badge: '2026-27 Marginal System',
    badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    description: 'Model $69.5k ($69,528) marginal repayment threshold, min(CPI, WPI) indexation cap, offset & ASX ETF wealth comparison, and APRA borrowing hit.',
    route: '/hecs-payoff',
    icon: GraduationCap,
    stats: 'Marginal $69.5k cap • min(CPI, WPI)',
  },
  {
    id: 'super-drawdown',
    title: 'Super Drawdown & Age Pension Optimizer',
    category: 'tax_super',
    badge: 'Schedule 7 SISR',
    badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    description: 'Calculate 0% ECPI tax-free pension drawdowns, deeming rates (1.75%/3.75%), and Centrelink Age Pension dual means test.',
    route: '/super-drawdown',
    icon: Coins,
    stats: '4%-14% drawdowns • Dual means test',
  },
  {
    id: 'ev-novated-lease',
    title: 'EV Novated Lease vs Cash vs Car Loan',
    category: 'tax_super',
    badge: '100% FBT Exempt',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    description: 'Treasury Electric Car Discount (FBTAA s 8A), $6,334 max GST credit, ATO PCG 2024/2 home charging (5.47c/km), and 5-year TCO.',
    route: '/ev-novated-lease',
    icon: Zap,
    stats: 'Under $91,661 LCT • 100% pre-tax',
  },
  {
    id: 'cgt-engine',
    title: 'Capital Gains Tax & 6-Year Rule Engine',
    category: 'property',
    badge: 'ITAA 1997 Div 115',
    badgeColor: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/30',
    description: 'Calculate 50% CGT discount, s 102-5 loss ordering, s 118-145 6-year main residence absence rule, and Div 43 clawback.',
    route: '/cgt-engine',
    icon: FileText,
    stats: '50% discount • 6-year absence rule',
  },
  {
    id: 'financial-stress-test',
    title: 'Emergency Runway & Stress Tester',
    category: 'stress',
    badge: 'APRA +300 bps Shock',
    badgeColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30',
    description: 'Simulate JobSeeker LAWP 13-week waiting period, APRA +300 bps rate shock, and HISA vs Offset pre-tax yield arbitrage.',
    route: '/financial-stress-test',
    icon: ShieldAlert,
    stats: '100-pt Health Score • Yield arbitrage',
  },
  {
    id: 'teen-tax',
    title: 'Tax Guide & $18,200 Threshold',
    category: 'tax_super',
    badge: 'Stage 3 Rates',
    badgeColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30',
    description: 'Calculate net take-home pay, PAYG withholding, Medicare levy shade-in thresholds ($28,011), and LITO offsets.',
    route: '/tax-guide',
    icon: Building,
    stats: '$18.2k tax-free • $28.0k Medicare',
  },
  {
    id: 'investing-shares',
    title: 'Compound Growth & ASX ETF Centre',
    category: 'investing',
    badge: 'ASX Top 10 ETFs',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    description: 'Explore VAS, VGS, IVV, A200, MER fee drag over 30 years, and dividend reinvestment plan (DRP) compounding.',
    route: '/investing-shares',
    icon: TrendingUp,
    stats: '0.04% - 0.07% MER • DRP compounding',
  },
  {
    id: 'fire',
    title: 'FIRE Calculator Suite & Super Bridge Simulator',
    category: 'investing',
    badge: 'Lean / Standard / Barista',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    description: 'Calculate your FIRE number (25x expenses), Barista & Coast FIRE targets, and super bridge drawdown bridging between age 40 and 60.',
    route: '/fire',
    icon: TrendingUp,
    stats: '25x FIRE rule • Super bridge modeling',
  },
  {
    id: 'car-driving',
    title: 'First Car TCO & EV vs Petrol Calculator',
    category: 'debt_budget',
    badge: 'All 8 States Duty',
    badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    description: 'Calculate 2-year total cost of ownership including QLD PrepL licence fees, comprehensive insurance, rego, and fuel cycles.',
    route: '/car-driving',
    icon: CreditCard,
    stats: 'Rego + CTP + Insurance • Petrol cycles',
  },
  {
    id: 'teen-budgeting',
    title: 'Barefoot 3-Bucket & 50/30/20 Budgeting',
    category: 'debt_budget',
    badge: 'Barefoot System',
    badgeColor: 'bg-primary/10 text-primary border-primary/30',
    description: 'Automate your paycheck into Blow (60%), Mojo (20% safety net), and Grow (20% wealth goal) sub-accounts.',
    route: '/teen-budgeting',
    icon: PiggyBank,
    stats: '50/30/20 • Mojo emergency buffer',
  },
  {
    id: 'careers-employment',
    title: 'First Job Payslip & Penalty Rate Simulator',
    category: 'tax_super',
    badge: 'Fair Work 2026',
    badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
    description: 'Calculate junior award wages, 25% casual loading, 3-hour minimum shifts, Saturday/Sunday penalties, and meal allowances.',
    route: '/careers-employment',
    icon: Coins,
    stats: '40% junior rate • 3hr min shifts',
  },
  {
    id: 'interest-products',
    title: '5.5%+ Youth HISA & Bonus Interest Finder',
    category: 'investing',
    badge: 'APRA $250k Protected',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    description: 'Compare top Australian high-interest youth savings accounts (5.5%–6.25% p.a.) and verify monthly deposit bonus conditions.',
    route: '/interest-products',
    icon: TrendingUp,
    stats: '5.5%-6.25% p.a. • $250k FCS guarantee',
  },
  {
    id: 'spending-saving',
    title: 'Student Discount & Subscription Optimizer',
    category: 'debt_budget',
    badge: '50c Fares & Tech Deals',
    badgeColor: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30',
    description: 'Calculate your annual savings from 50c public transport fares, SIM-only MVNO plans ($15–$25/mo), and Apple/Spotify student discounts.',
    route: '/spending-saving',
    icon: Sparkles,
    stats: '$1,800+/yr average teen savings',
  },
  {
    id: 'direct-vs-dr',
    title: 'Direct Investing vs Debt Recycling Simulator',
    category: 'investing',
    badge: 'Tax Arbitrage',
    badgeColor: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/30',
    description: 'Compare investing surplus cash directly into ETFs vs cycling equity through your home loan to generate tax-deductible investment interest.',
    route: '/direct-vs-debt-recycling',
    icon: TrendingUp,
    stats: 'Post-CGT net wealth • 30-yr projection',
  },
  {
    id: 'offset-vs-dr',
    title: 'Mortgage Offset vs Debt Recycling Engine',
    category: 'property',
    badge: 'Offset vs DR',
    badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    description: 'Model 30-year net wealth, interest saved, franking credits, and tax deductions between parking cash in offset vs debt recycling into ASX ETFs.',
    route: '/offset-vs-debt-recycling',
    icon: Home,
    stats: 'Franking + negative gearing • Post-CGT',
  },
  {
    id: 'house-affordability',
    title: 'House Affordability & Stamp Duty Calculator',
    category: 'property',
    badge: 'All 8 States & FHB',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    description: 'Calculate stamp duty, First Home Buyer concessions, LMI tiers, APRA +3% serviceability stress test, and 30-year P&I vs IO repayments.',
    route: '/house-affordability',
    icon: Home,
    stats: '8 State stamp duty • APRA +3% buffer',
  },
  {
    id: 'property-research',
    title: '120-Point Investment Property Checklist',
    category: 'property',
    badge: '3-Layer Scoring',
    badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    description: 'Score suburbs, intra-suburb location, and physical property attributes across 24 criteria with flood/bushfire deal-breaker checks and gross/net yield.',
    route: '/property-research',
    icon: Building,
    stats: '120-pt matrix • Suburb yield calculator',
  },
  {
    id: 'investment-compare',
    title: 'Multi-Scenario Investment & Fee Drag Comparator',
    category: 'investing',
    badge: 'Up to 4 Portfolios',
    badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    description: 'Compare up to 4 investment scenarios side-by-side with inflation-adjusted real purchasing power and management fee (MER) drag analysis.',
    route: '/investment-compare',
    icon: TrendingUp,
    stats: 'Real vs Nominal • MER fee drag',
  },
  {
    id: 'savings-rate',
    title: 'Savings Rate & Time-to-FIRE Optimizer',
    category: 'debt_budget',
    badge: '4% Rule Curve',
    badgeColor: 'bg-primary/10 text-primary border-primary/30',
    description: 'Discover how increasing your savings rate by +5% or +10% slashes years off your financial independence timeline.',
    route: '/savings-rate',
    icon: PiggyBank,
    stats: 'Savings rate curve • Years saved',
  },
  {
    id: 'tax-savings',
    title: 'Australian Tax Savings & Deductions Suite',
    category: 'tax_super',
    badge: 'Super / DR / Neg Gearing',
    badgeColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30',
    description: 'Model concessional super salary sacrifice ($32,500 cap & Div 293), debt recycling tax deductions, negative gearing, and Stage 3 tax brackets.',
    route: '/tax-savings',
    icon: Coins,
    stats: '$32.5k super cap • Div 293 & HELP',
  },
  {
    id: 'dealing-with-debt',
    title: 'BNPL Debt Trap & Credit Score Visualizer',
    category: 'debt_budget',
    badge: '2026 BNPL Reforms',
    badgeColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30',
    description: 'Calculate the true effective APR of Buy Now Pay Later late fees compared to compounding ETFs and see APRA mortgage capacity reductions.',
    route: '/dealing-with-debt',
    icon: CreditCard,
    stats: 'Effective APR • Credit score impact',
  },
  {
    id: 'super-retirement',
    title: 'Teen & Young Worker Super Compounding Simulator',
    category: 'tax_super',
    badge: '12% SG + FHSS',
    badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    description: 'Simulate 12% Super Guarantee compounding from your first job to age 60, Government Co-Contribution, and First Home Super Saver ($50k cap).',
    route: '/super-retirement',
    icon: Coins,
    stats: '12% SG • $50k FHSS home deposit',
  },
  {
    id: 'brisbane-qld',
    title: 'Brisbane Living Budget & University HECS Explorer',
    category: 'debt_budget',
    badge: 'SEQ 50c Transit',
    badgeColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30',
    description: 'Plan weekly sharehouse rent, 50c Translink commutes, SSAF fees, and compare UQ, QUT, Griffith, UniSC, UniSQ, ACU & Fee-Free TAFE.',
    route: '/brisbane-qld',
    icon: MapPin,
    stats: '50c Translink • 7 SEQ Universities',
  },
];

export function CalculatorsHub() {
  usePageTitle('Financial Modeling & Calculator Suite');
  const [{ category: activeCategory, q: searchQuery }, setParams] = useUrlParams<{ category: string; q: string }>({
    category: 'all',
    q: '',
  });

  const filtered = CALCULATORS_LIST.filter(c => {
    const matchesCat = activeCategory === 'all' || c.category === activeCategory;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.badge.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 via-violet-500/5 to-card border border-border shadow-sm space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          Australian Personal Finance Engine Suite (2024–2027)
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Financial Modeling & Calculator Suite
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          High-precision, statutory-compliant calculators for Australian taxes, superannuation, HECS debt, EV novated leasing, property stamp duty, capital gains, and emergency stress testing.
        </p>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search calculators (e.g. HECS, FBT, CGT, Age Pension, Offset)..."
              value={searchQuery}
              onChange={e => setParams({ q: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'All Tools' },
              { id: 'tax_super', label: 'Tax & Super' },
              { id: 'property', label: 'Property & CGT' },
              { id: 'investing', label: 'Investing' },
              { id: 'debt_budget', label: 'Budget, Cars & Debt' },
              { id: 'stress', label: 'Runway & Health' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playClick();
                  setParams({ category: tab.id });
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  activeCategory === tab.id
                    ? 'bg-primary text-white shadow-xs'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="p-10 rounded-3xl bg-card border border-border text-center space-y-3">
          <p className="text-sm font-bold text-foreground">No calculators match your search</p>
          <p className="text-xs text-muted-foreground">Try a different keyword or reset the category filters.</p>
          <button
            type="button"
            onClick={() => setParams({ category: 'all', q: '' })}
            className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-all"
          >
            Reset filters
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(card => {
          const Icon = card.icon;
          return (
            <Link
              key={card.id}
              to={card.route}
              onMouseEnter={() => prefetchRoute(card.route)}
              onClick={() => sound.playClick()}
              className="group p-6 rounded-3xl bg-card border border-border hover:border-primary/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${card.badgeColor}`}>
                    {card.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <span className="text-[10px] font-mono text-foreground/80">{card.stats}</span>
                <span className="flex items-center gap-1 text-primary group-hover:translate-x-1 transition-transform">
                  Launch <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      )}

      <PrintShareFAB />
    </div>
  );
}
