import { buildPrivatePageMetadata } from '@/shared/lib';

export const FORGOT_PASSWORD_PAGE_COPY = {
  title: 'Reset your password',
  metadataTitle: 'Reset password',
} as const;

export const FORGOT_PASSWORD_PAGE_METADATA = buildPrivatePageMetadata(
  FORGOT_PASSWORD_PAGE_COPY.metadataTitle,
);
