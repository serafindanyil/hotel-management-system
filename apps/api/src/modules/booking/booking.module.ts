import { Module } from '@nestjs/common';

import { CatalogModule } from '../catalog/index.js';
import { IdentityModule } from '../identity/index.js';

import { AvailabilityQuery } from './application/availability-query.js';
import { BookingQueries } from './application/booking-queries.js';
import { BookingService } from './application/booking-service.js';
import { BookingViewAssembler } from './application/booking-view-assembler.js';
import { BookingRepository } from './domain/booking-repository.js';
import { PrismaBookingRepository } from './infrastructure/prisma-booking.repository.js';
import { PrismaAvailabilityQuery } from './infrastructure/prisma-availability-query.js';
import { AvailabilityController } from './presentation/availability.controller.js';
import { BookingResponseMapper } from './presentation/booking-response.mapper.js';
import { BookingsController } from './presentation/bookings.controller.js';
import { FrontDeskController } from './presentation/front-desk.controller.js';
import { QuotesController } from './presentation/quotes.controller.js';

@Module({
  imports: [CatalogModule, IdentityModule],
  controllers: [AvailabilityController, QuotesController, BookingsController, FrontDeskController],
  providers: [
    BookingService,
    BookingQueries,
    BookingViewAssembler,
    BookingResponseMapper,
    { provide: AvailabilityQuery, useClass: PrismaAvailabilityQuery },
    { provide: BookingRepository, useClass: PrismaBookingRepository },
  ],
})
export class BookingModule {}
