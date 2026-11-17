import type { AdditionalService } from './additional-service.js';

export abstract class AdditionalServiceRepository {
  // Ordered by kind in the enum's order, then name.
  abstract list(includeOffSale: boolean): Promise<AdditionalService[]>;

  abstract findById(id: string): Promise<AdditionalService | null>;

  // The services found, on sale or not; an unknown id is skipped.
  abstract findByIds(ids: readonly string[]): Promise<AdditionalService[]>;

  abstract create(service: AdditionalService): Promise<void>;

  // Writes the service's details only, so a concurrent sale-state change stays.
  abstract saveDetails(service: AdditionalService): Promise<void>;

  // Writes the service's sale state only, so a concurrent details edit stays.
  abstract saveSaleState(service: AdditionalService): Promise<void>;
}
