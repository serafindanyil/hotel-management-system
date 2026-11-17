import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Jost } from 'next/font/google';

import { fetchPublicSettings, SiteFooter } from '@/widgets/site-footer';
import { SiteHeader } from '@/widgets/site-header';
import { HOTEL_NAME } from '@/shared/config';

import { Providers } from './providers';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-jost' });

export const metadata: Metadata = {
  title: HOTEL_NAME,
};

export const revalidate = 60;

type RootLayoutProps = Readonly<{ children: ReactNode }>;

const RootLayout = async ({ children }: RootLayoutProps) => {
  const settings = await fetchPublicSettings();

  return (
    <html lang="en" className={jost.variable}>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <SiteHeader />
          {children}
          <SiteFooter settings={settings} />
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
