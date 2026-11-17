import type { RefObject } from 'react';

import type { SessionStatus } from '@/entities/user';

export type HeaderAuthProps = { status: SessionStatus; signInHref: string };

export type SignedOutLinksProps = { signInHref: string };

export type MenuToggleProps = { isOpen: boolean; onToggle: () => void };

export type DismissMenuOptions = {
  isOpen: boolean;
  rootRef: RefObject<HTMLElement | null>;
  triggerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
};
