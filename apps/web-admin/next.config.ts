import path from 'node:path';

import type { NextConfig } from 'next';

const WORKSPACE_ROOT = path.join(process.cwd(), '..', '..');

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];

const PHOTO_BASE_URL = process.env.PHOTO_PUBLIC_BASE_URL;
const TRAILING_SLASH_PATTERN = /\/+$/;

const buildPhotoPatterns = (): URL[] =>
  PHOTO_BASE_URL ? [new URL(`${PHOTO_BASE_URL.replace(TRAILING_SLASH_PATTERN, '')}/**`)] : [];

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: WORKSPACE_ROOT,
  images: { remotePatterns: buildPhotoPatterns() },
  headers: async () => [{ source: '/:path*', headers: SECURITY_HEADERS }],
};

export default nextConfig;
