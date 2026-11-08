import type { CenteredCardProps } from '../types/centered-card-props';

export const CenteredCard = ({ title, children }: CenteredCardProps) => (
  <main className="flex min-h-screen items-center justify-center bg-surface-200 px-4 py-12">
    <section className="flex w-full max-w-card flex-col gap-6 border border-neutral-100 bg-surface-100 p-6">
      <h1 className="text-headline-md text-neutral-400">{title}</h1>
      {children}
    </section>
  </main>
);
