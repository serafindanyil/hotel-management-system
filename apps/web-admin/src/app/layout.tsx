import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Geist } from 'next/font/google';

import { APP_NAME } from '@/shared/config';
import { cn } from '@/shared/lib';
import { Toaster } from '@/shared/ui';

import { Providers } from './providers';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: APP_NAME,
  robots: { index: false, follow: false },
};

type RootLayoutProps = Readonly<{ children: ReactNode }>;

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={cn('font-sans', geist.variable)}>
    <body>
      <Providers>{children}</Providers>
      <Toaster />
    </body>
  </html>
);

export default RootLayout;
