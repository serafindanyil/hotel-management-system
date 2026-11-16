import type { ReactNode, RefObject } from 'react';

export type SearchDates = { checkIn: string; checkOut: string };

export type DateSearchOptions = {
  initialDates?: SearchDates;
  currentQuery?: string;
};

export type DateSearchFormProps = DateSearchOptions & {
  submitLabel: string;
  className?: string;
};

export type DateFieldStatus = { isExpanded: boolean; isInvalid: boolean };

export type DateFieldProps = {
  label: string;
  value: string;
  status: DateFieldStatus;
  onClick: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
  className?: string;
  children?: ReactNode;
};

export type DateRangeFieldsProps = {
  dates: SearchDates;
  onChange: (dates: SearchDates) => void;
  isCheckInInvalid?: boolean;
  isCheckOutInvalid?: boolean;
  isPanelEndAligned?: boolean;
  fieldClassName?: string;
};
