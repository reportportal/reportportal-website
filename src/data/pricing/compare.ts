import { CompareColumn, CompareGroup, DeploymentSummary } from './types';

export const COMPARE_COLUMNS: CompareColumn[] = [
  { id: 'community', name: 'Community', deployment: 'Self-Managed', tab: 'self-managed' },
  { id: 'startup', name: 'Startup', deployment: 'ReportPortal.io', tab: 'cloud' },
  {
    id: 'enterprise-self-managed',
    name: 'Enterprise',
    deployment: 'Self-Managed',
    tab: 'self-managed',
  },
  { id: 'enterprise-dedicated', name: 'Enterprise', deployment: 'Dedicated', tab: 'dedicated' },
];

const ALL = [true, true, true, true];
const DECLARED_VOLUME = '1M to 20M+ results / month, as you declare';

export const COMPARE_GROUPS: CompareGroup[] = [
  {
    title: 'Price and usage',
    rows: [
      {
        name: 'Price',
        values: ['Free', '$599 / mo, billed quarterly', 'from $12,000 / yr', 'from $33,000 / yr'],
      },
      {
        name: 'Billing',
        values: [
          '—',
          'Invoice: quarterly, or yearly with 5% off',
          'Invoice, yearly in advance',
          'Invoice, yearly in advance',
        ],
      },
      { name: 'Plan size', values: ['Any', '100 GB storage', DECLARED_VOLUME, DECLARED_VOLUME] },
      { name: 'Users', values: Array(4).fill('Unlimited') },
      { name: 'Projects', values: ['Unlimited', '1', 'Unlimited', 'Unlimited'] },
      { name: 'Storage', values: ['Yours', '100 GB', 'Yours', '1 / 3 / 8 TB'] },
      {
        name: 'Data retention',
        values: ['You decide', 'Up to 12 months', 'You decide', 'Up to 5 years'],
      },
    ],
  },
  {
    title: 'Core platform (open source)',
    rows: [
      { name: 'Reporting, dashboards, ML failure analysis', values: ALL },
      { name: 'Test library, plans and milestones', values: ALL },
      { name: 'REST API', values: ALL },
      { name: 'MCP server for AI', values: ALL },
      { name: 'Jira and Azure DevOps integration', values: ALL },
    ],
  },
  {
    title: 'Premium features',
    rows: [
      { name: 'Quality Gates', isPremium: true, values: [false, true, true, true] },
      { name: 'Test Executions', isPremium: true, values: [false, true, true, true] },
      { name: 'SCIM provisioning', isPremium: true, values: [false, false, true, true] },
      { name: 'SSO', isPremium: true, values: [false, false, true, true] },
      { name: 'LDAP', isPremium: true, values: [false, false, true, true] },
      { name: 'Organizations', isPremium: true, values: [false, false, true, true] },
      { name: 'MS Teams notifications', isPremium: true, values: [false, true, true, true] },
      { name: 'Audit log', values: [false, true, true, true] },
    ],
  },
  {
    title: 'Hosting and security',
    rows: [
      { name: 'Who runs it', values: ['You', 'We', 'You', 'We'] },
      { name: 'Instance', values: ['Yours', 'Shared', 'Yours', 'Only yours'] },
      { name: 'Region', values: ['Yours', 'US', 'Yours', 'AWS, your choice'] },
      { name: 'Site-to-site VPN, IP allowlist', values: ['—', false, '—', true] },
      { name: 'Availability target', values: ['—', '99.5%', '—', '99.9%'] },
      { name: 'SOC 2 Type II, ISO 27001, ISAE 3402', values: ['—', true, '—', true] },
    ],
  },
  {
    title: 'Support',
    rows: [
      {
        name: 'Included support',
        values: ['Community', 'Standard', 'Standard on 1M, Priority on 5M and up', 'Priority'],
      },
      {
        name: 'First response',
        values: ['—', '2 business days', '2 days on 1M, 1 day on 5M and up', '1 business day'],
      },
      {
        name: 'Critical issues',
        values: ['—', '2 business days', '4 business hours on 5M and up', '4 business hours'],
      },
      { name: 'Support contacts', values: ['—', '1', '2 / 4 / 6 by tier', '2 / 4 / 6 by tier'] },
      { name: 'Quarterly review', values: [false, false, 'On 20M and up', 'On 20M and up'] },
      { name: 'Premium Support, $15,000 / yr', values: [false, false, 'Add-on', 'Add-on'] },
      { name: 'Managed Service, $60,000 / yr', values: [false, false, 'Add-on', false] },
    ],
  },
];

export const COMPARE_FOOTNOTE =
  'PREMIUM — not part of the open-source version, no extra charge on the plans that include it.';

export const DEPLOYMENT_SUMMARIES: DeploymentSummary[] = [
  {
    tab: 'cloud',
    name: 'ReportPortal.io',
    whoRunsIt: 'We do',
    whereDataLives: 'Our shared cloud, US',
    startsAt: '$569 / month, billed yearly',
  },
  {
    tab: 'self-managed',
    name: 'Self-Managed',
    whoRunsIt: 'You do',
    whereDataLives: 'Your infrastructure',
    startsAt: 'Free · Enterprise $12,000 / year',
  },
  {
    tab: 'dedicated',
    name: 'Dedicated',
    whoRunsIt: 'We do',
    whereDataLives: 'Your own instance, your region',
    startsAt: '$33,000 / year',
  },
];

export const RESULTS_FOOTNOTE =
  'Every plan has unlimited users. Startup is sized by storage. Enterprise plans are sized by the test results you report per month, as you declare them: one test in a launch is one result, retries of the same test count once. Paid plans are billed by invoice.';
