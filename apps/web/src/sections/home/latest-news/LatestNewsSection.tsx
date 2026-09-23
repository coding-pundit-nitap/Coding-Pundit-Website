import { formatNewsDate, getLatestNews } from '@/features/news';

import {
  LATEST_NEWS_SECTION_EMPTY_MESSAGE,
  LATEST_NEWS_SECTION_LABEL,
  LATEST_NEWS_SECTION_LIMIT,
} from './LatestNewsSection.constants';
import type { NewsTickerItem } from './LatestNewsSection.interface';
import { LatestNewsView } from './LatestNewsSection.view';

export async function LatestNewsSection() {
  const articles = await getLatestNews(LATEST_NEWS_SECTION_LIMIT);

  if (articles.length === 0) {
    return (
      <section
        aria-label={LATEST_NEWS_SECTION_LABEL}
        className="border-border bg-surface-muted border-b"
      >
        <p className="text-muted mx-auto max-w-5xl px-6 py-4 text-sm">
          {LATEST_NEWS_SECTION_EMPTY_MESSAGE}
        </p>
      </section>
    );
  }

  const items: NewsTickerItem[] = articles.map((article) => ({
    id: article.id,
    headline: article.headline,
    publishedLabel: formatNewsDate(article.publishedAt),
  }));

  return <LatestNewsView items={items} />;
}
