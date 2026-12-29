import React, { FC } from 'react';
import { createBemBlockBuilder } from '@app/utils';
import { TIERS, TierId } from '@app/data/pricing';

import './TierSelector.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-tier-selector']);

interface TierSelectorProps {
  name: string;
  value: TierId;
  onChange: (tier: TierId) => void;
}

/** Native radio group: arrow keys and screen readers work without extra code. */
export const TierSelector: FC<TierSelectorProps> = ({ name, value, onChange }) => (
  <fieldset className={getBlocksWith()}>
    <legend className={getBlocksWith('__legend')}>Test results per month</legend>
    <div className={getBlocksWith('__options')}>
      {TIERS.map(({ id, label, shortLabel }) => (
        <label key={id} className={getBlocksWith('__option')}>
          <input
            type="radio"
            name={name}
            value={id}
            checked={value === id}
            onChange={() => onChange(id)}
            className={getBlocksWith('__input')}
          />
          <span className={getBlocksWith('__label')}>
            <span className={getBlocksWith('__label-short')} aria-hidden="true">
              {shortLabel}
            </span>
            <span className={getBlocksWith('__label-full')}>{label}</span>
          </span>
        </label>
      ))}
    </div>
  </fieldset>
);
