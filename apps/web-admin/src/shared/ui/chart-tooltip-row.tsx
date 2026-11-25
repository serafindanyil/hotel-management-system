import type { ChartTooltipRowProps } from '@/shared/types';

export const ChartTooltipRow = ({ color, label, value }: ChartTooltipRowProps) => (
  <>
    <span aria-hidden className="size-2.5 shrink-0 rounded-xs" style={{ backgroundColor: color }} />
    <span className="text-muted-foreground">{label}</span>
    <span className="text-foreground ml-auto font-mono font-medium tabular-nums">{value}</span>
  </>
);
