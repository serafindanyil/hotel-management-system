-- Hand-written: the exclusion constraint below needs equality on a uuid inside a GiST index.
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED');

-- CreateEnum
CREATE TYPE "BookingAction" AS ENUM ('CREATED', 'CONFIRMED', 'CANCELLED', 'EXTENDED', 'CHECKED_IN', 'CHECKED_OUT');

-- CreateTable
CREATE TABLE "Booking" (
    "id" UUID NOT NULL,
    "guestId" UUID NOT NULL,
    "roomId" UUID NOT NULL,
    "checkIn" DATE NOT NULL,
    "checkOut" DATE NOT NULL,
    "guests" INTEGER NOT NULL,
    "status" "BookingStatus" NOT NULL,
    "nightlyRateMinor" INTEGER NOT NULL,
    "totalMinor" INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "checkedOutAt" TIMESTAMPTZ(3),

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BookingServiceLine" (
    "id" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "serviceId" UUID NOT NULL,
    "unit" "PricingUnit" NOT NULL,
    "unitPriceMinor" INTEGER NOT NULL,
    "amountMinor" INTEGER NOT NULL,

    CONSTRAINT "BookingServiceLine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BookingHistory" (
    "id" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "action" "BookingAction" NOT NULL,
    "actorId" UUID NOT NULL,
    "actorRole" "Role" NOT NULL,
    "at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "BookingHistory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Booking_guestId_idx" ON "Booking"("guestId");

-- CreateIndex
CREATE INDEX "BookingServiceLine_bookingId_idx" ON "BookingServiceLine"("bookingId");

-- CreateIndex
CREATE INDEX "BookingHistory_bookingId_idx" ON "BookingHistory"("bookingId");

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_guestId_fkey" FOREIGN KEY ("guestId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookingServiceLine" ADD CONSTRAINT "BookingServiceLine_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Booking"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookingServiceLine" ADD CONSTRAINT "BookingServiceLine_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "AdditionalService"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookingHistory" ADD CONSTRAINT "BookingHistory_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Booking"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BookingHistory" ADD CONSTRAINT "BookingHistory_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Hand-written: the Prisma schema language has no check or exclusion constraints.
-- A stay has at least one night, a booking at least one guest, and amounts are positive, whoever writes the row.
ALTER TABLE "Booking"
  ADD CONSTRAINT "Booking_stay_order" CHECK ("checkOut" > "checkIn"),
  ADD CONSTRAINT "Booking_guests_positive" CHECK ("guests" > 0),
  ADD CONSTRAINT "Booking_nightlyRateMinor_positive" CHECK ("nightlyRateMinor" > 0),
  ADD CONSTRAINT "Booking_totalMinor_positive" CHECK ("totalMinor" > 0);

ALTER TABLE "BookingServiceLine"
  ADD CONSTRAINT "BookingServiceLine_unitPriceMinor_positive" CHECK ("unitPriceMinor" > 0),
  ADD CONSTRAINT "BookingServiceLine_amountMinor_positive" CHECK ("amountMinor" > 0);

-- Two bookings that still hold the room never share a night; a cancelled booking holds nothing.
ALTER TABLE "Booking"
  ADD CONSTRAINT "Booking_room_no_overlap"
  EXCLUDE USING gist (
    "roomId" WITH =,
    daterange("checkIn", "checkOut", '[)') WITH &&
  )
  WHERE ("status" IN ('PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT'));
