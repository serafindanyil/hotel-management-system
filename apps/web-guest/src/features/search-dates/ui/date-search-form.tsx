'use client';

import type { DateSearchFormProps } from '../types/search-dates';

import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui';

import { useDateSearch } from '../model/use-date-search';
import { DateRangeMessage } from './date-range-message';
import { StayDatesField } from './stay-dates-field';

const SUBMIT_CLASS = 'lg:w-auto lg:px-xl';
const MESSAGE_CLASS = '-mt-md';
const FORM_CLASS = 'flex flex-col gap-md rounded-sm bg-surface-100 p-md pb-0 lg:w-fit';
const FIELDS_CLASS = 'flex flex-col gap-md lg:flex-row lg:items-end';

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
      <div className={FIELDS_CLASS}>
        <StayDatesField
          dates={state.dates}
          onChange={actions.handleDatesChange}
          isInvalid={state.isRangeError}
          labelSize={labelSize}
        />
        <Button type="submit" isFullWidth className={SUBMIT_CLASS}>
          {submitLabel}
        </Button>
      </div>
      <DateRangeMessage isInvalid={state.isRangeError} className={MESSAGE_CLASS} />
    </form>
  );
};
