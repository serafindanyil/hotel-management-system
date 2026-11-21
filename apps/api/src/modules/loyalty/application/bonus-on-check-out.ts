import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import { GuestCheckedOut } from '../../booking/index.js';
import { CatalogFacade } from '../../catalog/index.js';

import { BonusPolicy } from '../domain/bonus-policy.js';
import { BonusAccountRepository } from '../domain/bonus-account-repository.js';

import { CalendarDate } from '../../../shared/calendar-date.js';
import { Clock } from '../../../shared/clock.js';
import { getErrorClass } from '../../../shared/error-class.js';

// Credits a registered guest's stay when it ends; a failure is logged and never reaches the check-out.
@Injectable()
export class BonusOnCheckOut {
  private readonly logger = new Logger(BonusOnCheckOut.name);

  constructor(
    private readonly accounts: BonusAccountRepository,
    private readonly catalog: CatalogFacade,
    private readonly clock: Clock,
  ) {}

  @OnEvent(GuestCheckedOut.name)
  async handle(event: GuestCheckedOut): Promise<void> {
    try {
      if (event.guestId === null || event.guestId === '') return;
      const { bonusRateUah } = await this.catalog.getSettings();
      const account = await this.accounts.findByGuest(event.guestId);
      const entry = account.credit(
        event.bookingId,
        { checkIn: CalendarDate.parse(event.checkIn), checkOut: CalendarDate.parse(event.checkOut) },
        event.totalMinor,
        BonusPolicy.ofRateUah(bonusRateUah),
        this.clock.now(),
      );
      if (entry !== null) await this.accounts.addEntry(event.guestId, entry);
    } catch (error) {
      this.logger.error({
        msg: 'bonus credit failed',
        objectId: event.bookingId,
        errorClass: getErrorClass(error),
      });
    }
  }
}
