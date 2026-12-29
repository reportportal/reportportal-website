import React, { FC } from 'react';
import { TIER_IDS, Tiered } from '@app/data/pricing';

interface TieredTextProps {
  value: string | Tiered<string>;
}

/**
 * Renders a value that may depend on the volume tier. Every tier's value is in
 * the HTML; CSS on the page root shows the one for the selected tier (see the
 * `data-tier` rules in PricingPage.scss). Crawlers therefore see all prices.
 */
export const TieredText: FC<TieredTextProps> = ({ value }) => {
  if (typeof value === 'string') {
    return <>{value}</>;
  }

  return (
    <>
      {TIER_IDS.map(tier => (
        <span key={tier} data-tier-value={tier}>
          {value[tier]}
        </span>
      ))}
    </>
  );
};
