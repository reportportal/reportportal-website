export type PricingEventType = 'tab_select' | 'tier_select' | 'addon_open';

export type PricingEventMethod = 'tab' | 'keyboard' | 'cross_sell' | 'chooser';

interface PricingEvent {
  type: PricingEventType;
  /** Id of what was chosen: a tab id, `<plan>_<tier>` or an add-on id. */
  button: string;
  /** The pricing tab the visitor is on. */
  place: string;
  method?: PricingEventMethod;
}

/**
 * Sends a pricing page interaction to GTM in the same shape as the feedback
 * form (`ga_event` + `custom_dimensions`), so GTM maps it to a GA4 `click`
 * with the dimensions that are already registered. Ids only: never prices or
 * anything the visitor typed.
 */
export const pushPricingEvent = ({ type, button, place, method }: PricingEvent) => {
  if (typeof window === 'undefined') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'ga_event',
    event_name: 'click',
    custom_dimensions: {
      category: 'pricing',
      type,
      button,
      place,
      ...(method && { element_name: method }),
    },
    timestamp: Date.now().valueOf(),
  });
};
