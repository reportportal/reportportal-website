import React from 'react';

import SaaSIcon from './icons/saas.inline.svg';
import ServicePackagesIcon from './icons/service-packages.inline.svg';
import FreeVersionIcon from './icons/free-version.inline.svg';
import TaaSIcon from './icons/taas.inline.svg';
import TAaaSIcon from './icons/taaas.inline.svg';
import QEConsultingIcon from './icons/qe-consulting.inline.svg';

export const PRICING_CONFIG = [
  {
    icon: <SaaSIcon />,
    title: 'Cloud',
    text: 'We host and run ReportPortal for you, shared or dedicated',
    link: { title: 'Cloud', url: '/pricing/#cloud' },
  },
  {
    icon: <ServicePackagesIcon />,
    title: 'Self-Managed',
    text: 'Enterprise license and support for your own installation',
    link: { title: 'Self-Managed', url: '/pricing/#self-managed' },
  },
  {
    icon: <FreeVersionIcon />,
    title: 'Free version',
    text: 'Install and use ReportPortal for free via self-hosted deployment',
    link: { title: 'Free version', url: '/installation' },
  },
];

export const SERVICE_LIST = [
  {
    icon: <TaaSIcon />,
    title: 'Testing as a Service',
    text: 'On-demand testing resources to optimize your testing costs',
    link: { title: 'Testing as a Service', url: '/testing-as-a-service' },
  },
  {
    icon: <TAaaSIcon />,
    title: 'Test Automation as a Service',
    text: 'On-demand end-to-end Test Automation services',
    link: { title: 'Test Automation as a Service', url: '/test-automation-as-a-service' },
  },
  {
    icon: <QEConsultingIcon />,
    title: 'QE Consulting',
    text: 'Holistic Quality Engineering (QE) transformation',
    link: { title: 'Test Automation as a Service', url: '/qe-consulting' },
  },
];
