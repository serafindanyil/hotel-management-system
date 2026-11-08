import { buildPrivatePageMetadata } from '@/shared/lib';

export const ACCOUNT_PAGE_COPY = { title: 'Your account' } as const;

export const ACCOUNT_PAGE_METADATA = buildPrivatePageMetadata(ACCOUNT_PAGE_COPY.title);
