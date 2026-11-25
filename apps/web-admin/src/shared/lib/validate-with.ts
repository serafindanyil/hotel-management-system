import type { ZodType } from 'zod';

export const validateWith = <TSchema extends ZodType>(schema: TSchema) => ({
  onChange: schema,
  onBlur: schema,
  onSubmit: schema,
});
