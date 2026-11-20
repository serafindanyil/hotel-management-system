import type { ServiceResponse } from '@/shared/types';

export const selectOfferedIds = (
  selectedIds: readonly string[],
  services: readonly ServiceResponse[] | undefined,
): readonly string[] =>
  services ? selectedIds.filter((id) => services.some((service) => service.id === id)) : [];
