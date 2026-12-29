/**
 * Types for the pricing data module.
 *
 * The module under `src/data/pricing/` is the single source of truth for the
 * pricing page. It is plain TypeScript on purpose: no React, no JSX, no `@app`
 * aliases and no Contentful. That keeps it readable by Node scripts, so the same
 * data can later be rendered as Markdown or JSON for AI agents.
 *
 * Inline text may contain Markdown-style links: `[text](/path/)`. The page turns
 * them into `Link` components; a Markdown renderer can keep them as they are.
 */

export type TabId = 'cloud' | 'self-managed' | 'dedicated';

/** Volume tiers of the Enterprise plans, by test results per month. */
export type TierId = '1m' | '5m' | '20m' | 'custom';

/** A value that changes with the selected volume tier. */
export type Tiered<T> = Record<TierId, T>;

export interface Tier {
  id: TierId;
  /** Button label, e.g. "Up to 1M". */
  label: string;
  /** Label for narrow screens, e.g. "1M". */
  shortLabel: string;
  /** Sentence under the price, e.g. "For up to 1 million test results per month". */
  description: string;
}

/** A tooltip with a short list, e.g. which Premium features a plan has. */
export interface InfoTip {
  title: string;
  items: { name: string; value: string; isIncluded?: boolean }[];
  /** Plain text with optional Markdown links. */
  footnote?: string;
}

/** One line in a plan's feature list. */
export type FeatureLine =
  | string
  | { tiered: Tiered<string> }
  | { before: string; term: string; after: string; tip: InfoTip };

export interface Cta {
  label: string;
  /** Internal path or absolute URL. When absent, the page builds a contact-us link. */
  href?: string;
  /** Analytics id, also passed to the contact form as `cta`. */
  id: string;
  /** Inquiry reason preset on the contact form, e.g. `free_trial`. */
  reason?: string;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  /** Price per tier for tiered plans; one value for the rest. */
  price: string | Tiered<string>;
  /** "/ month", "/ year", "forever"; empty for custom prices. */
  period: string | Tiered<string>;
  /** Line under the price. */
  volume: string | Tiered<string>;
  cta: Cta;
  isHighlighted?: boolean;
  hasTiers?: boolean;
  featuresTitle: string;
  features: FeatureLine[];
  /** Small certification badges at the bottom of the card. */
  showCertifications?: boolean;
}

export interface AddOn {
  id: string;
  name: string;
  price: string | Tiered<string>;
  description: string;
}

export type ServiceKind = 'yearly' | 'hourly' | 'fixed' | 'quote';

export interface Service {
  id: string;
  name: string;
  kind: ServiceKind;
  description: string;
  price: string;
  period: string;
  note?: string;
}

export interface IncludedSupport {
  plan: string;
  level: string;
  details: string;
}

export interface PricingTab {
  id: TabId;
  label: string;
  hint: string;
  /** Sentence above the cards. */
  intro: string;
  plans: Plan[];
  addOns?: { title: string; description: string; items: AddOn[]; footnote: string };
  /** A card of short facts next to the plans, e.g. how the plan is billed. */
  notes?: { title: string; description: string; items: { title: string; text: string }[] };
  crossSell: { text: string; cta: string; target: TabId | 'services' };
  services: {
    included: IncludedSupport[];
    items: Service[];
    footnote: string;
  };
}

export interface CompareColumn {
  id: string;
  name: string;
  deployment: string;
  tab: TabId;
}

/** `true` = included, `false` = not included, string = shown as is. */
export type CompareValue = boolean | string;

export interface CompareRow {
  name: string;
  isPremium?: boolean;
  values: CompareValue[];
}

export interface CompareGroup {
  title: string;
  rows: CompareRow[];
}

export interface FaqItem {
  question: string;
  /** Paragraphs; plain text with optional Markdown links. */
  answer: string[];
}

export interface DeploymentSummary {
  tab: TabId;
  name: string;
  whoRunsIt: string;
  whereDataLives: string;
  startsAt: string;
}
