import { Module } from '@nestjs/common';

import { CatalogFacade } from './application/catalog-facade.js';
import { AdditionalServiceService } from './application/additional-service.service.js';
import { PhotoStorage } from './application/ports/photo-storage.js';
import { HotelSettingsService } from './application/hotel-settings.service.js';
import { RoomQueries } from './application/room-queries.js';
import { RoomService } from './application/room.service.js';
import { AdditionalServiceRepository } from './domain/additional-service-repository.js';
import { PrismaAdditionalServiceRepository } from './infrastructure/prisma-additional-service.repository.js';
import { HotelSettingsRepository } from './domain/hotel-settings-repository.js';
import { PrismaHotelSettingsRepository } from './infrastructure/prisma-hotel-settings.repository.js';
import { R2PhotoStorage } from './infrastructure/r2-photo-storage.js';
import { RoomRepository } from './domain/room-repository.js';
import { PrismaRoomRepository } from './infrastructure/prisma-room.repository.js';
import { RoomResponseMapper } from './presentation/room-response-mapper.js';
import { RoomManagementController } from './presentation/room-management.controller.js';
import { RoomPhotosController } from './presentation/room-photos.controller.js';
import { RoomsController } from './presentation/rooms.controller.js';
import { ServiceManagementController } from './presentation/service-management.controller.js';
import { ServicesController } from './presentation/services.controller.js';
import { SettingsController } from './presentation/settings.controller.js';

@Module({
  controllers: [
    SettingsController,
    RoomsController,
    RoomManagementController,
    RoomPhotosController,
    ServicesController,
    ServiceManagementController,
  ],
  providers: [
    { provide: HotelSettingsRepository, useClass: PrismaHotelSettingsRepository },
    HotelSettingsService,
    { provide: RoomRepository, useClass: PrismaRoomRepository },
    { provide: PhotoStorage, useClass: R2PhotoStorage },
    RoomQueries,
    RoomService,
    RoomResponseMapper,
    { provide: AdditionalServiceRepository, useClass: PrismaAdditionalServiceRepository },
    AdditionalServiceService,
    CatalogFacade,
  ],
  exports: [CatalogFacade, RoomResponseMapper],
})
export class CatalogModule {}
