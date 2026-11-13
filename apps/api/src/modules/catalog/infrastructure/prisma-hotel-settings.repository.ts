import type { HotelSettings as HotelSettingsRecord } from '../../../generated/prisma/client.js';
import type { HotelSettingsRepository } from '../domain/hotel-settings-repository.js';

import { Injectable } from '@nestjs/common';

import { HotelSettings } from '../domain/hotel-settings.js';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

const SETTINGS_ID = 1;

const toDomain = (record: HotelSettingsRecord): HotelSettings =>
  HotelSettings.restore({
    checkInHour: record.checkInHour,
    checkOutHour: record.checkOutHour,
    cancellationWindowHours: record.cancellationWindowHours,
    bonusRateUah: record.bonusRateUah,
  });

@Injectable()
export class PrismaHotelSettingsRepository implements HotelSettingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async get(): Promise<HotelSettings> {
    return toDomain(await this.prisma.hotelSettings.findUniqueOrThrow({ where: { id: SETTINGS_ID } }));
  }

  async save(settings: HotelSettings): Promise<void> {
    await this.prisma.hotelSettings.update({
      where: { id: SETTINGS_ID },
      data: {
        checkInHour: settings.checkInHour,
        checkOutHour: settings.checkOutHour,
        cancellationWindowHours: settings.cancellationWindowHours,
        bonusRateUah: settings.bonusRateUah,
      },
    });
  }
}
