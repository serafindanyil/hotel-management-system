import type { HotelSettings } from './hotel-settings.js';

export abstract class HotelSettingsRepository {
  abstract get(): Promise<HotelSettings>;

  abstract save(settings: HotelSettings): Promise<void>;
}
