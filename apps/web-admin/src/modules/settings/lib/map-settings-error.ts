import type { SettingsFieldName, SettingsFormFailure } from '../types/settings-types';

import type { ApiError } from '@/shared/api';

import { mapFormError } from '@/shared/lib';

import { SETTINGS_ERROR_FALLBACK } from '../config/settings-copy';
import { SETTINGS_FIELD_NAMES } from '../config/settings-fields';

const API_FIELD_MAP = {
  checkInHour: 'checkInHour',
  checkOutHour: 'checkOutHour',
  cancellationWindowHours: 'cancellationWindowHours',
  bonusRateUah: 'bonusRateUah',
} as const satisfies Record<string, SettingsFieldName>;

const findNamedField = (message: string): SettingsFieldName | undefined =>
  SETTINGS_FIELD_NAMES.find((name) => message.startsWith(`${name} `));

const mapNamedField = (error: ApiError): SettingsFormFailure | undefined => {
  if (error.fieldErrors?.length) return undefined;
  const name = findNamedField(error.message);
  return name ? { fieldErrors: { [name]: error.message } } : undefined;
};

export const mapSettingsError = (error: unknown): SettingsFormFailure =>
  mapFormError(error, {
    fieldMap: API_FIELD_MAP,
    fallback: SETTINGS_ERROR_FALLBACK,
    mapApiError: mapNamedField,
  });
