import { InfoTip, Tier, TierId, Tiered } from './types';

export const PREMIUM_FEATURES_DOCS_URL = 'https://reportportal.io/docs/premium-features/';

export const TIER_IDS: TierId[] = ['1m', '5m', '20m', 'custom'];

export const TIERS: Tier[] = [
  {
    id: '1m',
    label: 'Up to 1M',
    shortLabel: '1M',
    description: 'For up to 1 million test results per month',
  },
  {
    id: '5m',
    label: 'Up to 5M',
    shortLabel: '5M',
    description: 'For up to 5 million test results per month',
  },
  {
    id: '20m',
    label: 'Up to 20M',
    shortLabel: '20M',
    description: 'For up to 20 million test results per month',
  },
  {
    id: 'custom',
    label: '20M+',
    shortLabel: '20M+',
    description: 'For more than 20 million test results per month',
  },
];

export const TIER_DESCRIPTIONS = Object.fromEntries(
  TIERS.map(({ id, description }) => [id, description]),
) as Tiered<string>;

/** Premium features: not part of the open-source version. */
export const PREMIUM_FEATURES = [
  'Quality Gates',
  'Test Executions',
  'SCIM provisioning',
  'SSO',
  'LDAP',
  'Organizations',
  'MS Teams notifications',
] as const;

export type PremiumFeature = (typeof PREMIUM_FEATURES)[number];

/**
 * Which Premium features each plan includes. SSO, SCIM, LDAP and Organizations
 * are not available on the shared cloud yet.
 */
export const PREMIUM_BY_PLAN: Record<'startup' | 'enterprise', PremiumFeature[]> = {
  startup: ['Quality Gates', 'Test Executions', 'MS Teams notifications'],
  enterprise: [...PREMIUM_FEATURES],
};

export const premiumTip = (plan: keyof typeof PREMIUM_BY_PLAN): InfoTip => ({
  title: 'Premium features',
  items: PREMIUM_FEATURES.map(name => {
    const isIncluded = PREMIUM_BY_PLAN[plan].includes(name);

    return { name, value: isIncluded ? 'Included' : '—', isIncluded };
  }),
  footnote: `Not part of the open-source version. [See all Premium features](${PREMIUM_FEATURES_DOCS_URL})`,
});

export const AWS_REGIONS_TIP: InfoTip = {
  title: 'Popular AWS regions',
  items: [
    ['US East (N. Virginia)', 'USA'],
    ['US West (Oregon)', 'USA'],
    ['Canada (Central)', 'Canada'],
    ['Europe (Frankfurt)', 'Germany'],
    ['Europe (Ireland)', 'Ireland'],
    ['Europe (London)', 'United Kingdom'],
    ['Europe (Paris)', 'France'],
    ['Asia Pacific (Singapore)', 'Singapore'],
    ['Asia Pacific (Tokyo)', 'Japan'],
    ['Asia Pacific (Sydney)', 'Australia'],
  ].map(([name, value]) => ({ name, value })),
  footnote: 'Other AWS regions on request.',
};

/** Certifications shown as small badges on the Dedicated card. */
export const DEDICATED_CERTIFICATIONS = ['SOC 2 Type II', 'ISO 27001', 'ISAE 3402'] as const;
