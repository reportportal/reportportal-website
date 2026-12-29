import React, { FC } from 'react';
import classNames from 'classnames';
import { buildContactUsGeneralPath, createBemBlockBuilder } from '@app/utils';
import { Link } from '@app/components/Link';
import { DEDICATED_CERTIFICATIONS, Plan, TierId } from '@app/data/pricing';
import soc2Url from '@app/components/CertificationCard/Certificates/svg/soc2.svg';
import iso27001Url from '@app/components/CertificationCard/Certificates/svg/iso27001.svg';
import isae3402Url from '@app/components/CertificationCard/Certificates/svg/isae3402.svg';

import { TierSelector } from '../TierSelector';
import { TieredText } from '../TieredText';
import { FeatureText } from '../FeatureText';
import CheckIcon from './check.inline.svg';

import './PlanCard.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-plan-card']);

const CERTIFICATION_BADGES = [soc2Url, iso27001Url, isae3402Url];

interface PlanCardProps {
  plan: Plan;
  tier: TierId;
  onTierChange: (tier: TierId) => void;
}

export const PlanCard: FC<PlanCardProps> = ({ plan, tier, onTierChange }) => {
  const ctaId = plan.hasTiers ? `${plan.cta.id}_${tier}` : plan.cta.id;
  const ctaHref =
    plan.cta.href ?? buildContactUsGeneralPath({ reason: plan.cta.reason, cta: ctaId });

  return (
    <article
      className={classNames(getBlocksWith(), {
        [getBlocksWith('--highlighted')]: plan.isHighlighted,
      })}
      aria-labelledby={`plan-${plan.id}`}
    >
      <h3 id={`plan-${plan.id}`} className={getBlocksWith('__name')}>
        {plan.name}
      </h3>
      <p className={getBlocksWith('__description')}>{plan.description}</p>
      {plan.hasTiers && (
        <TierSelector name={`tier-${plan.id}`} value={tier} onChange={onTierChange} />
      )}
      <div className={getBlocksWith('__price')} aria-live="polite">
        <span className={getBlocksWith('__amount')}>
          <TieredText value={plan.price} />
        </span>
        <span className={getBlocksWith('__period')}>
          <TieredText value={plan.period} />
        </span>
      </div>
      <p className={getBlocksWith('__volume')}>
        <TieredText value={plan.volume} />
      </p>
      <Link
        to={ctaHref}
        className={classNames(
          'btn btn--large',
          plan.isHighlighted ? 'btn--primary' : 'btn--outline',
          getBlocksWith('__cta'),
        )}
        data-gtm={ctaId}
      >
        {plan.cta.label}
      </Link>
      <div className={getBlocksWith('__features')}>
        <p className={getBlocksWith('__features-title')}>{plan.featuresTitle}</p>
        <ul className={getBlocksWith('__list')}>
          {plan.features.map((line, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <li key={index} className={getBlocksWith('__item')}>
              <CheckIcon className={getBlocksWith('__check')} aria-hidden="true" />
              <span>
                <FeatureText line={line} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      {plan.showCertifications && (
        <div className={getBlocksWith('__certifications')}>
          <div className={getBlocksWith('__badges')}>
            {CERTIFICATION_BADGES.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={DEDICATED_CERTIFICATIONS[index]}
                title={DEDICATED_CERTIFICATIONS[index]}
                width={36}
                height={36}
                loading="lazy"
                className={getBlocksWith('__badge')}
              />
            ))}
          </div>
          <span className={getBlocksWith('__certifications-text')}>
            SOC 2 Type II, ISO 27001 and ISAE 3402 certified
          </span>
          <Link to="#certifications" className={getBlocksWith('__certifications-link')}>
            All certifications →
          </Link>
        </div>
      )}
    </article>
  );
};
