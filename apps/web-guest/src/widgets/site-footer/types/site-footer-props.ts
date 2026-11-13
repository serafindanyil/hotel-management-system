import type { ReactNode } from 'react';

export type FooterLinkProps = { href: string; label: string };

export type FooterLinkGroupProps = {
  title: string;
  links: readonly FooterLinkProps[];
  className?: string;
  children?: ReactNode;
};
