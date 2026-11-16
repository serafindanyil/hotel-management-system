'use client';

import type { DateRangeFieldsProps } from '../types/search-dates';

import { useRef } from 'react';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { useDateRangePicker } from '../model/use-date-range-picker';
import { DateField } from './date-field';
import { DateRangePanel } from './date-range-panel';

export const DateRangeFields = ({
  dates,
  onChange,
  isCheckInInvalid = false,
  isCheckOutInvalid = false,
  isPanelEndAligned = false,
  labelSize,
  fieldClassName,
}: DateRangeFieldsProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const checkInRef = useRef<HTMLButtonElement>(null);
  const checkOutRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const controller = useDateRangePicker({
    dates,
    onChange,
    refs: { rootRef, checkInRef, checkOutRef, panelRef },
  });
  const appearance = { labelSize, className: fieldClassName };
  const { state, actions } = controller;
  const isCheckInOpen = state.isOpen && state.step === 'checkIn';
  const isCheckOutOpen = state.isOpen && state.step === 'checkOut';

  return (
    <div ref={rootRef} className="contents">
      <DateField
        label={COPY.checkInLabel}
        value={dates.checkIn}
        status={{ isExpanded: isCheckInOpen, isInvalid: isCheckInInvalid }}
        onClick={() => actions.handleFieldClick('checkIn')}
        buttonRef={checkInRef}
        appearance={appearance}
      >
        {isCheckInOpen && (
          <DateRangePanel
            dates={dates}
            controller={controller}
            panelRef={panelRef}
            placement={state.placement}
            className="left-0"
          />
        )}
      </DateField>
      <DateField
        label={COPY.checkOutLabel}
        value={dates.checkOut}
        status={{ isExpanded: isCheckOutOpen, isInvalid: isCheckOutInvalid }}
        onClick={() => actions.handleFieldClick('checkOut')}
        buttonRef={checkOutRef}
        appearance={appearance}
      >
        {isCheckOutOpen && (
          <DateRangePanel
            dates={dates}
            controller={controller}
            panelRef={panelRef}
            placement={state.placement}
            className={isPanelEndAligned ? 'right-0' : 'left-0'}
          />
        )}
      </DateField>
    </div>
  );
};
