import type { RoomSearchFilter } from '../domain/room-repository.js';
import type { RoomDetailsView, RoomSummaryView } from './room-view.js';

import { Injectable } from '@nestjs/common';

import { RoomNotFoundError } from '../domain/errors.js';
import { RoomRepository } from '../domain/room-repository.js';
import { toRoomDetailsView, toRoomSummaryView } from './room-view.js';

import { ForbiddenError } from '../../../shared/forbidden-error.js';

export type RoomViewer = { isManager: boolean };

export type RoomListCriteria = Omit<RoomSearchFilter, 'includeOffSale'> & {
  includeOffSale?: boolean;
};

@Injectable()
export class RoomQueries {
  constructor(private readonly rooms: RoomRepository) {}

  async list(criteria: RoomListCriteria, viewer: RoomViewer): Promise<RoomSummaryView[]> {
    const includeOffSale = criteria.includeOffSale ?? false;
    if (includeOffSale && !viewer.isManager) throw new ForbiddenError();
    const rooms = await this.rooms.search({ ...criteria, includeOffSale });
    return rooms.map(toRoomSummaryView);
  }

  // A room off sale is hidden from everyone but a manager, as if it did not exist.
  async get(id: string, viewer: RoomViewer): Promise<RoomDetailsView> {
    const room = await this.rooms.findById(id);
    if (room === null || (!room.onSale && !viewer.isManager)) throw new RoomNotFoundError();
    return toRoomDetailsView(room);
  }
}
