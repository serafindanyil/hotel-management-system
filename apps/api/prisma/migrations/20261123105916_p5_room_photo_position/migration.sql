-- AlterTable
ALTER TABLE "RoomPhoto" ADD COLUMN "position" INTEGER;

-- Keep each room's current order: upload time, then id
UPDATE "RoomPhoto" p SET "position" = o.rn FROM (SELECT "id", ROW_NUMBER() OVER (PARTITION BY "roomId" ORDER BY "createdAt", "id") - 1 AS rn FROM "RoomPhoto") o WHERE p."id" = o."id";

ALTER TABLE "RoomPhoto" ALTER COLUMN "position" SET NOT NULL;

-- DropIndex
DROP INDEX "RoomPhoto_roomId_idx";

-- CreateIndex
CREATE INDEX "RoomPhoto_roomId_position_idx" ON "RoomPhoto"("roomId", "position");
