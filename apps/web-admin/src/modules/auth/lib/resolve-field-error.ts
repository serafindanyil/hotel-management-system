type FieldMeta = { isTouched: boolean; errors: unknown[] };

const hasMessage = (issue: unknown): issue is { message: string } =>
  typeof issue === 'object' &&
  issue !== null &&
  'message' in issue &&
  typeof issue.message === 'string';

export const resolveFieldError = ({ isTouched, errors }: FieldMeta): string | undefined => {
  if (!isTouched) return undefined;
  return errors.find(hasMessage)?.message;
};
