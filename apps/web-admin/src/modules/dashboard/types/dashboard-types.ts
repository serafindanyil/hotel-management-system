import type { TREND_PERIODS } from '../config/dashboard-rules';

export type TrendPeriod = (typeof TREND_PERIODS)[number];

export type DashboardCardId =
  'pending' | 'arrivals' | 'in-house' | 'departures' | 'occupancy' | 'revenue' | 'trend';

export type CountSource = 'pending' | 'arrivals' | 'inHouse' | 'departures';

export type TodayCounts = Record<CountSource, number>;

export type MonthRates = { thisRate: number; lastRate: number };

export type MonthRevenue = { thisMinor: number; lastMinor: number };

export type DateRange = { from: string; to: string };
