export const SERVICE_KINDS = ['MEALS', 'TRANSFER', 'SPA'] as const;

export type ServiceKind = (typeof SERVICE_KINDS)[number];

export const PRICING_UNITS = ['PER_NIGHT', 'PER_STAY'] as const;

export type PricingUnit = (typeof PRICING_UNITS)[number];
