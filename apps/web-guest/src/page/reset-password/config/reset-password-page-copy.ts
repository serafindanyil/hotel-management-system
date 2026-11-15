import { buildPrivatePageMetadata } from '@/shared/lib';

export const RESET_PASSWORD_PAGE_COPY = {
  title: 'Set a new password',
  photoSrc: '/images/hero-lobby.jpg',
  metadataTitle: 'Set new password',
} as const;

export const RESET_PASSWORD_PAGE_METADATA = buildPrivatePageMetadata(
  RESET_PASSWORD_PAGE_COPY.metadataTitle,
);
