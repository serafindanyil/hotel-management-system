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

export type StayDatesFieldProps = {
  dates: SearchDates;
  onChange: (dates: SearchDates) => void;
  isInvalid?: boolean;
  labelSize?: DateLabelSize;
  className?: string;
};

export type DateRangeMessageProps = { isInvalid: boolean; className?: string };
