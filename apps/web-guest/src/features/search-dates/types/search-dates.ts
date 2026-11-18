import type { RefObject } from 'react';

export type SearchDates = { checkIn: string; checkOut: string };

export type StaySearch =
  | { kind: 'undated' }
  | { kind: 'invalid' }
  | { kind: 'dated'; dates: SearchDates };

export type StayDatesState = {
  dates: SearchDates;
  setDates: (dates: SearchDates) => void;
};

export type DateSearchOptions = {
  initialDates?: SearchDates;
  currentQuery?: string;
};

export type DateLabelSize = 'sm' | 'md';

export type DateSearchFormProps = DateSearchOptions & {
  submitLabel: string;
  labelSize?: DateLabelSize;
  className?: string;
};

export type StayDatesFieldProps = {
  dates: SearchDates;
  onChange: (dates: SearchDates) => void;
  isInvalid?: boolean;
  labelSize?: DateLabelSize;
  className?: string;
  buttonRef?: RefObject<HTMLButtonElement | null>;
};

export type DateRangeMessageProps = { isInvalid: boolean; className?: string };
