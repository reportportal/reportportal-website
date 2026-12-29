import React, { FC } from 'react';
import classNames from 'classnames';
import { buildContactUsGeneralPath, createBemBlockBuilder } from '@app/utils';
import { Link } from '@app/components/Link';
import { PricingTab, ServiceKind } from '@app/data/pricing';

import './ServicesSection.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-services']);

const KIND_LABELS: Record<ServiceKind, string> = {
  yearly: 'Yearly',
  hourly: 'By the hour',
  fixed: 'Fixed price',
  quote: 'Quote',
};

interface ServicesSectionProps {
  tab: PricingTab;
  /** Only the services of the visible tab carry the `#services` anchor. */
  isAnchorTarget: boolean;
}

export const ServicesSection: FC<ServicesSectionProps> = ({ tab, isAnchorTarget }) => {
  const titleId = `pricing-services-${tab.id}`;
  const ctaId = `pricing_services_${tab.id.replace('-', '_')}`;

  return (
    <section
      id={isAnchorTarget ? 'services' : undefined}
      className={getBlocksWith()}
      aria-labelledby={titleId}
    >
      <div className={getBlocksWith('__header')}>
        <h2 id={titleId} className={getBlocksWith('__title')}>
          Services for {tab.label}
        </h2>
        <Link
          to={buildContactUsGeneralPath({ reason: 'pricing', cta: ctaId })}
          className={getBlocksWith('__contact')}
          data-gtm={ctaId}
        >
          Ask about services →
        </Link>
      </div>
      <div className={getBlocksWith('__included')}>
        <h3 className={getBlocksWith('__label')}>Already included in your plan, no extra cost</h3>
        <ul className={getBlocksWith('__included-list')}>
          {tab.services.included.map(({ plan, level, details }) => (
            <li key={plan} className={getBlocksWith('__included-item')}>
              <span className={getBlocksWith('__included-plan')}>{plan}</span>
              <span>{level}</span>
              <span className={getBlocksWith('__included-details')}>{details}</span>
            </li>
          ))}
        </ul>
      </div>
      <h3 className={getBlocksWith('__label')}>Add when you need it</h3>
      <ul className={getBlocksWith('__grid')}>
        {tab.services.items.map(({ id, name, kind, description, price, period, note }) => (
          <li key={id} className={getBlocksWith('__card')}>
            <div className={getBlocksWith('__card-header')}>
              <h4 className={getBlocksWith('__name')}>{name}</h4>
              <span
                className={classNames(getBlocksWith('__kind'), getBlocksWith(`__kind--${kind}`))}
              >
                {KIND_LABELS[kind]}
              </span>
            </div>
            <p className={getBlocksWith('__description')}>{description}</p>
            <p className={getBlocksWith('__price')}>
              <span className={getBlocksWith('__amount')}>{price}</span>
              <span className={getBlocksWith('__period')}>{period}</span>
            </p>
            {note && <p className={getBlocksWith('__note')}>{note}</p>}
          </li>
        ))}
      </ul>
      <p className={getBlocksWith('__footnote')}>{tab.services.footnote}</p>
    </section>
  );
};
