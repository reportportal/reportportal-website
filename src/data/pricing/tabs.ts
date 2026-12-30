import { AWS_REGIONS_TIP, TIER_DESCRIPTIONS, premiumTip } from './catalog';
import { PricingTab, Service } from './types';

const YEARLY_PERIOD = { '1m': '/ year', '5m': '/ year', '20m': '/ year', custom: '' };

const SERVICES = {
  premiumSupport: (note?: string): Service => ({
    id: 'premium-support',
    name: 'Premium Support',
    kind: 'yearly',
    description:
      'A named support engineer. Critical issues answered within 1 hour, 16 hours a day, Monday to Friday.',
    price: '$15,000',
    period: '/ year',
    note,
  }),
  managedService: {
    id: 'managed-service',
    name: 'Managed Service',
    kind: 'yearly',
    description:
      'We operate your installation: upgrades in your windows, monitoring, DR tests, 10 h/month of a technical account manager.',
    price: '$60,000',
    period: '/ year',
    note: 'Premium Support included',
  } as Service,
  engineeringHours: {
    id: 'engineering-hours',
    name: 'Engineering Hours',
    kind: 'hourly',
    description:
      'Our engineers do the work: configuration, integrations, custom widgets, troubleshooting.',
    price: '$180',
    period: '/ hour',
    note: 'Or 150 hours for $24,000 paid in advance, valid 12 months; $225 per hour above the pack. Hours by the hour are invoiced quarterly.',
  } as Service,
  quickStart: {
    id: 'quick-start',
    name: 'Quick Start',
    kind: 'fixed',
    description:
      'Turnkey launch: setup, SSO and SCIM, test framework agents, first dashboards and Quality Gates.',
    price: '$7,500',
    period: 'once',
  } as Service,
  /** Quick Start on the shared cloud: no SSO or SCIM there. */
  quickStartCloud: {
    id: 'quick-start',
    name: 'Quick Start',
    kind: 'fixed',
    description: 'Turnkey launch: test framework agents, first dashboards and Quality Gates.',
    price: '$7,500',
    period: 'once',
  } as Service,
  /** Quick Start on Dedicated: the instance itself is set up as part of the plan. */
  quickStartDedicated: {
    id: 'quick-start',
    name: 'Quick Start',
    kind: 'fixed',
    description:
      'Onboarding for your team: SSO and SCIM with your identity provider, test framework agents, first dashboards and Quality Gates. Your instance itself is set up as part of the plan.',
    price: '$7,500',
    period: 'once',
  } as Service,
  migrationTo: (destination: string): Service => ({
    id: 'migration',
    name: 'Migration',
    kind: 'fixed',
    description: `We move your data from a self-hosted installation or another instance to ${destination}.`,
    price: '$9,500',
    period: 'once',
    note: 'Up to 500 GB, then $3,000 per extra TB',
  }),
  migrationSelfManaged: {
    id: 'migration',
    name: 'Migration',
    kind: 'fixed',
    description:
      'We move your installation to new servers or Kubernetes, or to a new major version, with all your data.',
    price: '$9,500',
    period: 'once',
    note: 'Up to 500 GB, then $3,000 per extra TB',
  } as Service,
  airGapped: {
    id: 'air-gapped-installation',
    name: 'Air-Gapped Installation',
    kind: 'fixed',
    description: 'Delivery and installation in a network with no internet access.',
    price: '$18,000',
    period: 'once',
    note: 'With Enterprise Self-Managed. Can be combined with Managed Service.',
  } as Service,
  customDevelopment: {
    id: 'custom-development',
    name: 'Custom development',
    kind: 'quote',
    description: 'Features built for your company only, delivered as a separate project.',
    price: 'Quote',
    period: 'per project',
  } as Service,
};

const CLOUD_TAB: PricingTab = {
  id: 'cloud',
  label: 'ReportPortal.io',
  hint: 'Shared cloud, run by us',
  intro:
    'ReportPortal.io is hosted and run by us on a shared cloud in the US. Nothing to install or maintain.',
  plans: [
    {
      id: 'startup',
      name: 'Startup',
      description: 'For teams that want ReportPortal without running it.',
      price: '$599',
      period: '/ month, billed quarterly',
      volume: 'Or $569 / month on a yearly contract paid in advance (5% off)',
      cta: { label: 'Start 30-day free trial', id: 'pricing_cloud_startup', reason: 'free_trial' },
      isHighlighted: true,
      featuresTitle: 'Includes:',
      features: [
        '100 GB storage, up to 12 months retention',
        'Unlimited users, 1 project, audit log',
        'Reporting, dashboards, ML failure analysis, test management',
        {
          before: '',
          term: 'Premium features',
          after: ': Quality Gates, Test Executions, MS Teams notifications',
          tip: premiumTip('startup'),
        },
        'Standard support: email, 2 business days',
        '99.5% availability target',
      ],
    },
  ],
  notes: {
    title: 'Good to know',
    description: 'How ReportPortal.io is billed today.',
    items: [
      { title: 'Paid by invoice', text: 'Quarterly, or yearly in advance with 5% off.' },
      {
        title: 'Sized by storage',
        text: 'Startup has a storage limit, not a test-results limit. Close to 100 GB? We contact you and suggest an upgrade.',
      },
      {
        title: 'SSO and SCIM',
        text: 'Not available on the shared cloud yet. Both come with Enterprise Dedicated and Enterprise Self-Managed.',
      },
    ],
  },
  crossSell: {
    text: 'Need more projects, SSO or SCIM, more storage, your own region, or an instance nobody else uses?',
    cta: 'See Dedicated',
    target: 'dedicated',
  },
  services: {
    included: [
      {
        plan: 'Startup',
        level: 'Standard support',
        details: 'Email, reply within 2 business days · 99.5% target',
      },
    ],
    items: [
      SERVICES.engineeringHours,
      SERVICES.quickStartCloud,
      SERVICES.migrationTo('ReportPortal.io'),
      SERVICES.customDevelopment,
    ],
    footnote:
      'No Managed Service here: on ReportPortal.io we already run everything for you. Premium Support is an add-on for Enterprise plans.',
  },
};

const SELF_MANAGED_TAB: PricingTab = {
  id: 'self-managed',
  label: 'Self-Managed',
  hint: 'On your infrastructure',
  intro:
    'Self-Managed: install ReportPortal on your own servers or cloud account. Your data never leaves your network.',
  plans: [
    {
      id: 'community',
      name: 'Community',
      description: 'Open source, Apache 2.0. No limits on users, projects or volume.',
      price: '$0',
      period: 'forever',
      volume: 'Any volume',
      cta: {
        label: 'Install for free',
        href: '/installation/',
        id: 'pricing_self_managed_community',
      },
      featuresTitle: 'Includes:',
      features: [
        'Reporting, dashboards, ML failure analysis',
        'Test library, plans and milestones',
        'REST API, MCP server for AI, Jira and Azure DevOps',
        'Community support',
      ],
    },
    {
      id: 'enterprise-self-managed',
      name: 'Enterprise Self-Managed',
      description: 'Premium features and support from the ReportPortal team.',
      price: { '1m': '$12,000', '5m': '$30,000', '20m': '$60,000', custom: 'Custom' },
      period: YEARLY_PERIOD,
      volume: TIER_DESCRIPTIONS,
      cta: { label: 'Talk to sales', id: 'pricing_self_managed_enterprise', reason: 'pricing' },
      isHighlighted: true,
      hasTiers: true,
      featuresTitle: 'Everything in Community, plus:',
      features: [
        {
          before: 'All ',
          term: 'Premium features',
          after: ', including Organizations, SSO and LDAP',
          tip: premiumTip('enterprise'),
        },
        'Audit log',
        {
          tiered: {
            '1m': 'Standard support: first response within 2 business days',
            '5m': 'Priority support: first response within 1 business day',
            '20m':
              'Priority support: first response within 1 business day, plus a quarterly review',
            custom: 'Priority support, terms tailored to your contract',
          },
        },
        'Free licenses for non-production',
        'Priced by the monthly volume you declare; we help you measure it',
        '1–3 year contract, invoiced yearly in advance',
      ],
    },
  ],
  crossSell: {
    text: 'Want it self-hosted but not to run it yourself? Managed Service: we operate your installation, $60,000 / year.',
    cta: 'See services',
    target: 'services',
  },
  services: {
    included: [
      { plan: 'Community', level: 'Open-source community', details: 'You run it' },
      {
        plan: 'Enterprise Self-Managed',
        level: 'Standard on the 1M tier, Priority on 5M and up',
        details:
          'Critical issues within 4 business hours on 5M and up · quarterly review on 20M and up',
      },
    ],
    items: [
      SERVICES.managedService,
      SERVICES.premiumSupport('With Enterprise Self-Managed'),
      SERVICES.engineeringHours,
      SERVICES.quickStart,
      SERVICES.migrationSelfManaged,
      SERVICES.airGapped,
      SERVICES.customDevelopment,
    ],
    footnote:
      'Moving from your own installation to our cloud? The same Migration service is on the ReportPortal.io and Dedicated tabs.',
  },
};

const DEDICATED_TAB: PricingTab = {
  id: 'dedicated',
  label: 'Dedicated',
  hint: 'Isolated instance, run by us',
  intro:
    'Dedicated: an isolated ReportPortal instance only for your company, run by us in the region you choose.',
  plans: [
    {
      id: 'enterprise-dedicated',
      name: 'Enterprise Dedicated',
      description:
        'Your own ReportPortal instance, hosted and operated by us. License and hosting in one yearly price.',
      price: { '1m': '$33,000', '5m': '$63,000', '20m': '$117,000', custom: 'Custom' },
      period: YEARLY_PERIOD,
      volume: TIER_DESCRIPTIONS,
      cta: { label: 'Talk to sales', id: 'pricing_dedicated_enterprise', reason: 'pricing' },
      isHighlighted: true,
      hasTiers: true,
      featuresTitle: 'The full ReportPortal platform, hosted and operated for you:',
      features: [
        'Reporting, dashboards and ML failure analysis',
        {
          before: 'All ',
          term: 'Premium features',
          after: ', including Organizations, SSO and LDAP; audit log',
          tip: premiumTip('enterprise'),
        },
        'Unlimited users and projects',
        {
          before: 'Single-tenant instance in the ',
          term: 'region',
          after: ' you choose, upgrades and backups by our team',
          tip: AWS_REGIONS_TIP,
        },
        {
          tiered: {
            '1m': '1 TB of storage included, retention configurable up to 5 years',
            '5m': '3 TB of storage included, retention configurable up to 5 years',
            '20m': '8 TB of storage included, retention configurable up to 5 years',
            custom: 'Storage sized to your volume, retention configurable up to 5 years',
          },
        },
        'Site-to-site VPN and IP allowlist',
        '99.9% availability target',
        {
          tiered: {
            '1m': 'Priority support: 1 business day',
            '5m': 'Priority support: 1 business day',
            '20m': 'Priority support: 1 business day, plus a quarterly review',
            custom: 'Priority support, terms tailored to your contract',
          },
        },
        'Priced by the monthly volume you declare, invoiced yearly in advance',
      ],
      showCertifications: true,
    },
  ],
  addOns: {
    title: 'Optional add-ons',
    description: 'Not required. Add one only if you need it. Open an add-on to see what it is for.',
    items: [
      {
        id: 'non-production-instance',
        name: 'Non-production instance',
        price: '+$16,800 / year',
        description:
          'A staging or UAT instance to try upgrades and integrations before production. No production data.',
      },
      {
        id: 'extra-storage',
        name: 'Extra storage',
        price: '+$3,000 per TB / year',
        description:
          'When your test data outgrows the storage included in your plan, for example to keep attachments longer. Your volume tier stays the same.',
      },
      {
        id: 'production-instance',
        name: 'Another production instance',
        price: {
          '1m': '+$21,000 / year',
          '5m': '+$33,000 / year',
          '20m': '+$57,000 / year',
          custom: 'Custom',
        },
        description:
          'For a second region or a separate business unit. Priced at the same volume tier as your plan.',
      },
    ],
    footnote: 'Need one of these? Mention it when you talk to sales.',
  },
  crossSell: {
    text: 'Prefer to keep it on your own infrastructure?',
    cta: 'See Self-Managed',
    target: 'self-managed',
  },
  services: {
    included: [
      {
        plan: 'Enterprise Dedicated',
        level: 'Priority support',
        details:
          'Reply within 1 business day, critical issues within 4 business hours · quarterly review on 20M and up · 99.9% target',
      },
    ],
    items: [
      SERVICES.premiumSupport(),
      SERVICES.engineeringHours,
      SERVICES.quickStartDedicated,
      SERVICES.migrationTo('your dedicated instance'),
      SERVICES.customDevelopment,
    ],
    footnote:
      'No Managed Service here: operating the dedicated instance is already part of the price.',
  },
};

export const PRICING_TABS: PricingTab[] = [CLOUD_TAB, SELF_MANAGED_TAB, DEDICATED_TAB];
