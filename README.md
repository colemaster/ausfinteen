# Australian Personal Finance Tools

> Free, open-source, privacy-first suite of Australian personal finance tools.

[![Build](https://github.com/colemaster/ausfinteen/actions/workflows/deploy.yml/badge.svg)](https://github.com/colemaster/ausfinteen/actions/workflows/deploy.yml)
![Based on 2026-27 ATO rates](https://img.shields.io/badge/ATO%20rates-2026--27-blue)
![License: MIT](https://img.shields.io/badge/License-MIT-green)
![No tracking](https://img.shields.io/badge/privacy-no%20tracking-brightgreen)

---

## What is this?

Australian Personal Finance Tools is a collection of calculators built specifically for **Australian** workers and investors. All calculations run entirely in your browser — no sign-up, no data collection, no backend.

Most open-source finance tools are US-centric. This tool uses:
- **2026-27 ATO tax brackets** (15% second bracket, effective $22,866 tax-free threshold with LITO; 2027-28 14% previewed)
- **Australian super rules** (12% SG, Payday Super from 1 July 2026, $32.5k concessional cap, $2.1M TBC, preservation age 60)
- **RBA cash rate benchmark** (4.85% p.a., held 8 December 2026) and updated youth HISA comparison tables (up to 6.25% p.a.)
- **Fair Work `[2026] FWCFB 75` junior wage reforms** (phase 1 active from 1 December 2026)
- **State-specific stamp duty** (all 8 Australian states & territories)
- **APRA serviceability buffer** (3% above mortgage rate)
- **Australian CGT discount** (50% for individuals, 33.33% super)

---

## Calculators

| Calculator | Description |
|---|---|
| **Offset vs Debt Recycling** | Compare parking cash in your mortgage offset vs investing via debt recycling |
| **Direct Investing vs DR** | Unlevered investing vs debt recycling — find your breakeven ETF return |
| **Tax Savings Guide** | Super salary sacrifice, DR tax deductions, negative gearing, tax bracket visualiser |
| **House Affordability** | Borrowing capacity, stamp duty by state, LMI, and true monthly ownership cost |
| **FIRE Suite** | Classic, Coast, Barista, Lean/Fat FIRE + Australian Super Bridge calculator |
| **Investment Comparison** | Compare up to 4 scenarios with different tax treatments and fees |
| **Savings Rate Impact** | How your savings rate drives your years to financial independence |
| **Property Research Tool** | 130-point investment property checklist with suburb + location + property scoring |

---

## Tech Stack

- **Framework:** [Astro 7](https://astro.build) (Static Site Generation + React 19 Islands Architecture + View Transitions)
- **UI & Components:** React 19 + TypeScript 7 (Strict Mode) + Lucide React
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` inline tokens, OKLCH high-gamut color space, Glassmorphism, Container Queries)
- **Routing & Navigation:** Astro Client Router (`<ClientRouter />`) with seamless View Transitions & Speculation Rules instant prefetching
- **Charts & Data Viz:** Recharts 3 (Adaptive dark/light theme curves & statutory band overlays)
- **Sound Design:** Zero-dependency Procedural Web Audio UI Synthesizer
- **Search:** Fuzzy Search (Fuse.js) + Command Palette (Cmd+K)
- **Testing:** Vitest 5 + jsdom (1,051 financial engine, data, UI & workflow tests)
- **Mobile:** Native offline-capable Android WebView app (`android/`, `compileSdk 37.2`, `targetSdk 37`, AGP 9.5, Gradle 9.9)
- **Hosting:** Static Edge Hosting (GitHub Pages / Vercel / Cloudflare Pages) with automatic sitemap generation (`@astrojs/sitemap`)

---

## Local Development

```bash
# Install dependencies
npm install

# Start Astro development server (http://localhost:4321)
npm run dev

# Run Vitest test suite (1,051 tests across 59 suites)
npm test

# Production build (Static Site Generation)
npm run build

# Preview static production build locally
npm run preview
```

**Requirements:** Node 26+ (LTS, see `.nvmrc`)

---

## Project Structure

```
src/
├── data/           # Australian financial constants (tax, super, stamp duty, HELP)
├── utils/          # Shared math (monthlyRepayment, futureValue, etc.) + formatters
├── hooks/          # useTheme (URL param), useUrlParams (state sync)
├── components/     # Shared UI: SliderControl, StatCard, Tabs, Navbar, Disclaimer, etc.
├── pages/          # Landing page
└── calculators/    # One directory per calculator: engine.ts, engine.test.ts, UI.tsx
```

---

## Australian Financial Data

All rates are sourced from ATO and stored in `src/data/`. **Never hardcoded in engines.**

- `tax-brackets.ts` — 2026-27 income tax brackets (plus 2027-28 preview) + Medicare levy & MLS
- `super-rules.ts` — 12% SG, Payday Super, $32.5k concessional cap, Division 293/296, carry-forward
- `stamp-duty-tables.ts` — all 8 Australian states & territories (general & FHB concessions)
- `constants.ts` — 2026-27 HELP marginal repayment thresholds, CGT discount rates, RBA cash rate (4.85%)

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

To update tax tables for a new financial year, edit `src/data/` and update the `CURRENT_TAX_YEAR` constant in `src/data/constants.ts`.

---

## Disclaimer

**This is NOT financial advice.** This is an educational tool only. All calculations are estimates based on 2026-27 ATO rates (verified 19 December 2026) and may not reflect your personal circumstances. Always consult a licensed Australian financial adviser (AFS licence holder) before acting.

---

## Licence

MIT — see [LICENSE](./LICENSE).
