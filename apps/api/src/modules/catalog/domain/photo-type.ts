export const PHOTO_TYPES = ['JPEG', 'PNG', 'WEBP'] as const;

export type PhotoType = (typeof PHOTO_TYPES)[number];

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

const PHOTO_FORMATS = {
  JPEG: { mimeType: 'image/jpeg', extension: 'jpg' },
  PNG: { mimeType: 'image/png', extension: 'png' },
  WEBP: { mimeType: 'image/webp', extension: 'webp' },
} as const satisfies Record<PhotoType, { mimeType: string; extension: string }>;

export const getMimeType = (type: PhotoType): string => PHOTO_FORMATS[type].mimeType;

export const getFileExtension = (type: PhotoType): string => PHOTO_FORMATS[type].extension;

// The declared content type decides; the file's bytes are not inspected.
export const parsePhotoType = (mimeType: string): PhotoType | null =>
  PHOTO_TYPES.find((type) => PHOTO_FORMATS[type].mimeType === mimeType) ?? null;
