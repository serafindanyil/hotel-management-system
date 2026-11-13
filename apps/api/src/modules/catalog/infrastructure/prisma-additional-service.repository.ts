import type { AdditionalService as ServiceRecord } from '../../../generated/prisma/client.js';
import type { AdditionalServiceRepository } from '../domain/additional-service-repository.js';

import { Injectable } from '@nestjs/common';

import { AdditionalService } from '../domain/additional-service.js';

import { PrismaService } from '../../../infrastructure/prisma/prisma.service.js';

import { Prisma } from '../../../generated/prisma/client.js';

import { Money } from '../../../shared/money.js';

const BY_KIND_THEN_NAME: Prisma.AdditionalServiceOrderByWithRelationInput[] = [
  { kind: 'asc' },
  { name: 'asc' },
];

const toDomain = (record: ServiceRecord): AdditionalService =>
  AdditionalService.restore({
    id: record.id,
    name: record.name,
    kind: record.kind,
    price: Money.ofMinor(record.priceMinor),
    unit: record.unit,
    onSale: record.onSale,
  });

@Injectable()
export class PrismaAdditionalServiceRepository implements AdditionalServiceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async list(includeOffSale: boolean): Promise<AdditionalService[]> {
    const records = await this.prisma.additionalService.findMany({
      where: { onSale: includeOffSale ? undefined : true },
      orderBy: BY_KIND_THEN_NAME,
    });
    return records.map(toDomain);
  }

  async findById(id: string): Promise<AdditionalService | null> {
    const record = await this.prisma.additionalService.findUnique({ where: { id } });
    return record === null ? null : toDomain(record);
  }

  async save(service: AdditionalService): Promise<void> {
    const fields = {
      name: service.name,
      kind: service.kind,
      priceMinor: service.price.amountMinor,
      unit: service.unit,
      onSale: service.onSale,
    };
    await this.prisma.additionalService.upsert({
      where: { id: service.id },
      create: { id: service.id, ...fields },
      update: fields,
    });
  }
}
