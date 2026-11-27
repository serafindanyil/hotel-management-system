import type { DashboardCardSlotProps } from '../types/dashboard-ui-props';

export const DashboardCardSlot = ({ card, children }: DashboardCardSlotProps) => (
  <div data-slot="dashboard-card" data-card={card} className="min-w-0">
    {children}
  </div>
);
