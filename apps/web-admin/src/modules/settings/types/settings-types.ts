import type { FormFailure, HotelSettingsResponse } from '@/shared/types';

export type SettingsFieldName = keyof HotelSettingsResponse;

export type SettingsFormValues = Record<SettingsFieldName, string>;

export type SettingsFormFailure = FormFailure<SettingsFieldName>;

export type SettingsSectionId = 'stay' | 'cancellation' | 'bonus';
