import type { FooterLinkGroupProps } from '../types/site-footer-props';

import { cn } from '@/shared/lib';

import { FOOTER_TITLE_CLASS } from '../config/footer-classes';
import { FooterLink } from './footer-link';

export const FooterLinkGroup = ({ title, links, className, children }: FooterLinkGroupProps) => (
  <section className={cn('flex flex-col items-center gap-xs lg:items-start lg:gap-sm', className)}>
    <h3 className={FOOTER_TITLE_CLASS}>{title}</h3>
    <ul className="flex flex-col items-center gap-xs lg:items-start">
      {links.map(({ href, label }) => (
        <FooterLink key={href} href={href} label={label} />
      ))}
      {children}
    </ul>
  </section>
);
