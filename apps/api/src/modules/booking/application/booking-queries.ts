import type { Actor } from '../domain/booking-status.js';
import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { Booking } from '../domain/booking.js';
import type {
  BookingDetailsView,
  BookingHistoryEntryView,
  BookingView,
  FrontDeskBookingView,
  FrontDeskView,
} from './booking-view.js';

import { Injectable } from '@nestjs/common';

import { GuestDirectory } from '../../identity/index.js';

import { BookingRepository } from '../domain/booking-repository.js';
import { BookingViewAssembler } from './booking-view-assembler.js';
import { loadVisibleBooking } from './load-booking.js';

import { Clock } from '../../../shared/clock.js';

// The repository returns the rows ordered by the date; the room number lives in the catalog, so a stable
// sort on the date, then the room number, runs after the views name the rooms.
const sortByDateThenRoom = (
  views: FrontDeskBookingView[],
  dateOf: (view: FrontDeskBookingView) => string,
): FrontDeskBookingView[] =>
  [...views].sort(
    (a, b) =>
      dateOf(a).localeCompare(dateOf(b)) ||
      a.room.number.localeCompare(b.room.number, undefined, { numeric: true }),
  );

// The reads of bookings: a caller's own, one booking for its owner or a manager, and the front desk's list.
@Injectable()
export class BookingQueries {
  constructor(
    private readonly bookings: BookingRepository,
    private readonly views: BookingViewAssembler,
    private readonly guests: GuestDirectory,
    private readonly clock: Clock,
  ) {}

  async listMine(actor: Actor): Promise<BookingView[]> {
    return this.views.assemble(await this.bookings.findForGuest(actor.userId));
  }

  // One booking with its history, for its owner or a manager; a guest who is not the owner gets the
  // reply of a missing booking. Only a manager also gets each entry's actor and the guest's email.
  async getDetails(id: string, actor: Actor): Promise<BookingDetailsView> {
    const booking = await loadVisibleBooking(this.bookings, id, actor);
    const [view, entries] = await Promise.all([
      this.views.assembleOne(booking),
      this.bookings.historyOf(booking.id),
    ]);
    const history: BookingHistoryEntryView[] = entries.map((entry) => ({
      action: entry.action,
      actorRole: entry.actor.role,
      at: entry.at,
    }));
    if (actor.role !== 'MANAGER') return { ...view, history };
    const emails = await this.guests.emailsOf([booking.guestId]);
    return {
      ...view,
      history: history.map((entry, index) => ({ ...entry, actorId: entries[index].actor.userId })),
      guestEmail: emails.get(booking.guestId) ?? null,
    };
  }

  // The front desk's four lists for the date (the hotel's today by default), each booking with the
  // guest's email: pending bookings that have not ended, arrivals, guests in the hotel and departures.
  async frontDesk(date: CalendarDate = this.clock.today()): Promise<FrontDeskView> {
    const [pending, arrivals, inHouse, departures] = await Promise.all([
      this.bookings.findPendingEndingAfter(date),
      this.bookings.findArrivals(date),
      this.bookings.findInHouse(date),
      this.bookings.findDepartures(date),
    ]);
    const emails = await this.guests.emailsOf([
      ...new Set([...pending, ...arrivals, ...inHouse, ...departures].map((booking) => booking.guestId)),
    ]);
    const [pendingViews, arrivalViews, inHouseViews, departureViews] = await Promise.all(
      [pending, arrivals, inHouse, departures].map((list) => this.withEmails(list, emails)),
    );
    return {
      date,
      pending: pendingViews,
      arrivals: sortByDateThenRoom(arrivalViews, (view) => view.checkIn),
      inHouse: sortByDateThenRoom(inHouseViews, (view) => view.checkOut),
      departures: sortByDateThenRoom(departureViews, (view) => view.checkOut),
    };
  }

  private async withEmails(
    bookings: readonly Booking[],
    emails: ReadonlyMap<string, string | null>,
  ): Promise<FrontDeskBookingView[]> {
    const views = await this.views.assemble(bookings);
    return views.map((view, index) => ({
      ...view,
      guestEmail: emails.get(bookings[index].guestId) ?? null,
    }));
  }
}
