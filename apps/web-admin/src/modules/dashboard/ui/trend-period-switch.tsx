import type { TrendPeriodSwitchProps } from '../types/dashboard-ui-props';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  ToggleGroup,
  ToggleGroupItem,
} from '@/shared/ui';

import { DASHBOARD_COPY } from '../config/dashboard-copy';
import { TREND_PERIODS } from '../config/dashboard-rules';
import { parseTrendPeriod } from '../lib/parse-trend-period';

const { trend: copy } = DASHBOARD_COPY;

export const TrendPeriodSwitch = ({ days, onChange }: TrendPeriodSwitchProps) => {
  const handleChange = (value: string): void => {
    const next = parseTrendPeriod(value);
    if (next !== undefined) onChange(next);
  };

  return (
    <>
      <ToggleGroup
        type="single"
        value={String(days)}
        onValueChange={handleChange}
        variant="outline"
        aria-label={copy.periodLabel}
        className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
      >
        {TREND_PERIODS.map((period) => (
          <ToggleGroupItem key={period} value={String(period)}>
            {copy.period(period)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Select value={String(days)} onValueChange={handleChange}>
        <SelectTrigger
          size="sm"
          aria-label={copy.periodLabel}
          className="w-32 @[767px]/card:hidden"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {TREND_PERIODS.map((period) => (
            <SelectItem key={period} value={String(period)}>
              {copy.period(period)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
};
