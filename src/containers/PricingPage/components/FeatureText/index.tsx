import React, { FC } from 'react';
import { FeatureLine } from '@app/data/pricing';

import { InfoTip } from '../InfoTip';
import { TieredText } from '../TieredText';

/** One line of a plan's feature list: plain, tier-dependent, or with a tooltip. */
export const FeatureText: FC<{ line: FeatureLine }> = ({ line }) => {
  if (typeof line === 'string') {
    return <>{line}</>;
  }

  if ('tiered' in line) {
    return <TieredText value={line.tiered} />;
  }

  return (
    <>
      {line.before}
      <InfoTip term={line.term} tip={line.tip} />
      {line.after}
    </>
  );
};
