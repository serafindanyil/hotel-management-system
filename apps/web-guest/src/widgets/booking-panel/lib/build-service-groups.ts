import type { ServiceResponse } from '@/shared/types';

import type { ServiceGroup } from '../types/booking-panel-view';

import { SERVICE_GROUP_KINDS, SERVICE_GROUP_LABELS } from '../config/booking-panel-copy';

export const buildServiceGroups = (services: readonly ServiceResponse[]): readonly ServiceGroup[] =>
  SERVICE_GROUP_KINDS.map((kind) => ({
    kind,
    label: SERVICE_GROUP_LABELS[kind],
    services: services.filter((service) => service.kind === kind),
  })).filter((group) => group.services.length > 0);
