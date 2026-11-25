export type RatePoint = { date: string; rate: number };

export type RateAreaChartProps = {
  points: RatePoint[];
  seriesLabel: string;
  ariaLabel: string;
};
