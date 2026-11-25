import type { PageHeaderProps } from '@/shared/types';

export const PageHeader = ({ title, description, actions }: PageHeaderProps) => (
  <header
    data-slot="page-header"
    className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3"
  >
    <div className="grid gap-1">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
    {actions !== undefined && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </header>
);
