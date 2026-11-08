import { TextLink } from '@/shared/ui';

import { HOME_PAGE_COPY, HOME_PAGE_LINKS } from '../config/home-page-copy';

export const HomePage = () => (
  <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
    <h1 className="text-headline-md">{HOME_PAGE_COPY.title}</h1>
    <nav className="flex gap-6">
      {HOME_PAGE_LINKS.map(({ href, label }) => (
        <TextLink key={href} href={href}>
          {label}
        </TextLink>
      ))}
    </nav>
  </main>
);
