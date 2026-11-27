import type { PricingUnit, ServiceKind } from '../types/service-types';

export const SERVICE_KINDS = ['MEALS', 'TRANSFER', 'SPA'] as const satisfies readonly ServiceKind[];

export const PRICING_UNITS = ['PER_NIGHT', 'PER_STAY'] as const satisfies readonly PricingUnit[];

export const SERVICE_KIND_LABELS = {
  MEALS: 'Meals',
  TRANSFER: 'Transfer',
  SPA: 'Spa',
} as const satisfies Record<ServiceKind, string>;

export const PRICING_UNIT_LABELS = {
  PER_NIGHT: 'per night',
  PER_STAY: 'per stay',
} as const satisfies Record<PricingUnit, string>;

export const SERVICE_KIND_OPTIONS = SERVICE_KINDS.map((kind) => ({
  value: kind,
  label: SERVICE_KIND_LABELS[kind],
}));

export const PRICING_UNIT_OPTIONS = PRICING_UNITS.map((unit) => ({
  value: unit,
  label: PRICING_UNIT_LABELS[unit],
}));
