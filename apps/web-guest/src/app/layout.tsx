import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Jost } from 'next/font/google';

import { HOTEL_NAME } from '@/shared/config';

import { Providers } from './providers';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-jost' });

export const metadata: Metadata = {
  title: HOTEL_NAME,
};

type RootLayoutProps = Readonly<{ children: ReactNode }>;

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={jost.variable}>
    <body>
      <Providers>{children}</Providers>
    </body>
  </html>
);

export default RootLayout;
