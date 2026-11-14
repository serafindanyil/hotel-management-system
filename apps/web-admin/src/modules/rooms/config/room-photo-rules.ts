export const MAX_ROOM_PHOTOS = 10;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_UPLOAD_TIMEOUT_MS = 30_000;
export const PHOTO_ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const PHOTO_ACCEPT_ATTRIBUTE = PHOTO_ACCEPTED_TYPES.join(',');
