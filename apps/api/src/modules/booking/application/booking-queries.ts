import type { Actor } from '../domain/booking-status.js';
import type { CalendarDate } from '../../../shared/calendar-date.js';
import type { BookingView, FrontDeskView } from './booking-view.js';

import { Injectable } from '@nestjs/common';

import { GuestDirectory } from '../../identity/index.js';

import { BookingRepository } from '../domain/booking-repository.js';
import { BookingNotFoundError } from './booking-not-found-error.js';
import { BookingViewAssembler } from './booking-view-assembler.js';

import { Clock } from '../../../shared/clock.js';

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

  // A guest who is not the owner gets the reply of a missing booking.
  async getOne(id: string, actor: Actor): Promise<BookingView> {
    const booking = await this.bookings.findById(id);
    if (booking === null) throw new BookingNotFoundError();
    if (actor.role !== 'MANAGER' && booking.guestId !== actor.userId) {
      throw new BookingNotFoundError();
    }
    const [view] = await this.views.assemble([booking]);
    return view;
  }

  // The pending bookings that have not ended on the date (the hotel's today by default), with the
  // guest's email.
  async frontDesk(date: CalendarDate = this.clock.today()): Promise<FrontDeskView> {
    const bookings = await this.bookings.findPendingEndingAfter(date);
    const views = await this.views.assemble(bookings);
    const emails = await this.guests.emailsOf([...new Set(bookings.map((booking) => booking.guestId))]);
    return {
      date,
      pending: views.map((view, index) => ({
        ...view,
        guestEmail: emails.get(bookings[index].guestId) ?? null,
      })),
    };
  }
}
