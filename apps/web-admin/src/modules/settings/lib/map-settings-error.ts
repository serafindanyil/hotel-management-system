import type { SettingsFieldName, SettingsFormFailure } from '../types/settings-types';

import { ApiError } from '@/shared/api';
import { mapApiFieldErrors } from '@/shared/lib';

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

const mapApiError = (error: ApiError): SettingsFormFailure => {
  if (error.fieldErrors?.length) return mapApiFieldErrors(error, API_FIELD_MAP);
  const name = findNamedField(error.message);
  if (name) return { fieldErrors: { [name]: error.message } };
  return { fieldErrors: {}, message: error.message };
};

export const mapSettingsError = (error: unknown): SettingsFormFailure => {
  if (error instanceof ApiError) return mapApiError(error);
  if (error instanceof Error) return { fieldErrors: {}, message: error.message };
  return { fieldErrors: {}, message: SETTINGS_ERROR_FALLBACK };
};
