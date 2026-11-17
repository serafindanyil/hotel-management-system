import type { Money } from '../../../shared/money.js';
import type { RoomCategory } from '../domain/room-category.js';
import type { RoomSearchFilter } from '../domain/room-repository.js';
import type { PricingUnit, ServiceKind } from '../domain/service-kind.js';
import type { RoomPhotoView } from './room-view.js';

// What the booking context needs to price and place a stay in a room on sale.
export type BookableRoom = { id: string; number: string; nightlyPrice: Money; capacity: number };

// What the booking context needs to price an extra on sale.
export type BookableService = {
  id: string;
  name: string;
  kind: ServiceKind;
  unit: PricingUnit;
  price: Money;
};

// A room as a booking screen names it, whether or not it is still on sale.
export type RoomLabel = {
  id: string;
  number: string;
  category: RoomCategory;
  firstPhoto: RoomPhotoView | null;
};

// A service as a booking screen names it, whether or not it is still on sale.
export type ServiceLabel = { id: string; name: string; kind: ServiceKind };

// The catalog room filters, for rooms on sale only, minus the rooms in `excludedIds`.
export type RoomSearch = Omit<RoomSearchFilter, 'includeOffSale' | 'excludedIds'> & {
  excludedIds: readonly string[];
};
