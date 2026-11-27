export const DASHBOARD_COPY = {
  retry: 'Try again',
  reload: 'Reload the page',
  noChange: '—',
  counts: {
    errorTitle: 'The bookings could not be loaded. Please try again.',
    cards: [
      {
        card: 'pending',
        source: 'pending',
        description: 'Pending',
        footer: 'Bookings waiting for confirmation',
      },
      {
        card: 'arrivals',
        source: 'arrivals',
        description: 'Arrivals',
        footer: 'Guests due to check in today',
      },
      {
        card: 'in-house',
        source: 'inHouse',
        description: 'In house',
        footer: 'Guests staying tonight',
      },
      {
        card: 'departures',
        source: 'departures',
        description: 'Departures',
        footer: 'Guests due to check out today',
      },
    ],
  },
  occupancy: {
    description: 'Occupancy this month',
    footer: 'Change against the whole previous month',
    errorTitle: 'The occupancy figures could not be loaded. Please try again.',
    pointsSuffix: 'pp',
  },
  revenue: {
    description: 'Revenue this month',
    footer: 'Change against the whole previous month',
    errorTitle: 'The revenue figures could not be loaded. Please try again.',
  },
  trend: {
    title: 'Occupancy trend',
    description: 'Daily occupancy rate up to today',
    seriesLabel: 'Occupancy rate, %',
    chartLabel: 'Area chart of the daily occupancy rate',
    periodLabel: 'Trend period',
    errorTitle: 'The occupancy trend could not be loaded. Please try again.',
    period: (days: number) => `${days} days`,
  },
} as const;
