'use client';

import { ErrorPage } from '@/page/error';

type ErrorRouteProps = { error: Error & { digest?: string }; reset: () => void };

const ErrorRoute = ({ reset }: ErrorRouteProps) => <ErrorPage onRetry={reset} />;

export default ErrorRoute;
