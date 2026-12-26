import type { MetadataRoute } from 'next';

import { privatePaths } from '@/config';
import { env } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: privatePaths },
    sitemap: new URL('/sitemap.xml', env.siteUrl).href,
  };
}
