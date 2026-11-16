const FIELD_DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatFieldDate = (isoDate: string): string =>
  FIELD_DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
