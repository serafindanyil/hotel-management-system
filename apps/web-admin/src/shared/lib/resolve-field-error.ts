type FieldMeta = { isTouched: boolean; isDirty: boolean; errors: unknown[] };

const hasMessage = (issue: unknown): issue is { message: string } =>
  typeof issue === 'object' &&
  issue !== null &&
  'message' in issue &&
  typeof issue.message === 'string';

const shouldShowFieldError = ({ isTouched, isDirty }: Pick<FieldMeta, 'isTouched' | 'isDirty'>) =>
  isDirty || isTouched;

export const resolveFieldError = (meta: FieldMeta): string | undefined => {
  if (!shouldShowFieldError(meta)) return undefined;
  return meta.errors.find(hasMessage)?.message;
};
