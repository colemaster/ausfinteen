/**
 * Essential Australian Statutory & Regulatory Web Links (2026-27)
 * Re-exported as a Record for dynamic lookups (site search) and tests.
 * Static callers import named exports directly from narrow domain files under @/data/links/*.
 */
import type { WebLink } from "./links/types";
import * as D0 from "./links/brisbane-qld";
import * as D1 from "./links/cars-driving";
import * as D2 from "./links/debt-consumer";
import * as D3 from "./links/general";
import * as D4 from "./links/investing-banking";
import * as D5 from "./links/tax-super";
import * as D6 from "./links/work-career";

export type { WebLink };

export const STATUTORY_LINKS: Record<string, WebLink> = {
  ...D0,
  ...D1,
  ...D2,
  ...D3,
  ...D4,
  ...D5,
  ...D6,
};

export const OFFICIAL_WEB_LINKS = STATUTORY_LINKS;
