import React, { FC } from 'react';
import { createBemBlockBuilder } from '@app/utils';
import { PricingTab } from '@app/data/pricing';

import './NotesCard.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-notes']);

interface NotesCardProps {
  notes: NonNullable<PricingTab['notes']>;
}

/** Short facts next to the plans, e.g. how the shared cloud is billed. */
export const NotesCard: FC<NotesCardProps> = ({ notes }) => (
  <section className={getBlocksWith()} aria-labelledby="pricing-notes-title">
    <h3 id="pricing-notes-title" className={getBlocksWith('__title')}>
      {notes.title}
    </h3>
    <p className={getBlocksWith('__description')}>{notes.description}</p>
    <dl className={getBlocksWith('__list')}>
      {notes.items.map(({ title, text }) => (
        <div key={title} className={getBlocksWith('__item')}>
          <dt className={getBlocksWith('__item-title')}>{title}</dt>
          <dd className={getBlocksWith('__item-text')}>{text}</dd>
        </div>
      ))}
    </dl>
  </section>
);
