import type { SettingsFieldName, SettingsSectionId } from '../types/settings-types';

export const SETTINGS_FIELD_NAMES = [
  'checkInHour',
  'checkOutHour',
  'cancellationWindowHours',
  'bonusRateUah',
] as const satisfies readonly SettingsFieldName[];

export const SETTINGS_SECTIONS = [
  { id: 'stay', fieldNames: ['checkInHour', 'checkOutHour'] },
  { id: 'cancellation', fieldNames: ['cancellationWindowHours'] },
  { id: 'bonus', fieldNames: ['bonusRateUah'] },
] as const satisfies readonly {
  id: SettingsSectionId;
  fieldNames: readonly SettingsFieldName[];
}[];
