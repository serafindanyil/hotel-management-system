export const ROUTES = {
  home: '/',
  signIn: '/sign-in',
  forgotPassword: '/forgot-password',
  frontDesk: '/front-desk',
  bookings: '/bookings',
  rooms: '/rooms',
  newRoom: '/rooms/new',
  services: '/services',
  settings: '/settings',
  reports: '/reports',
  reportsOccupancy: '/reports/occupancy',
  reportsPopularity: '/reports/popularity',
  reportsRevenue: '/reports/revenue',
  reportsRegularClients: '/reports/regular-clients',
} as const;

export const buildBookingRoute = (bookingId: string): string =>
  `${ROUTES.bookings}/${encodeURIComponent(bookingId)}`;

export const buildRoomRoute = (roomId: string): string =>
  `${ROUTES.rooms}/${encodeURIComponent(roomId)}`;
