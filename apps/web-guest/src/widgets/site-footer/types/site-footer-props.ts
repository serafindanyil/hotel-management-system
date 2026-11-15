import type { ReactNode } from 'react';

import type { PublicSettings } from './public-settings';

export type FooterLinkProps = { href: string; label: string };

export type FooterLinkGroupProps = {
  title: string;
  links: readonly FooterLinkProps[];
  className?: string;
  children?: ReactNode;
};

export type SiteFooterProps = { settings: PublicSettings | null };
