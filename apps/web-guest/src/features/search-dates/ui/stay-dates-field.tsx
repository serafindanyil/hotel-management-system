'use client';

import type { DateLabelSize, StayDatesFieldProps } from '../types/search-dates';

import { useId, useRef } from 'react';

import { cn } from '@/shared/lib';
import { Icon } from '@/shared/ui';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { formatStayDatesValue } from '../lib/format-stay-dates-value';
import { useDateRangePicker } from '../model/use-date-range-picker';
import { DateRangePanel } from './date-range-panel';

const ROOT_CLASS = 'relative flex w-full shrink-0 lg:w-stay-field flex-col gap-xs';
const BUTTON_CLASS =
  'flex h-touch-target w-full items-center rounded-sm border border-neutral-200 bg-surface-100 pl-10 pr-3 text-left text-body-md text-neutral-400 focus:border-primary-300 focus:outline-none focus:ring-0';
const INVALID_BUTTON_CLASS = 'border-error-500';
const PLACEHOLDER_CLASS = 'text-neutral-300';
const LABEL_CLASSES = {
  sm: 'text-label-sm text-neutral-400',
  md: 'text-label-md text-neutral-400',
} as const satisfies Record<DateLabelSize, string>;

export const StayDatesField = ({
  dates,
  onChange,
  isInvalid = false,
  labelSize = 'sm',
  className,
  buttonRef,
}: StayDatesFieldProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const ownButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const fieldRef = buttonRef ?? ownButtonRef;
  const controller = useDateRangePicker({ dates, onChange, refs: { rootRef, fieldRef, panelRef } });
  const { state, actions } = controller;
  const labelId = useId();
  const buttonId = useId();
  const value = formatStayDatesValue(dates);

  return (
    <div ref={rootRef} className={cn(ROOT_CLASS, className)}>
      <label id={labelId} htmlFor={buttonId} className={LABEL_CLASSES[labelSize]}>
        {COPY.stayDatesLabel}
      </label>
      <span className="relative flex items-center">
        <Icon name="calendar" className="pointer-events-none absolute left-3 size-5 text-primary-300" />
        <button
          ref={fieldRef}
          id={buttonId}
          type="button"
          onClick={actions.handleFieldClick}
          aria-labelledby={`${labelId} ${buttonId}`}
          aria-haspopup="dialog"
          aria-expanded={state.isOpen}
          className={cn(BUTTON_CLASS, isInvalid && INVALID_BUTTON_CLASS)}
        >
          <span className={cn(!value && PLACEHOLDER_CLASS)}>{value || COPY.addDates}</span>
        </button>
      </span>
      {state.isOpen && (
        <DateRangePanel
          dates={dates}
          controller={controller}
          panelRef={panelRef}
          placement={state.placement}
          className="left-0"
        />
      )}
    </div>
  );
};
