import { ForbiddenError } from '../../../shared/forbidden-error.js';

export type CatalogViewer = { isManager: boolean };

// Items off sale are listed for a manager only; returns whether the listing includes them.
export const resolveIncludeOffSale = (requested: boolean | undefined, viewer: CatalogViewer): boolean => {
  const includeOffSale = requested ?? false;
  if (includeOffSale && !viewer.isManager) throw new ForbiddenError();
  return includeOffSale;
};
