import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@pundit/ui', '@pundit/contracts'],
  typedRoutes: true,
};

export default nextConfig;
