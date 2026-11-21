-- CreateTable
CREATE TABLE "BonusEntry" (
    "id" UUID NOT NULL,
    "guestId" UUID NOT NULL,
    "bookingId" UUID NOT NULL,
    "checkIn" DATE NOT NULL,
    "checkOut" DATE NOT NULL,
    "points" INTEGER NOT NULL,
    "creditedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "BonusEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "BonusEntry_bookingId_key" ON "BonusEntry"("bookingId");

-- AddForeignKey
ALTER TABLE "BonusEntry" ADD CONSTRAINT "BonusEntry_guestId_fkey" FOREIGN KEY ("guestId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BonusEntry" ADD CONSTRAINT "BonusEntry_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Booking"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Hand-written: the Prisma schema language has no check constraints.
ALTER TABLE "BonusEntry"
  ADD CONSTRAINT "BonusEntry_stay_order" CHECK ("checkOut" > "checkIn"),
  ADD CONSTRAINT "BonusEntry_points_positive" CHECK ("points" > 0);
