import React from 'react';
import { useToggle } from 'ahooks';

import D4jIcon from '../containers/AcceleratorsPage/icons/d4j.inline.svg';
import HelleniumIcon from '../containers/AcceleratorsPage/icons/hellenium.inline.svg';
import QaIcon from '../containers/AcceleratorsPage/icons/qa.inline.svg';

export const acceleratorsButtons = [
  {
    text: 'Drill4J',
    icon: <D4jIcon />,
    linkTo: '/accelerators/d4j',
  },
  {
    text: 'Healenium',
    icon: <HelleniumIcon />,
    linkTo: '/accelerators/hlm',
  },
  {
    text: 'QaSpace',
    icon: <QaIcon />,
    linkTo: '/accelerators/qasp',
  },
];

export const usePricingHeroProps = () => {
  const [isYearlyPlanType, { toggle: togglePlanType }] = useToggle(true);

  return {
    isYearlyPlanType,
    buttons: acceleratorsButtons,
    togglePlanType,
  };
};
