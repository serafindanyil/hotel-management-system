const CREATED_AT_LOCALE = 'en-GB';

const CREATED_AT_FORMAT = {
  dateStyle: 'medium',
  timeStyle: 'short',
} as const satisfies Intl.DateTimeFormatOptions;

export const formatCreatedAt = (isoInstant: string): string => {
  const date = new Date(isoInstant);
  if (Number.isNaN(date.getTime())) return isoInstant;
  return date.toLocaleString(CREATED_AT_LOCALE, CREATED_AT_FORMAT);
};
