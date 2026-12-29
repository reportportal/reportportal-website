import { PREMIUM_FEATURES_DOCS_URL } from './catalog';
import { FaqItem } from './types';

export const PRICING_FAQ: FaqItem[] = [
  {
    question: 'Do you charge per user?',
    answer: [
      'No. Every plan, including Community, has unlimited users. Startup is priced by storage; Enterprise plans are priced by the monthly volume of test results you declare and by where ReportPortal runs.',
    ],
  },
  {
    question: 'How do I choose the right plan?',
    answer: [
      'First decide where ReportPortal should run: on our shared cloud (Startup), on your own infrastructure (Community or Enterprise Self-Managed), or on an isolated instance we run only for you (Enterprise Dedicated).',
      'Startup fits one project with up to 100 GB of data and no SSO. For an Enterprise plan, estimate your volume: tests per run × runs per day × about 22 working days, and pick the tier that covers it.',
    ],
  },
  {
    question: 'How do we pay?',
    answer: [
      'By invoice. Startup: quarterly, or yearly in advance with 5% off. Enterprise Self-Managed and Enterprise Dedicated: yearly in advance.',
    ],
  },
  {
    question: 'How is the Enterprise tier set, and what if we outgrow it?',
    answer: [
      'By the monthly volume of test results you declare. We help you measure it from your database. The volume is confirmed at renewal; if you have outgrown your tier, the new tier applies from the next term. No back-charges, no overage fees, and reporting is not cut off.',
      'Startup has a storage limit, not a test-results limit. When you get close to 100 GB, we contact you and suggest an upgrade.',
    ],
  },
  {
    question: 'How many projects does Startup include?',
    answer: [
      'One. For more projects hosted by us, choose Enterprise Dedicated. Community and Enterprise Self-Managed have unlimited projects too.',
    ],
  },
  {
    question: 'Where does Startup keep our data?',
    answer: [
      'On our shared cloud in the US. For another region, choose Enterprise Dedicated; to keep data in your own network, choose Enterprise Self-Managed.',
    ],
  },
  {
    question: 'What is the difference between Self-Managed and Dedicated?',
    answer: [
      'Self-Managed: you install and run ReportPortal on your own servers or cloud account. You pay for the license only.',
      'Dedicated: we host and operate an instance used only by your company, with a 99.9% availability target, a region of your choice, 1 to 8 TB of storage by tier and retention configurable up to 5 years. License and hosting come in one yearly price.',
    ],
  },
  {
    question: 'What does Community include, and what do paid plans add?',
    answer: [
      'Community is open source under the Apache 2.0 license, with no limits on users, projects or test results.',
      `Paid plans add [Premium features](${PREMIUM_FEATURES_DOCS_URL}) such as Quality Gates and Test Executions, the audit log, and support from the ReportPortal team. Enterprise plans also add SSO, SCIM, LDAP and Organizations. Startup and Enterprise Dedicated include hosting.`,
    ],
  },
  {
    question: 'Do I need a service to use ReportPortal?',
    answer: [
      'No. Every paid plan already includes support from the ReportPortal team. [Services](#services) are for when you want our engineers to do extra work for you or to be on call for you.',
    ],
  },
  {
    question: 'What is the difference between Managed Service and Dedicated?',
    answer: [
      'Managed Service: ReportPortal runs on your own infrastructure, and our engineers operate it for you. You pay for the Enterprise Self-Managed license plus the service.',
      'Dedicated: ReportPortal runs on an isolated instance in our cloud, and operating it is already part of the price.',
    ],
  },
  {
    question: 'Can engineering hours unlock Premium features?',
    answer: ['No. Features come with your plan. Hours pay only for work our engineers do for you.'],
  },
  {
    question: 'How are engineering hours billed?',
    answer: [
      'By the hour at $180, invoiced quarterly for the hours our engineers actually worked.',
      'Or a pack of 150 hours for $24,000, paid in advance and valid for 12 months. Hours above the pack cost $225 each; if you expect many more, another pack is cheaper.',
    ],
  },
  {
    question: 'What if my migration is larger than 500 GB?',
    answer: [
      'The fixed price covers up to 500 GB. Each additional TB, or part of it, costs $3,000. For example, moving 1.5 TB costs $9,500 + $3,000 = $12,500.',
    ],
  },
  {
    question:
      'I already have a SaaS plan (Startup, Business, Enterprise) or a Service Package. What changes for me?',
    // ASSUMPTION: transition wording for existing customers has to be confirmed.
    answer: [
      'Nothing changes until your renewal date. Before your renewal we will propose the plan that matches how you use ReportPortal today. Questions? Write to [support@reportportal.io](mailto:support@reportportal.io).',
    ],
  },
];
