import Link from 'next/link';

import { ROUTES } from '@/shared/config';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

import { NOT_FOUND_PAGE_COPY } from '../config/not-found-page-copy';

export const NotFoundPage = () => (
  <main className="flex min-h-svh items-center justify-center bg-muted p-6">
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h1>{NOT_FOUND_PAGE_COPY.title}</h1>
        </CardTitle>
        <CardDescription>{NOT_FOUND_PAGE_COPY.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild>
          <Link href={ROUTES.home}>{NOT_FOUND_PAGE_COPY.goHome}</Link>
        </Button>
      </CardContent>
    </Card>
  </main>
);
