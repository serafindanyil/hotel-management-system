import type { HotelSettings } from '../domain/hotel-settings.js';

export type HotelSettingsView = {
  checkInHour: number;
  checkOutHour: number;
  cancellationWindowHours: number;
  bonusRateUah: number;
};

export const toHotelSettingsView = (settings: HotelSettings): HotelSettingsView => ({
  checkInHour: settings.checkInHour,
  checkOutHour: settings.checkOutHour,
  cancellationWindowHours: settings.cancellationWindowHours,
  bonusRateUah: settings.bonusRateUah,
});
