export const ROOM_CATEGORIES = ['ECONOMY', 'STANDARD', 'LUXURY'] as const;

export type RoomCategory = (typeof ROOM_CATEGORIES)[number];
