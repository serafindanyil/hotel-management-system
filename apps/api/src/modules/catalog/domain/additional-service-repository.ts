import type { AdditionalService } from './additional-service.js';

export abstract class AdditionalServiceRepository {
  // Ordered by kind in the enum's order, then name.
  abstract list(includeOffSale: boolean): Promise<AdditionalService[]>;

  abstract findById(id: string): Promise<AdditionalService | null>;

  // Stores a new service or the changed details and sale state of a stored one.
  abstract save(service: AdditionalService): Promise<void>;
}
