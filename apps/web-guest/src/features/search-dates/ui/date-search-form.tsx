'use client';

import type { DateSearchFormProps } from '../types/search-dates';

import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui';

import { useDateSearch } from '../model/use-date-search';
import { DateRangeMessage } from './date-range-message';
import { StayDatesField } from './stay-dates-field';

const FIELD_CLASS = 'lg:col-span-4';
const FORM_CLASS =
  'flex flex-col gap-md rounded-sm bg-surface-100 p-md lg:grid lg:grid-cols-12 lg:items-end lg:p-lg';

export const DateSearchForm = ({
  submitLabel,
  initialDates,
  currentQuery,
  labelSize,
  className,
}: DateSearchFormProps) => {
  const { state, actions } = useDateSearch({ initialDates, currentQuery });

  return (
    <form onSubmit={actions.handleSubmit} noValidate className={cn(FORM_CLASS, className)}>
      <StayDatesField
        dates={state.dates}
        onChange={actions.handleDatesChange}
        isInvalid={state.isRangeError}
        labelSize={labelSize}
        className={FIELD_CLASS}
      />
      <Button type="submit" isFullWidth className={FIELD_CLASS}>
        {submitLabel}
      </Button>
      <DateRangeMessage isInvalid={state.isRangeError} className="-mt-md lg:col-span-12" />
    </form>
  );
};
