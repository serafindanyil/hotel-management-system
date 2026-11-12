import type { ErrorPageProps } from '../types/error-page-props';

import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

import { ERROR_PAGE_COPY } from '../config/error-page-copy';

export const ErrorPage = ({ onRetry }: ErrorPageProps) => (
  <main className="flex min-h-svh items-center justify-center bg-muted p-6">
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h1>{ERROR_PAGE_COPY.title}</h1>
        </CardTitle>
        <CardDescription>{ERROR_PAGE_COPY.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={onRetry}>{ERROR_PAGE_COPY.tryAgain}</Button>
      </CardContent>
    </Card>
  </main>
);
