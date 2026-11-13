import { PrismaPg } from '@prisma/adapter-pg';

import { Amenity, PricingUnit, RoomCategory, ServiceKind } from '../src/generated/prisma/client.js';
import { PrismaClient } from '../src/generated/prisma/client.js';

type RoomSeed = {
  id: string;
  number: string;
  category: RoomCategory;
  nightlyPriceMinor: number;
  capacity: number;
  beds: number;
  amenities: Amenity[];
  description: string;
};

type ServiceSeed = {
  id: string;
  name: string;
  kind: ServiceKind;
  priceMinor: number;
  unit: PricingUnit;
};

const ROOMS: RoomSeed[] = [
  {
    id: '00000000-0000-4000-8000-000000000101',
    number: '101',
    category: RoomCategory.ECONOMY,
    nightlyPriceMinor: 90_000,
    capacity: 2,
    beds: 1,
    amenities: [Amenity.WIFI, Amenity.TV],
    description: 'Compact room with a double bed and a courtyard view.',
  },
  {
    id: '00000000-0000-4000-8000-000000000102',
    number: '102',
    category: RoomCategory.ECONOMY,
    nightlyPriceMinor: 95_000,
    capacity: 2,
    beds: 2,
    amenities: [Amenity.WIFI, Amenity.KETTLE],
    description: 'Twin room with two single beds.',
  },
  {
    id: '00000000-0000-4000-8000-000000000103',
    number: '103',
    category: RoomCategory.ECONOMY,
    nightlyPriceMinor: 110_000,
    capacity: 3,
    beds: 2,
    amenities: [Amenity.WIFI, Amenity.TV, Amenity.KETTLE],
    description: 'Small family room for up to three guests.',
  },
  {
    id: '00000000-0000-4000-8000-000000000201',
    number: '201',
    category: RoomCategory.STANDARD,
    nightlyPriceMinor: 150_000,
    capacity: 2,
    beds: 1,
    amenities: [Amenity.WIFI, Amenity.AIR_CONDITIONING, Amenity.TV, Amenity.MINIBAR],
    description: 'Bright room with a queen bed and a work desk.',
  },
  {
    id: '00000000-0000-4000-8000-000000000202',
    number: '202',
    category: RoomCategory.STANDARD,
    nightlyPriceMinor: 165_000,
    capacity: 3,
    beds: 2,
    amenities: [Amenity.WIFI, Amenity.AIR_CONDITIONING, Amenity.BALCONY, Amenity.SAFE],
    description: 'Room with a balcony facing the garden.',
  },
  {
    id: '00000000-0000-4000-8000-000000000203',
    number: '203',
    category: RoomCategory.STANDARD,
    nightlyPriceMinor: 180_000,
    capacity: 4,
    beds: 3,
    amenities: [Amenity.WIFI, Amenity.AIR_CONDITIONING, Amenity.TV, Amenity.KETTLE, Amenity.SAFE],
    description: 'Spacious room for a family of four.',
  },
  {
    id: '00000000-0000-4000-8000-000000000301',
    number: '301',
    category: RoomCategory.LUXURY,
    nightlyPriceMinor: 280_000,
    capacity: 2,
    beds: 1,
    amenities: [
      Amenity.WIFI,
      Amenity.AIR_CONDITIONING,
      Amenity.TV,
      Amenity.MINIBAR,
      Amenity.BALCONY,
      Amenity.BATHTUB,
    ],
    description: 'Suite with a king bed, a bathtub and a city view.',
  },
  {
    id: '00000000-0000-4000-8000-000000000302',
    number: '302',
    category: RoomCategory.LUXURY,
    nightlyPriceMinor: 350_000,
    capacity: 4,
    beds: 2,
    amenities: Object.values(Amenity),
    description: 'Two-bedroom penthouse with every amenity.',
  },
];

const SERVICES: ServiceSeed[] = [
  {
    id: '00000000-0000-4000-8000-0000000a0001',
    name: 'Breakfast',
    kind: ServiceKind.MEALS,
    priceMinor: 30_000,
    unit: PricingUnit.PER_NIGHT,
  },
  {
    id: '00000000-0000-4000-8000-0000000a0002',
    name: 'Half board',
    kind: ServiceKind.MEALS,
    priceMinor: 65_000,
    unit: PricingUnit.PER_NIGHT,
  },
  {
    id: '00000000-0000-4000-8000-0000000a0003',
    name: 'Airport transfer',
    kind: ServiceKind.TRANSFER,
    priceMinor: 120_000,
    unit: PricingUnit.PER_STAY,
  },
  {
    id: '00000000-0000-4000-8000-0000000a0004',
    name: 'Spa access',
    kind: ServiceKind.SPA,
    priceMinor: 45_000,
    unit: PricingUnit.PER_NIGHT,
  },
  {
    id: '00000000-0000-4000-8000-0000000a0005',
    name: 'Massage session',
    kind: ServiceKind.SPA,
    priceMinor: 80_000,
    unit: PricingUnit.PER_STAY,
  },
];

async function seed(prisma: PrismaClient): Promise<void> {
  for (const { id, ...details } of ROOMS) {
    await prisma.room.upsert({
      where: { number: details.number },
      create: { id, ...details },
      update: details,
    });
  }

  for (const { id, ...details } of SERVICES) {
    await prisma.additionalService.upsert({
      where: { id },
      create: { id, ...details },
      update: details,
    });
  }
}

async function main(): Promise<void> {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    await seed(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

await main();
