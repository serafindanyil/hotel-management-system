import type { SessionStatus } from '@/entities/user';

export type HeaderAuthProps = { status: SessionStatus; signInHref: string };

export type SignedOutLinksProps = { signInHref: string };

export type MenuToggleProps = { isOpen: boolean; onToggle: () => void };
