import React, { FC } from 'react';
import { createBemBlockBuilder } from '@app/utils';
import { CompareValue } from '@app/data/pricing';

const getBlocksWith = createBemBlockBuilder(['pricing-compare']);

/** A comparison cell: a check mark, a dash, or the text as is. */
export const CompareValueCell: FC<{ value: CompareValue }> = ({ value }) => {
  if (value === true) {
    return (
      <>
        <span className={getBlocksWith('__yes')} aria-hidden="true">
          ✓
        </span>
        <span className="visually-hidden">Included</span>
      </>
    );
  }

  if (value === false) {
    return (
      <>
        <span className={getBlocksWith('__no')} aria-hidden="true">
          —
        </span>
        <span className="visually-hidden">Not included</span>
      </>
    );
  }

  return <>{value}</>;
};
