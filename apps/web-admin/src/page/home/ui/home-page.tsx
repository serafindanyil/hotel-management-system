import { SessionEmail, SignOutButton } from '@/modules/auth';

import { HOME_PAGE_COPY } from '../config/home-page-copy';

export const HomePage = () => (
  <div className="flex min-h-svh flex-col">
    <header className="flex items-center justify-between gap-4 border-b px-6 py-3">
      <span className="font-medium">{HOME_PAGE_COPY.appName}</span>
      <div className="flex items-center gap-3">
        <SessionEmail />
        <SignOutButton />
      </div>
    </header>
    <main className="grid gap-2 p-6">
      <h1 className="text-2xl font-semibold">{HOME_PAGE_COPY.title}</h1>
      <p className="text-muted-foreground">{HOME_PAGE_COPY.description}</p>
    </main>
  </div>
);
