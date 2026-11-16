export const ROUTES = {
  home: '/',
  rooms: '/rooms',
  roomDetails: (roomId: string): string => `/rooms/${roomId}`,
  signIn: '/sign-in',
  signUp: '/sign-up',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  account: '/account',
  accountBookings: '/account/bookings',
  accountBookingDetails: (bookingId: string): string => `/account/bookings/${bookingId}`,
  accountBonus: '/account/bonus',
} as const;
