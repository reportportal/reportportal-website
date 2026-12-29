import React, { FC, useEffect, useId, useRef, useState } from 'react';
import classNames from 'classnames';
import { createBemBlockBuilder } from '@app/utils';
import type { InfoTip as InfoTipData } from '@app/data/pricing';

import { InlineText } from '../InlineText';

import './InfoTip.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-tip']);

interface InfoTipProps {
  term: string;
  tip: InfoTipData;
}

/**
 * A term with a short list behind it. The list is always in the HTML, so search
 * engines and AI agents read it without opening anything. On desktop it opens on
 * hover or focus; on touch screens a tap opens it inline under the line.
 */
export const InfoTip: FC<InfoTipProps> = ({ term, tip }) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        rootRef.current?.querySelector('button')?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <span
      ref={rootRef}
      className={classNames(getBlocksWith(), { [getBlocksWith('--open')]: isOpen })}
    >
      <button
        type="button"
        className={getBlocksWith('__term')}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen(open => !open)}
      >
        {term}
      </button>
      <span id={panelId} className={getBlocksWith('__panel')}>
        <span className={getBlocksWith('__title')}>{tip.title}</span>
        {tip.items.map(({ name, value, isIncluded }) => (
          <span key={name} className={getBlocksWith('__row')}>
            <span>{name}</span>
            <span
              className={classNames(getBlocksWith('__value'), {
                [getBlocksWith('__value--included')]: isIncluded,
              })}
            >
              {value}
            </span>
          </span>
        ))}
        {tip.footnote && (
          <span className={getBlocksWith('__footnote')}>
            <InlineText text={tip.footnote} />
          </span>
        )}
      </span>
    </span>
  );
};
