import type { HotelSettingsValues } from '../domain/hotel-settings.js';
import type { HotelSettingsView } from './hotel-settings-view.js';

import { Injectable, Logger } from '@nestjs/common';

import { HotelSettingsRepository } from '../domain/hotel-settings-repository.js';
import { toHotelSettingsView } from './hotel-settings-view.js';

@Injectable()
export class HotelSettingsService {
  private readonly logger = new Logger(HotelSettingsService.name);

  constructor(private readonly settings: HotelSettingsRepository) {}

  async read(): Promise<HotelSettingsView> {
    return toHotelSettingsView(await this.settings.get());
  }

  async save(values: HotelSettingsValues, userId: string | null): Promise<HotelSettingsView> {
    const settings = await this.settings.get();
    settings.update(values);
    await this.settings.save(settings);
    this.logger.log({ msg: 'settings saved', userId, objectId: 'hotel-settings' });
    return toHotelSettingsView(settings);
  }
}
