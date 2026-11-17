import type {
  BookableRoom,
  BookableService,
  RoomLabel,
  RoomSearch,
  ServiceLabel,
} from './catalog-contract.js';
import type { HotelSettingsView } from './hotel-settings-view.js';
import type { RoomSummaryView } from './room-view.js';

import { Injectable } from '@nestjs/common';

import { AdditionalServiceRepository } from '../domain/additional-service-repository.js';
import { RoomRepository } from '../domain/room-repository.js';
import { RoomNotBookableError, ServiceNotBookableError } from './catalog-errors.js';
import { HotelSettingsService } from './hotel-settings.service.js';
import { toRoomPhotoView, toRoomSummaryView } from './room-view.js';

// The catalog's one entry point for other contexts; it returns contract types only.
@Injectable()
export class CatalogFacade {
  constructor(
    private readonly rooms: RoomRepository,
    private readonly services: AdditionalServiceRepository,
    private readonly settings: HotelSettingsService,
  ) {}

  async getBookableRoom(roomId: string): Promise<BookableRoom> {
    const room = await this.rooms.findById(roomId);
    if (room === null || !room.onSale) throw new RoomNotBookableError();
    return {
      id: room.id,
      number: room.number,
      nightlyPrice: room.nightlyPrice,
      capacity: room.capacity,
    };
  }

  // Returned in the order of `ids`.
  async getServicesOnSale(ids: readonly string[]): Promise<BookableService[]> {
    if (ids.length === 0) return [];
    const found = new Map(
      (await this.services.findByIds(ids)).map((service) => [service.id, service]),
    );
    return ids.map((id) => {
      const service = found.get(id);
      if (service === undefined || !service.onSale) throw new ServiceNotBookableError(id);
      return {
        id: service.id,
        name: service.name,
        kind: service.kind,
        unit: service.unit,
        price: service.price,
      };
    });
  }

  async searchRooms(search: RoomSearch): Promise<RoomSummaryView[]> {
    const rooms = await this.rooms.search({ ...search, includeOffSale: false });
    return rooms.map(toRoomSummaryView);
  }

  getSettings(): Promise<HotelSettingsView> {
    return this.settings.read();
  }

  // Rooms off sale are included; an unknown id is skipped.
  async describeRooms(ids: readonly string[]): Promise<RoomLabel[]> {
    if (ids.length === 0) return [];
    const rooms = await this.rooms.findByIds(ids);
    return rooms.map((room) => ({
      id: room.id,
      number: room.number,
      category: room.category,
      firstPhoto: room.photos[0] === undefined ? null : toRoomPhotoView(room.photos[0]),
    }));
  }

  // Services off sale are included; an unknown id is skipped.
  async describeServices(ids: readonly string[]): Promise<ServiceLabel[]> {
    if (ids.length === 0) return [];
    const services = await this.services.findByIds(ids);
    return services.map((service) => ({ id: service.id, name: service.name, kind: service.kind }));
  }
}
