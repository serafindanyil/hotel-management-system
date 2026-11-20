import type { RoomLabel, ServiceLabel } from '../../catalog/index.js';
import type { Booking } from '../domain/booking.js';
import type { BookingView } from './booking-view.js';

import { Injectable } from '@nestjs/common';

import { CatalogFacade } from '../../catalog/index.js';

import { CancellationPolicy } from '../domain/cancellation-policy.js';

import { Clock } from '../../../shared/clock.js';

const indexById = <T extends { id: string }>(items: readonly T[]): Map<string, T> =>
  new Map(items.map((item) => [item.id, item]));

const findLabel = <T>(labels: Map<string, T>, id: string): T => {
  const label = labels.get(id);
  if (label === undefined) throw new Error(`No label for ${id}`);
  return label;
};

// Turns bookings into the views a reply is built from, naming rooms and services through the catalog.
@Injectable()
export class BookingViewAssembler {
  constructor(
    private readonly catalog: CatalogFacade,
    private readonly clock: Clock,
  ) {}

  async assembleOne(booking: Booking): Promise<BookingView> {
    const [view] = await this.assemble([booking]);
    return view;
  }

  async assemble(bookings: readonly Booking[]): Promise<BookingView[]> {
    const rooms = indexById(await this.catalog.describeRooms(bookings.map((booking) => booking.roomId)));
    const services = indexById(
      await this.catalog.describeServices(
        bookings.flatMap((booking) => booking.lines.map((line) => line.serviceId)),
      ),
    );
    const policy = await this.readPolicy(bookings);
    return bookings.map((booking) => this.toView(booking, rooms, services, policy));
  }

  // The settings are read only when a confirmed booking needs them.
  private async readPolicy(bookings: readonly Booking[]): Promise<CancellationPolicy | null> {
    if (!bookings.some((booking) => booking.status === 'CONFIRMED')) return null;
    const settings = await this.catalog.getSettings();
    return CancellationPolicy.fromSettings(settings, this.clock.timeZone);
  }

  private toView(
    booking: Booking,
    rooms: Map<string, RoomLabel>,
    services: Map<string, ServiceLabel>,
    policy: CancellationPolicy | null,
  ): BookingView {
    const room = findLabel(rooms, booking.roomId);
    return {
      id: booking.id,
      status: booking.status,
      room: { id: room.id, number: room.number, category: room.category, firstPhoto: room.firstPhoto },
      checkIn: booking.stay.checkIn.toString(),
      checkOut: booking.stay.checkOut.toString(),
      nights: booking.stay.nights(),
      guests: booking.guests,
      nightlyRate: booking.nightlyRate,
      services: booking.lines.map((line) => {
        const service = findLabel(services, line.serviceId);
        return {
          serviceId: line.serviceId,
          name: service.name,
          kind: service.kind,
          unit: line.unit,
          unitPrice: line.unitPrice,
          amount: line.amount,
        };
      }),
      total: booking.total,
      createdAt: booking.createdAt,
      freeCancellationUntil:
        booking.status === 'CONFIRMED' && policy !== null
          ? policy.deadline(booking.stay.checkIn)
          : null,
    };
  }
}
