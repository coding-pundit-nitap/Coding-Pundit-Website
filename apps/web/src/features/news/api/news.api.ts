import { DEFAULT_LATEST_NEWS_LIMIT } from '../constants/news.constants';
import { placeholderNews } from '../data/news.data';
import type { NewsArticle } from '../interfaces/news.interface';
import { byPublishedDateDescending } from '../lib/sort-news';

export async function getLatestNews(
  limit: number = DEFAULT_LATEST_NEWS_LIMIT,
): Promise<NewsArticle[]> {
  return [...placeholderNews].sort(byPublishedDateDescending).slice(0, limit);
}

export async function getAllNews(): Promise<NewsArticle[]> {
  return [...placeholderNews].sort(byPublishedDateDescending);
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  return placeholderNews.find((article) => article.slug === slug) ?? null;
}
