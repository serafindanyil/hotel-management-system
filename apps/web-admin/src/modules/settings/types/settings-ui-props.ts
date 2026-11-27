import type { ReactNode } from 'react';
import type { SettingsFieldName, SettingsSectionId } from './settings-types';

import type { HotelSettingsResponse } from '@/shared/types';

export type SettingsFormFieldsProps = { settings: HotelSettingsResponse };

export type SettingsSectionCardProps = {
  sectionId: SettingsSectionId;
  children: ReactNode;
};

export type SettingsFieldProps = {
  name: SettingsFieldName;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};
