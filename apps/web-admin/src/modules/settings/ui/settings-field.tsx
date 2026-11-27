import type { SettingsFieldProps } from '../types/settings-ui-props';

import { TextField } from '@/shared/ui';

import { SETTINGS_FIELD_LABELS } from '../config/settings-copy';

export const SettingsField = ({ name, ...props }: SettingsFieldProps) => (
  <TextField
    label={SETTINGS_FIELD_LABELS[name]}
    isRequired
    inputMode="numeric"
    name={name}
    {...props}
  />
);
