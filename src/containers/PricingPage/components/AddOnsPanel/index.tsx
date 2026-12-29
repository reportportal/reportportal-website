import React, { FC } from 'react';
import { createBemBlockBuilder, pushPricingEvent } from '@app/utils';
import { PricingTab, TabId } from '@app/data/pricing';

import { TieredText } from '../TieredText';

import './AddOnsPanel.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-add-ons']);

interface AddOnsPanelProps {
  addOns: NonNullable<PricingTab['addOns']>;
  tabId: TabId;
}

/**
 * Optional extras for a plan. Prices stay visible in small text; each row
 * opens with a native <details>, so it works without JavaScript.
 */
export const AddOnsPanel: FC<AddOnsPanelProps> = ({ addOns, tabId }) => (
  <section className={getBlocksWith()} aria-labelledby="pricing-add-ons-title">
    <h3 id="pricing-add-ons-title" className={getBlocksWith('__title')}>
      {addOns.title}
    </h3>
    <p className={getBlocksWith('__description')}>{addOns.description}</p>
    <div className={getBlocksWith('__list')}>
      {addOns.items.map(({ id, name, price, description }) => (
        <details
          key={id}
          className={getBlocksWith('__item')}
          onToggle={event => {
            // Report opening only; closing a row sends nothing.
            if (event.currentTarget.open) {
              pushPricingEvent({ type: 'addon_open', button: id, place: tabId });
            }
          }}
        >
          <summary className={getBlocksWith('__summary')}>
            <span className={getBlocksWith('__name')}>{name}</span>
            <span className={getBlocksWith('__price')}>
              <TieredText value={price} />
            </span>
          </summary>
          <p className={getBlocksWith('__text')}>{description}</p>
        </details>
      ))}
    </div>
    <p className={getBlocksWith('__footnote')}>{addOns.footnote}</p>
  </section>
);
