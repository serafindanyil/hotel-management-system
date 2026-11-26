import type { AuthEmailFieldProps } from '../types/auth-ui-props';

import { TextField } from '@/shared/ui';

export const AuthEmailField = (props: AuthEmailFieldProps) => (
  <TextField type="email" autoComplete="email" autoFocus isRequired {...props} />
);
