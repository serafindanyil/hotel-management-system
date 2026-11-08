import path from 'node:path';

import type { NextConfig } from 'next';

const WORKSPACE_ROOT = path.join(process.cwd(), '..', '..');

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: WORKSPACE_ROOT,
};

export default nextConfig;
