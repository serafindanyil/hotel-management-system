import type { ChangeEventHandler } from 'react';

export type SearchDates = { checkIn: string; checkOut: string };

export type DateSearchOptions = {
  initialDates?: SearchDates;
  currentQuery?: string;
};

export type DateSearchFormProps = DateSearchOptions & {
  submitLabel: string;
  className?: string;
};

export type DateFieldProps = {
  label: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  isInvalid?: boolean;
  className?: string;
};
