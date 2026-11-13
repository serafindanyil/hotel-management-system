import type { HotelSettingsResponse } from '@/shared/types';

export type PublicSettings = Pick<
  HotelSettingsResponse,
  'checkInHour' | 'checkOutHour' | 'cancellationWindowHours'
>;
