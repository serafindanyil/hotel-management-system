import type { PanelFit, PanelSpace } from '../types/date-range-picker';

export const resolvePanelPlacement = ({ above, below, panelHeight }: PanelSpace): PanelFit => {
  if (below >= panelHeight) return { placement: 'below', isCut: false };
  if (above >= panelHeight) return { placement: 'above', isCut: false };
  return { placement: 'below', isCut: true };
};
