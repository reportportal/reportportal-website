import React, { FC, Fragment, useEffect, useState } from 'react';
import classNames from 'classnames';
import { createBemBlockBuilder } from '@app/utils';
import { COMPARE_COLUMNS, COMPARE_FOOTNOTE, COMPARE_GROUPS, TabId } from '@app/data/pricing';

import { CompareValueCell } from '../CompareValue';

import './CompareTable.scss';

const getBlocksWith = createBemBlockBuilder(['pricing-compare']);

/** Columns shown side by side on phones, by tab. Indexes into COMPARE_COLUMNS. */
const MOBILE_DEFAULTS: Record<TabId, [number, number]> = {
  cloud: [1, 3],
  'self-managed': [0, 2],
  dedicated: [2, 3],
};

const columnLabel = (index: number) =>
  `${COMPARE_COLUMNS[index].name} (${COMPARE_COLUMNS[index].deployment})`;

interface CompareTableProps {
  activeTab: TabId;
}

/**
 * All plans in one semantic table. Phones show two columns at a time, picked
 * with two selects; tablets scroll sideways with a sticky feature column;
 * desktops show everything. Every cell is in the HTML at every width.
 */
export const CompareTable: FC<CompareTableProps> = ({ activeTab }) => {
  const [mobileColumns, setMobileColumns] = useState(MOBILE_DEFAULTS[activeTab]);

  useEffect(() => {
    setMobileColumns(MOBILE_DEFAULTS[activeTab]);
  }, [activeTab]);

  const setMobileColumn = (position: 0 | 1, column: number) =>
    setMobileColumns(current => (position === 0 ? [column, current[1]] : [current[0], column]));

  const cellClassName = (index: number, base: string) =>
    classNames(getBlocksWith(base), {
      [getBlocksWith(`${base}--active`)]: COMPARE_COLUMNS[index].tab === activeTab,
    });

  return (
    <section id="compare" className={getBlocksWith()} aria-labelledby="pricing-compare-title">
      <div className={getBlocksWith('__header')}>
        <h2 id="pricing-compare-title" className={getBlocksWith('__title')}>
          Compare all plans
        </h2>
        <p className={getBlocksWith('__hint')}>Highlighted: plans on the tab you are viewing</p>
      </div>
      <div className={getBlocksWith('__pickers')}>
        {([0, 1] as const).map(position => (
          <label key={position} className={getBlocksWith('__picker')}>
            <span className={getBlocksWith('__picker-label')}>
              {position === 0 ? 'Compare' : 'with'}
            </span>
            <select
              className={getBlocksWith('__select')}
              value={mobileColumns[position]}
              onChange={event => setMobileColumn(position, Number(event.target.value))}
            >
              {COMPARE_COLUMNS.map((column, index) => (
                <option key={column.id} value={index}>
                  {columnLabel(index)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className={getBlocksWith('__scroller')}>
        <table
          className={getBlocksWith('__table')}
          data-mobile-a={mobileColumns[0]}
          data-mobile-b={mobileColumns[1]}
        >
          <caption className="visually-hidden">
            Features, limits and support of every ReportPortal plan
          </caption>
          <thead>
            <tr>
              <th scope="col" className={getBlocksWith('__feature-head')}>
                Feature
              </th>
              {COMPARE_COLUMNS.map((column, index) => (
                <th
                  key={column.id}
                  scope="col"
                  data-col={index}
                  className={cellClassName(index, '__plan-head')}
                >
                  <span className={getBlocksWith('__plan-name')}>{column.name}</span>
                  <span className={getBlocksWith('__plan-deployment')}>{column.deployment}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE_GROUPS.map(group => (
              <Fragment key={group.title}>
                <tr>
                  <th
                    scope="colgroup"
                    colSpan={COMPARE_COLUMNS.length + 1}
                    className={getBlocksWith('__group')}
                  >
                    <span className={getBlocksWith('__group-label')}>{group.title}</span>
                  </th>
                </tr>
                {group.rows.map(row => (
                  <tr key={row.name}>
                    <th scope="row" className={getBlocksWith('__feature')}>
                      <span>{row.name}</span>
                      {row.isPremium && <span className={getBlocksWith('__premium')}>Premium</span>}
                    </th>
                    {row.values.map((value, index) => (
                      <td
                        // eslint-disable-next-line react/no-array-index-key
                        key={index}
                        data-col={index}
                        className={cellClassName(index, '__cell')}
                      >
                        <CompareValueCell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className={getBlocksWith('__footnote')}>{COMPARE_FOOTNOTE}</p>
    </section>
  );
};
