import type { MenuToggleProps } from '../types/site-header-props';

import { Menu, X } from 'lucide-react';

import { SITE_HEADER_COPY } from '../config/site-header-copy';

export const MenuToggle = ({ isOpen, onToggle }: MenuToggleProps) => (
  <button
    type="button"
    aria-expanded={isOpen}
    aria-controls={SITE_HEADER_COPY.menuId}
    onClick={onToggle}
    className="inline-flex size-touch-target items-center justify-center rounded-sm text-surface-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100 lg:hidden"
  >
    {isOpen ? (
      <X aria-hidden strokeWidth={1.5} className="size-8" />
    ) : (
      <Menu aria-hidden strokeWidth={1.5} className="size-8" />
    )}
    <span className="sr-only">
      {isOpen ? SITE_HEADER_COPY.menuClose : SITE_HEADER_COPY.menuOpen}
    </span>
  </button>
);
