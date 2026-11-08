import { SignInForm } from '@/modules/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

import { SIGN_IN_PAGE_COPY } from '../config/sign-in-page-copy';

export const SignInPage = () => (
  <main className="flex min-h-svh items-center justify-center bg-muted p-6">
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>
          <h1>{SIGN_IN_PAGE_COPY.title}</h1>
        </CardTitle>
        <CardDescription>{SIGN_IN_PAGE_COPY.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <SignInForm />
      </CardContent>
    </Card>
  </main>
);
