import type { NewsArticle } from '../interfaces/news.interface';

export function byPublishedDateDescending(a: NewsArticle, b: NewsArticle): number {
  return b.publishedAt.localeCompare(a.publishedAt);
}
