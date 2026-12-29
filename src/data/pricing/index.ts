/**
 * Single source of truth for ReportPortal pricing.
 *
 * Change prices, plans, services and the comparison table here only. The
 * pricing page renders this data as is; nothing comes from Contentful.
 */
export * from './types';
export * from './catalog';
export { PRICING_TABS } from './tabs';
export {
  COMPARE_COLUMNS,
  COMPARE_GROUPS,
  COMPARE_FOOTNOTE,
  DEPLOYMENT_SUMMARIES,
  RESULTS_FOOTNOTE,
} from './compare';
export { PRICING_FAQ } from './faq';

export const PRICING_HERO = {
  title: 'ReportPortal pricing',
  subtitle: 'Free for your team. Pay as your testing grows — not per user.',
};

export { default as PRICING_LAUNCH } from './launch.json';
