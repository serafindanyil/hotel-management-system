-- CreateEnum
CREATE TYPE "RoomCategory" AS ENUM ('ECONOMY', 'STANDARD', 'LUXURY');

-- CreateEnum
CREATE TYPE "Amenity" AS ENUM ('WIFI', 'AIR_CONDITIONING', 'TV', 'MINIBAR', 'BALCONY', 'SAFE', 'KETTLE', 'BATHTUB');

-- CreateEnum
CREATE TYPE "ServiceKind" AS ENUM ('MEALS', 'TRANSFER', 'SPA');

-- CreateEnum
CREATE TYPE "PricingUnit" AS ENUM ('PER_NIGHT', 'PER_STAY');

-- CreateTable
CREATE TABLE "Room" (
    "id" UUID NOT NULL,
    "number" VARCHAR(10) NOT NULL,
    "category" "RoomCategory" NOT NULL,
    "nightlyPriceMinor" INTEGER NOT NULL,
    "capacity" INTEGER NOT NULL,
    "beds" INTEGER NOT NULL,
    "amenities" "Amenity"[],
    "description" TEXT NOT NULL,
    "onSale" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Room_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoomPhoto" (
    "id" UUID NOT NULL,
    "roomId" UUID NOT NULL,
    "storageKey" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RoomPhoto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdditionalService" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "kind" "ServiceKind" NOT NULL,
    "priceMinor" INTEGER NOT NULL,
    "unit" "PricingUnit" NOT NULL,
    "onSale" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "AdditionalService_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HotelSettings" (
    "id" INTEGER NOT NULL,
    "checkInHour" INTEGER NOT NULL,
    "checkOutHour" INTEGER NOT NULL,
    "cancellationWindowHours" INTEGER NOT NULL,
    "bonusRateUah" INTEGER NOT NULL,

    CONSTRAINT "HotelSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Room_number_key" ON "Room"("number");

-- CreateIndex
CREATE UNIQUE INDEX "RoomPhoto_storageKey_key" ON "RoomPhoto"("storageKey");

-- AddForeignKey
ALTER TABLE "RoomPhoto" ADD CONSTRAINT "RoomPhoto_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Hand-written: the Prisma schema language has no check constraints.
-- Prices, capacities and bed counts are positive, whoever writes the row.
ALTER TABLE "Room"
  ADD CONSTRAINT "Room_nightlyPriceMinor_positive" CHECK ("nightlyPriceMinor" > 0),
  ADD CONSTRAINT "Room_capacity_positive" CHECK ("capacity" > 0),
  ADD CONSTRAINT "Room_beds_positive" CHECK ("beds" > 0);

ALTER TABLE "AdditionalService"
  ADD CONSTRAINT "AdditionalService_priceMinor_positive" CHECK ("priceMinor" > 0);

-- The hotel has one settings row, and its values stay in range.
ALTER TABLE "HotelSettings"
  ADD CONSTRAINT "HotelSettings_single_row" CHECK ("id" = 1),
  ADD CONSTRAINT "HotelSettings_checkInHour_range" CHECK ("checkInHour" BETWEEN 0 AND 23),
  ADD CONSTRAINT "HotelSettings_checkOutHour_range" CHECK ("checkOutHour" BETWEEN 0 AND 23),
  ADD CONSTRAINT "HotelSettings_cancellationWindowHours_range" CHECK ("cancellationWindowHours" BETWEEN 0 AND 168),
  ADD CONSTRAINT "HotelSettings_bonusRateUah_range" CHECK ("bonusRateUah" BETWEEN 1 AND 10000);

-- The settings row with its defaults: check-in 14, check-out 12, a 24-hour window, 100 UAH per bonus point.
INSERT INTO "HotelSettings" ("id", "checkInHour", "checkOutHour", "cancellationWindowHours", "bonusRateUah")
VALUES (1, 14, 12, 24, 100);
