import React, { FC, KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import {
  buildContactUsGeneralPath,
  createBemBlockBuilder,
  PricingEventMethod,
  pushPricingEvent,
} from '@app/utils';
import { Faq } from '@app/components/Faq';
import { Banner } from '@app/components/Banner';
import { TrustedOrganizations } from '@app/components/TrustedOrganizations';
import { CertificationCard } from '@app/components/CertificationCard';
import { FooterContent } from '@app/components/Layout';
import { PRICING_FAQ, PRICING_HERO, PRICING_TABS, TabId, TierId } from '@app/data/pricing';

import { PlanCard } from './components/PlanCard';
import { AddOnsPanel } from './components/AddOnsPanel';
import { NotesCard } from './components/NotesCard';
import { ServicesSection } from './components/ServicesSection';
import { DeploymentChooser } from './components/DeploymentChooser';
import { CompareTable } from './components/CompareTable';
import { AskAiSection } from './components/AskAiSection';
import { InlineText } from './components/InlineText';

import './PricingPage.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-page']);

const TAB_IDS = PRICING_TABS.map(({ id }) => id);
const DEFAULT_TAB: TabId = 'cloud';

const isTabId = (value: string): value is TabId => (TAB_IDS as string[]).includes(value);

const FAQ_ITEMS = PRICING_FAQ.map(({ question, answer }, index) => ({
  key: String(index + 1),
  label: question,
  // Render every answer into the HTML, not only after it is opened, so search
  // engines and AI agents can read all of them.
  forceRender: true,
  children: answer.map(paragraph => (
    <p key={paragraph}>
      <InlineText text={paragraph} />
    </p>
  )),
}));

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

/**
 * The tabs and cards are the first fold, so nothing here goes through
 * framer-motion (see the performance rules in CLAUDE.md). All three tab panels
 * are rendered into the HTML; inactive ones get the `hidden` attribute.
 */
interface PricingPageProps {
  /** `location.hash` from the page, so in-site links like `/pricing/#dedicated` switch tabs. */
  hash?: string;
}

export const PricingPage: FC<PricingPageProps> = ({ hash }) => {
  const [activeTab, setActiveTab] = useState<TabId>(DEFAULT_TAB);
  const [tier, setTier] = useState<TierId>('1m');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectTab = useCallback(
    (tab: TabId, method: PricingEventMethod, { focus = false } = {}) => {
      // Only a visitor's choice is reported: opening /pricing/#dedicated or
      // clicking the tab that is already open sends nothing.
      if (tab !== activeTab) {
        pushPricingEvent({ type: 'tab_select', button: tab, place: activeTab, method });
      }

      setActiveTab(tab);
      window.history.replaceState(null, '', `#${tab}`);

      if (focus) {
        tabRefs.current[tab]?.focus();
      }
    },
    [activeTab],
  );

  const handleTierChange = useCallback(
    (planId: string, nextTier: TierId) => {
      setTier(nextTier);
      pushPricingEvent({ type: 'tier_select', button: `${planId}_${nextTier}`, place: activeTab });
    },
    [activeTab],
  );

  // The tab comes from the URL hash only after hydration, so the static HTML
  // always matches the first client render.
  useEffect(() => {
    const syncWithHash = () => {
      const hash = window.location.hash.slice(1);

      if (isTabId(hash)) {
        setActiveTab(hash);
      }
    };

    syncWithHash();
    window.addEventListener('hashchange', syncWithHash);

    return () => window.removeEventListener('hashchange', syncWithHash);
  }, [hash]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = TAB_IDS.indexOf(activeTab);
    const moves: Record<string, number> = {
      ArrowRight: (index + 1) % TAB_IDS.length,
      ArrowLeft: (index - 1 + TAB_IDS.length) % TAB_IDS.length,
      Home: 0,
      End: TAB_IDS.length - 1,
    };

    if (event.key in moves) {
      event.preventDefault();
      selectTab(TAB_IDS[moves[event.key]], 'keyboard', { focus: true });
    }
  };

  const handleCrossSell = (target: TabId | 'services') => {
    if (target === 'services') {
      scrollToId('services');

      return;
    }

    selectTab(target, 'cross_sell');
    scrollToId('pricing-tabs');
  };

  return (
    <div className={getBlocksWith()} data-tier={tier}>
      <div className={getBlocksWith('__hero')}>
        <h1 className={getBlocksWith('__title')}>{PRICING_HERO.title}</h1>
        <p className={getBlocksWith('__subtitle')}>{PRICING_HERO.subtitle}</p>
        <div
          id="pricing-tabs"
          role="tablist"
          aria-label="Where ReportPortal runs"
          className={getBlocksWith('__tabs')}
        >
          {PRICING_TABS.map(({ id, label, hint }) => (
            <button
              key={id}
              ref={element => {
                tabRefs.current[id] = element;
              }}
              id={`pricing-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={id === activeTab}
              aria-controls={`pricing-panel-${id}`}
              tabIndex={id === activeTab ? 0 : -1}
              className={classNames(getBlocksWith('__tab'), {
                [getBlocksWith('__tab--active')]: id === activeTab,
              })}
              onClick={() => selectTab(id, 'tab')}
              onKeyDown={handleTabKeyDown}
              data-gtm={`pricing_tab_${id.replace('-', '_')}`}
            >
              <span className={getBlocksWith('__tab-label')}>{label}</span>
              <span className={getBlocksWith('__tab-hint')}>{hint}</span>
            </button>
          ))}
        </div>
      </div>

      {PRICING_TABS.map(tab => {
        const isActive = tab.id === activeTab;

        return (
          <div
            key={tab.id}
            id={`pricing-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`pricing-tab-${tab.id}`}
            tabIndex={0}
            hidden={!isActive}
            className={getBlocksWith('__panel')}
          >
            <div className={getBlocksWith('__sheet')}>
              <p className={getBlocksWith('__intro')}>{tab.intro}</p>
              <div
                className={classNames(
                  getBlocksWith('__cards'),
                  getBlocksWith(
                    `__cards--${tab.plans.length + (tab.addOns ? 1 : 0) + (tab.notes ? 1 : 0)}`,
                  ),
                )}
              >
                {tab.plans.map(plan => (
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    tier={tier}
                    onTierChange={nextTier => handleTierChange(plan.id, nextTier)}
                  />
                ))}
                {tab.notes && <NotesCard notes={tab.notes} />}
                {tab.addOns && <AddOnsPanel addOns={tab.addOns} tabId={tab.id} />}
              </div>
              <div className={getBlocksWith('__cross-sell')}>
                <span>{tab.crossSell.text}</span>
                <button
                  type="button"
                  className={classNames(
                    'btn btn--outline btn--small',
                    getBlocksWith('__cross-cta'),
                  )}
                  onClick={() => handleCrossSell(tab.crossSell.target)}
                  data-gtm={`pricing_cross_sell_${tab.crossSell.target.replace('-', '_')}`}
                >
                  {tab.crossSell.cta}
                </button>
              </div>
            </div>
            <div className={classNames('container', getBlocksWith('__section'))}>
              <ServicesSection tab={tab} isAnchorTarget={isActive} />
            </div>
          </div>
        );
      })}

      <div className={classNames('container', getBlocksWith('__section'))}>
        <DeploymentChooser
          activeTab={activeTab}
          onSelect={tab => {
            selectTab(tab, 'chooser');
            scrollToId('pricing-tabs');
          }}
        />
      </div>
      <div className={classNames('container', getBlocksWith('__section'))}>
        <AskAiSection />
      </div>
      <div className={classNames('container', getBlocksWith('__section'))}>
        <CompareTable activeTab={activeTab} />
      </div>
      <div className={getBlocksWith('__trust')}>
        <div className="container">
          <TrustedOrganizations />
          <div id="certifications" className={getBlocksWith('__certifications')}>
            <CertificationCard
              subtitle="Ensuring the highest security standards"
              shouldDisplayLink
            />
          </div>
        </div>
      </div>
      <div id="faq" className={getBlocksWith('__faq')}>
        <Faq items={FAQ_ITEMS} />
      </div>
      <FooterContent>
        <Banner
          title="Not sure which plan fits?"
          subtitle="Tell us about your test volume and infrastructure, and we will suggest a plan."
          linkTitle="Contact us"
          link={buildContactUsGeneralPath({ reason: 'pricing', cta: 'pricing_questions' })}
          dataGtm="pricing_questions"
        />
      </FooterContent>
    </div>
  );
};
