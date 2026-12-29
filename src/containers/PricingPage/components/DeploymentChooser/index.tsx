import React, { FC } from 'react';
import classNames from 'classnames';
import { createBemBlockBuilder } from '@app/utils';
import { DEPLOYMENT_SUMMARIES, RESULTS_FOOTNOTE, TabId } from '@app/data/pricing';

import './DeploymentChooser.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-chooser']);

interface DeploymentChooserProps {
  activeTab: TabId;
  onSelect: (tab: TabId) => void;
}

export const DeploymentChooser: FC<DeploymentChooserProps> = ({ activeTab, onSelect }) => (
  <section className={getBlocksWith()} aria-labelledby="pricing-chooser-title">
    <h2 id="pricing-chooser-title" className={getBlocksWith('__title')}>
      Which one is for you?
    </h2>
    <ul className={getBlocksWith('__list')}>
      {DEPLOYMENT_SUMMARIES.map(({ tab, name, whoRunsIt, whereDataLives, startsAt }) => (
        <li key={tab}>
          <button
            type="button"
            className={classNames(getBlocksWith('__card'), {
              [getBlocksWith('__card--active')]: tab === activeTab,
            })}
            aria-pressed={tab === activeTab}
            onClick={() => onSelect(tab)}
            data-gtm={`pricing_chooser_${tab.replace('-', '_')}`}
          >
            <span className={getBlocksWith('__name')}>{name}</span>
            <span>
              <b>Who runs it:</b> {whoRunsIt}
            </span>
            <span>
              <b>Where your data lives:</b> {whereDataLives}
            </span>
            <span>
              <b>Starts at:</b> {startsAt}
            </span>
          </button>
        </li>
      ))}
    </ul>
    <p className={getBlocksWith('__footnote')}>{RESULTS_FOOTNOTE}</p>
  </section>
);
