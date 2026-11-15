import type { TextFieldProps } from '@/shared/types';

import { FieldFrame } from './field-frame';
import { Input } from './input';

export const TextField = ({ label, error, isRequired, ...props }: TextFieldProps) => (
  <FieldFrame label={label} error={error} isRequired={isRequired}>
    {(control) => <Input {...props} {...control} />}
  </FieldFrame>
);
