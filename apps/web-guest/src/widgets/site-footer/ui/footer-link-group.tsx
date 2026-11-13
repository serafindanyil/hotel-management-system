import type { FooterLinkGroupProps } from '../types/site-footer-props';

import { FooterLink } from './footer-link';

export const FooterLinkGroup = ({ title, links, children }: FooterLinkGroupProps) => (
  <section className="flex flex-col gap-2">
    <h3 className="text-label-md text-surface-100">{title}</h3>
    <ul className="flex flex-col">
      {links.map(({ href, label }) => (
        <FooterLink key={href} href={href} label={label} />
      ))}
      {children}
    </ul>
  </section>
);
