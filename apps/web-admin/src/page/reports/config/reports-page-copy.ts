export const REPORTS_PAGE_COPY = {
  title: 'Reports',
  description: 'Occupancy, revenue, category popularity and regular clients.',
  errorMessage: 'The report could not be shown.',
  reload: 'Reload',
  occupancy: {
    title: 'Occupancy',
    description: 'How many room nights were held, by category and by day.',
  },
  revenue: {
    title: 'Revenue',
    description: 'Revenue of the checked-out stays in each month of a year.',
  },
  popularity: {
    title: 'Category popularity',
    description: 'How many bookings and nights each room category had.',
  },
  regularClients: {
    title: 'Regular clients',
    description: 'Guests who keep coming back to the hotel.',
  },
} as const;
