import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1'],
  reactStrictMode: true,
  transpilePackages: ['@pundit/ui', '@pundit/contracts'],
  typedRoutes: true,
  allowedDevOrigins: ['127.0.0.1'],
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'api.nitap.ac.in' }],
  },
};

export default nextConfig;
