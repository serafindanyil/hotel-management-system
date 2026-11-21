export const ROUTES = {
  home: '/',
  signIn: '/sign-in',
  frontDesk: '/front-desk',
  bookings: '/bookings',
  rooms: '/rooms',
  newRoom: '/rooms/new',
  services: '/services',
  settings: '/settings',
} as const;

export const buildBookingRoute = (bookingId: string): string =>
  `${ROUTES.bookings}/${encodeURIComponent(bookingId)}`;

export const buildRoomRoute = (roomId: string): string =>
  `${ROUTES.rooms}/${encodeURIComponent(roomId)}`;
