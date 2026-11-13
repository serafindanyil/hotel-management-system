import type { PricingUnit, ServiceKind } from '../domain/service-kind.js';
import type { ServiceView } from './service-view.js';

import { randomUUID } from 'node:crypto';

import { Injectable, Logger } from '@nestjs/common';

import { AdditionalService } from '../domain/additional-service.js';
import { AdditionalServiceRepository } from '../domain/additional-service-repository.js';
import { ServiceNotFoundError } from '../domain/errors.js';
import { toServiceView } from './service-view.js';

import { ForbiddenError } from '../../../shared/forbidden-error.js';
import { Money } from '../../../shared/money.js';

export type NewService = {
  name: string;
  kind: ServiceKind;
  priceMinor: number;
  unit: PricingUnit;
};

export type ServiceChanges = Partial<NewService>;

export type ServiceViewer = { isManager: boolean };

const toDetailChanges = ({ priceMinor, ...rest }: ServiceChanges) => ({
  ...rest,
  ...(priceMinor === undefined ? {} : { price: Money.ofMinor(priceMinor) }),
});

@Injectable()
export class AdditionalServiceService {
  private readonly logger = new Logger(AdditionalServiceService.name);

  constructor(private readonly services: AdditionalServiceRepository) {}

  // Services off sale are listed for a manager only.
  async list(includeOffSale: boolean | undefined, viewer: ServiceViewer): Promise<ServiceView[]> {
    const withOffSale = includeOffSale ?? false;
    if (withOffSale && !viewer.isManager) throw new ForbiddenError();
    const services = await this.services.list(withOffSale);
    return services.map(toServiceView);
  }

  async create(input: NewService, userId: string | null): Promise<ServiceView> {
    const { priceMinor, ...rest } = input;
    const service = AdditionalService.create(randomUUID(), { ...rest, price: Money.ofMinor(priceMinor) });
    await this.services.save(service);
    this.logger.log({ msg: 'service created', userId, objectId: service.id });
    return toServiceView(service);
  }

  async update(serviceId: string, changes: ServiceChanges, userId: string | null): Promise<ServiceView> {
    const service = await this.load(serviceId);
    service.updateDetails(toDetailChanges(changes));
    await this.services.save(service);
    this.logger.log({ msg: 'service updated', userId, objectId: service.id });
    return toServiceView(service);
  }

  async withdraw(serviceId: string, userId: string | null): Promise<ServiceView> {
    const service = await this.load(serviceId);
    service.withdraw();
    await this.services.save(service);
    this.logger.log({ msg: 'service withdrawn', userId, objectId: service.id });
    return toServiceView(service);
  }

  async restore(serviceId: string, userId: string | null): Promise<ServiceView> {
    const service = await this.load(serviceId);
    service.restore();
    await this.services.save(service);
    this.logger.log({ msg: 'service restored', userId, objectId: service.id });
    return toServiceView(service);
  }

  private async load(serviceId: string): Promise<AdditionalService> {
    const service = await this.services.findById(serviceId);
    if (service === null) throw new ServiceNotFoundError();
    return service;
  }
}
