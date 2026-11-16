import type { ReactNode, RefObject } from 'react';

export type SearchDates = { checkIn: string; checkOut: string };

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

export type DateFieldStatus = { isExpanded: boolean; isInvalid: boolean };

export type DateFieldAppearance = { labelSize?: DateLabelSize; className?: string };

export type DateFieldProps = {
  label: string;
  value: string;
  status: DateFieldStatus;
  onClick: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
  appearance?: DateFieldAppearance;
  children?: ReactNode;
};

export type DateRangeFieldsProps = {
  dates: SearchDates;
  onChange: (dates: SearchDates) => void;
  isCheckInInvalid?: boolean;
  isCheckOutInvalid?: boolean;
  isPanelEndAligned?: boolean;
  labelSize?: DateLabelSize;
  fieldClassName?: string;
};

export type DateRangeMessageProps = { isInvalid: boolean; className?: string };
