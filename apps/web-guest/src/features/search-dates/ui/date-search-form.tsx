'use client';

import type { DateSearchFormProps } from '../types/search-dates';

import { cn } from '@/shared/lib';
import { Button, Icon } from '@/shared/ui';

import { SEARCH_DATES_COPY as COPY } from '../config/search-dates-copy';
import { useDateSearch } from '../model/use-date-search';
import { DateField } from './date-field';

const FIELD_CLASS = 'lg:col-span-4';
const FORM_CLASS =
  'flex flex-col gap-md rounded-sm bg-surface-100 p-md lg:grid lg:grid-cols-12 lg:items-end lg:p-lg';

export const DateSearchForm = ({
  submitLabel,
  initialDates,
  currentQuery,
  className,
}: DateSearchFormProps) => {
  const { state, actions } = useDateSearch({ initialDates, currentQuery });

  return (
    <form onSubmit={actions.handleSubmit} noValidate className={cn(FORM_CLASS, className)}>
      <DateField
        label={COPY.checkInLabel}
        value={state.dates.checkIn}
        onChange={actions.handleCheckInChange}
        className={FIELD_CLASS}
      />
      <DateField
        label={COPY.checkOutLabel}
        value={state.dates.checkOut}
        onChange={actions.handleCheckOutChange}
        isInvalid={state.isRangeError}
        className={FIELD_CLASS}
      />
      <Button type="submit" isFullWidth className={FIELD_CLASS}>
        {submitLabel}
      </Button>
      {state.isRangeError && (
        <p role="alert" className="flex items-center gap-xs text-body-sm text-error-500 lg:col-span-12">
          <Icon name="error" className="size-4 shrink-0" />
          {COPY.dateRangeError}
        </p>
      )}
    </form>
  );
};
