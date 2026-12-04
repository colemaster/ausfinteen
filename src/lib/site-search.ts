import Fuse from 'fuse.js';
import { MANDY_MODULES, type TopicGuide } from '@/data/mandy-topics';
import { OFFICIAL_WEB_LINKS } from '@/data/official-web-links';

export type SearchResultType = 'module' | 'topic' | 'tool' | 'weblink';

export interface SearchHit {
  type: SearchResultType;
  id: string;
  title: string;
  subtitle: string;
  emoji?: string;
  route: string;
  topicId?: string;
  matches: { field: 'title' | 'subtitle'; indices: [number, number][] }[];
}

interface SearchDoc {
  type: SearchResultType;
  id: string;
  title: string;
  subtitle: string;
  keywords: string;
  emoji?: string;
  route: string;
  topicId?: string;
}

interface ToolEntry {
  name: string;
  description: string;
  route: string;
}

export const ALL_TOOLS: ToolEntry[] = [
  // 5 High-Demand Next-Gen Australian Calculators
  { name: 'HECS-HELP Payoff vs Investing Simulator', description: '2026-27 marginal HELP system ($69,528 threshold), 2.8% indexation cap, offset & ASX ETF wealth arbitrage, APRA borrowing capacity impact.', route: '/hecs-payoff' },
  { name: 'Super Drawdown & Age Pension Optimizer', description: 'Schedule 7 SISR minimum drawdowns, 0% ECPI tax rate, 20 Sep 2026 deeming rates (1.75%/3.75%), and Centrelink Age Pension Means Test.', route: '/super-drawdown' },
  { name: 'EV Novated Lease vs Cash vs Car Loan', description: 'FBTAA s 8A 100% FBT exemption, FY2026-27 Fuel-Efficient LCT cap ($91,661), $6,334 max GST credit, ATO PCG 2024/2 home charging, TCO.', route: '/ev-novated-lease' },
  { name: 'Capital Gains Tax & 6-Year Rule Engine', description: 'Division 115 50% discount, Section 102-5 loss ordering, Section 118-145 6-year main residence exemption, and Division 43 clawback.', route: '/cgt-engine' },
  { name: 'Emergency Runway & Stress Tester', description: 'HISA vs Offset pre-tax yield arbitrage, JobSeeker LAWP 13-week wait, APRA +300 bps rate shock, and 100-point Financial Health Score.', route: '/financial-stress-test' },

  // 9 Core Australian Wealth, Mortgage, Tax & FIRE Standalone Suites
  { name: 'FIRE Financial Independence Suite', description: 'Classic FIRE, Coast FIRE, Barista FIRE, Lean vs Fat FIRE, and Australian Age-60 Super Bridge planner.', route: '/fire' },
  { name: 'House Affordability & Stamp Duty Calculator', description: 'APRA +3% serviceability buffer, all 8 Australian state/territory stamp duty & FHOG tables, FHBG $0 LMI, and monthly holding costs.', route: '/house-affordability' },
  { name: 'Offset vs Debt Recycling Simulator', description: 'Compare mortgage offset account tax-free interest savings against deductible debt recycling into ASX ETFs.', route: '/offset-vs-debt-recycling' },
  { name: 'Direct Investing vs Debt Recycling', description: 'Unlevered ETF investing vs debt recycling — find your exact breakeven return rate and post-CGT net wealth.', route: '/direct-vs-debt-recycling' },
  { name: 'Tax Savings Strategy Guide', description: 'Super salary sacrifice ($32,500 cap & carry-forward), $1,000 standard deduction, debt recycling tax deductions, negative gearing, and tax brackets.', route: '/tax-savings' },
  { name: 'Investment Scenario Comparator', description: 'Compare up to 4 investment vehicles across individual tax, super (15%), HISA, MER fee drag, and market crash stress tests.', route: '/investment-compare' },
  { name: 'Savings Rate & Years to FI Calculator', description: 'How your savings rate drives years to financial independence, pay-yourself-first compounding, and take-home pay breakdown.', route: '/savings-rate' },
  { name: 'Property Research & Scoring Checklist', description: '120-point investment property due diligence framework across suburb macro, intra-suburb location, and property fundamentals.', route: '/property-research' },
  { name: 'My Financial Portfolio Hub', description: 'Centralised Australian household balance sheet that pre-populates income, mortgage, ETF, and super figures across calculators.', route: '/portfolio' },

  // Teen & Youth Financial Tools
  { name: 'Money Mindset Quiz', description: 'Discover your money personality — Barefoot Builder, Broke Millennial Strategist or Mandy Money Planner.', route: '/money-and-you' },
  { name: 'Teen Tax Calculator', description: 'Estimate PAYG tax, net pay and refund for junior award rates on the $22,866 effective tax-free threshold.', route: '/tax-guide' },
  { name: 'Teen Super Calculator', description: 'See how 12% super, Payday Super, and compound growth build retirement wealth.', route: '/super-retirement' },
  { name: 'First Paycheck Splitter', description: 'Split your first paycheck with the 50/30/20 rule and Barefoot 3-bucket system.', route: '/teen-budgeting' },
  { name: 'Compound Growth Simulator', description: 'Visualise how regular micro-investing compounds over time for your savings goals.', route: '/investing-shares' },
  { name: 'BNPL Debt Trap Visualizer', description: 'Calculate the true cost of Afterpay and Zip monthly & late fees on buy-now-pay-later purchases.', route: '/dealing-with-debt' },
  { name: 'Teen Resume Builder', description: 'Build a professional 1-page teen resume with no prior work experience needed.', route: '/careers-employment?tab=resume' },
  { name: 'STAR Interview Simulator', description: 'Practice answering common first-job interview questions using the STAR method.', route: '/careers-employment?tab=scripts' },
  { name: 'Payslip Analyzer', description: 'Check your payslip for gross pay, PAYG tax, super and 1 Dec 2026 junior step-ups to spot underpayment.', route: '/careers-employment?tab=payslip' },
  { name: 'Penalty Rate Calculator', description: 'Work out weekend and public holiday penalty rates under your Modern Award.', route: '/careers-employment?tab=payslip' },
  { name: 'Workplace Script Generator', description: 'Copy professional scripts for asking for shifts, pay raises, or reporting an underpayment.', route: '/careers-employment?tab=scripts' },
  { name: 'First Car Cost Calculator', description: 'Add up the true cost of owning a first car — rego, CTP, insurance, fuel, servicing, and car loan interest.', route: '/car-driving' },
  { name: 'EV vs Petrol Calculator', description: 'Compare annual running costs of an electric car vs a petrol car in Brisbane & Australia.', route: '/car-driving' },
  { name: 'Brisbane Budget Calculator', description: 'Build a realistic weekly Brisbane student budget with 50c TransLink fares, SSAF caps, and rent.', route: '/brisbane-qld' },
  { name: 'HISA & Banking Finder', description: 'Compare Australian youth high-interest savings accounts (5.0%+), APRA $250k guarantee and bonus interest rules.', route: '/spending-saving' },
];

function topicToDoc(topic: TopicGuide): SearchDoc {
  const module = MANDY_MODULES.find(m => m.id === topic.moduleId);
  const baseRoute = module?.route ?? '/';
  return {
    type: 'topic',
    id: topic.id,
    title: topic.question,
    subtitle: topic.answer,
    keywords: [
      topic.moduleTitle,
      topic.actionStep ?? '',
      topic.webLink?.title ?? '',
      topic.webLink?.description ?? '',
    ].join(' '),
    emoji: module?.emoji,
    route: `${baseRoute}?topic=${topic.id}`,
    topicId: topic.id,
  };
}

const docs: SearchDoc[] = [
  ...MANDY_MODULES.map<SearchDoc>(m => ({
    type: 'module',
    id: m.id,
    title: `${m.emoji} ${m.title}`,
    subtitle: m.description,
    keywords: `${m.title} ${m.topics.length} topics`.toLowerCase(),
    emoji: m.emoji,
    route: m.route,
  })),
  ...MANDY_MODULES.flatMap(m => m.topics.map(topicToDoc)),
  ...ALL_TOOLS.map<SearchDoc>(t => ({
    type: 'tool',
    id: `tool-${t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    title: t.name,
    subtitle: t.description,
    keywords: `${t.name} ${t.description} ${t.route} calculator tool`.toLowerCase(),
    route: t.route,
  })),
  ...Object.entries(OFFICIAL_WEB_LINKS).map<SearchDoc>(([key, link]) => ({
    type: 'weblink',
    id: `link-${key}`,
    title: link.title,
    subtitle: `${link.source} — ${link.description}`,
    keywords: `${link.formCode ?? ''} ${link.source}`.toLowerCase(),
    route: link.url,
  })),
];

let _fuseInstance: Fuse<SearchDoc> | null = null;

function getFuse(): Fuse<SearchDoc> {
  if (!_fuseInstance) {
    _fuseInstance = new Fuse<SearchDoc>(docs, {
      keys: [
        { name: 'title', weight: 0.5 },
        { name: 'keywords', weight: 0.3 },
        { name: 'subtitle', weight: 0.2 },
      ],
      includeMatches: true,
      includeScore: true,
      threshold: 0.2,
      ignoreLocation: true,
      useTokenSearch: true,
      minMatchCharLength: 2,
    });
  }
  return _fuseInstance;
}

if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
  window.requestIdleCallback(() => getFuse());
}

const searchCache = new Map<string, { groups: { type: SearchResultType; label: string; hits: SearchHit[] }[]; total: number }>();
const autocompleteCache = new Map<string, string[]>();

const GROUP_ORDER: SearchResultType[] = ['tool', 'topic', 'module', 'weblink'];
const GROUP_LABELS: Record<SearchResultType, string> = {
  tool: 'Calculators & Financial Engines',
  topic: 'Q&A Guides',
  module: 'Modules',
  weblink: 'Official Web Resources',
};

export function searchSite(query: string, maxPerGroup = 6): { groups: { type: SearchResultType; label: string; hits: SearchHit[] }[]; total: number } {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return { groups: [], total: 0 };
  }

  const cacheKey = `${trimmed.toLowerCase()}::${maxPerGroup}`;
  const cached = searchCache.get(cacheKey);
  if (cached) return cached;

  const results = getFuse().search(trimmed, { limit: 60 });
  const byGroup = new Map<SearchResultType, SearchHit[]>();
  for (const r of results) {
    const type = r.item.type;
    const hit: SearchHit = {
      type,
      id: r.item.id,
      title: r.item.title,
      subtitle: r.item.subtitle,
      emoji: r.item.emoji,
      route: r.item.route,
      topicId: r.item.topicId,
      matches: (r.matches ?? [])
        .filter(m => (m.key === 'title' || m.key === 'subtitle') && m.indices)
        .map(m => ({
          field: m.key as 'title' | 'subtitle',
          indices: m.indices as [number, number][],
        })),
    };
    const arr = byGroup.get(type) ?? [];
    if (arr.length < maxPerGroup) arr.push(hit);
    byGroup.set(type, arr);
  }

  const groups = GROUP_ORDER
    .filter(t => byGroup.has(t))
    .map(type => ({ type, label: GROUP_LABELS[type], hits: byGroup.get(type)! }));

  const total = results.length;
  const out = { groups, total };
  searchCache.set(cacheKey, out);
  return out;
}

export function autocomplete(query: string, limit = 5): string[] {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const cacheKey = `${trimmed.toLowerCase()}::${limit}`;
  const cached = autocompleteCache.get(cacheKey);
  if (cached) return cached;

  const out = getFuse()
    .search(trimmed, { limit })
    .map(r => r.item.title.replace(/^\S+\s/, '').trim())
    .filter((v, i, a) => a.indexOf(v) === i);
  autocompleteCache.set(cacheKey, out);
  return out;
}

export {
  POPULAR_SEARCHES,
  getRecentSearches,
  addRecentSearch,
  clearRecentSearches,
} from './search-storage';
