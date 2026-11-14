import type { SettingsFieldName } from '../types/settings-types';

export const SETTINGS_FIELD_NAMES = [
  'checkInHour',
  'checkOutHour',
  'cancellationWindowHours',
  'bonusRateUah',
] as const satisfies readonly SettingsFieldName[];
