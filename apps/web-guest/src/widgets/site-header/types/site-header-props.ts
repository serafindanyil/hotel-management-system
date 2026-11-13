import type { SessionStatus } from '@/entities/user';

export type HeaderAuthProps = { status: SessionStatus; signInHref: string };
