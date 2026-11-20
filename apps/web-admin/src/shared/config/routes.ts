export const ROUTES = {
  home: '/',
  signIn: '/sign-in',
  frontDesk: '/front-desk',
  rooms: '/rooms',
  newRoom: '/rooms/new',
  services: '/services',
  settings: '/settings',
} as const;

export const buildRoomRoute = (roomId: string): string =>
  `${ROUTES.rooms}/${encodeURIComponent(roomId)}`;
