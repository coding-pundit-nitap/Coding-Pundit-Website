import type { MetadataRoute } from 'next';

import { privatePaths } from '@/config';
import { getSearchIndex } from '@/features/search';
import { env } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { groups } = await getSearchIndex();
  const paths = groups
    .flatMap(({ items }) => items)
    .filter(({ href }) => href.startsWith('/'))
    .map(({ href }) => new URL(href, env.siteUrl).pathname)
    .filter((path) => !privatePaths.some((privatePath) => path.startsWith(privatePath)));

  return [...new Set(paths)].map((path) => ({ url: new URL(path, env.siteUrl).href }));
}
