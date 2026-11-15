import type { ReactNode } from 'react';

export type StatusPageProps = {
  title: string;
  text: string;
  illustration?: ReactNode;
  children: ReactNode;
};
