import type { HotelSettingsResponse, UpdateSettingsRequest } from '@/shared/types';
import type { SettingsFormValues } from '../types/settings-types';

export const buildSettingsFormValues = (settings: HotelSettingsResponse): SettingsFormValues => ({
  checkInHour: String(settings.checkInHour),
  checkOutHour: String(settings.checkOutHour),
  cancellationWindowHours: String(settings.cancellationWindowHours),
  bonusRateUah: String(settings.bonusRateUah),
});

export const buildSettingsRequest = (values: SettingsFormValues): UpdateSettingsRequest => ({
  checkInHour: Number(values.checkInHour),
  checkOutHour: Number(values.checkOutHour),
  cancellationWindowHours: Number(values.cancellationWindowHours),
  bonusRateUah: Number(values.bonusRateUah),
});
