const SINGULAR_COUNT = 1;

export const pluralize = (count: number, singular: string, plural: string): string =>
  count === SINGULAR_COUNT ? singular : plural;
