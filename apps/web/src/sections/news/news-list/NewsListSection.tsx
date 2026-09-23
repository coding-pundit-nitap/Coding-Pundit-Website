import { formatNewsDate, getAllNews } from '@/features/news';

import {
  NEWS_LIST_SECTION_EMPTY_MESSAGE,
  NEWS_LIST_SECTION_HEADING,
} from './NewsListSection.constants';

export async function NewsListSection() {
  const articles = await getAllNews();

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-foreground mb-8 text-3xl font-bold">{NEWS_LIST_SECTION_HEADING}</h1>

        {articles.length === 0 ? (
          <p className="text-muted">{NEWS_LIST_SECTION_EMPTY_MESSAGE}</p>
        ) : (
          <ul className="flex flex-col gap-8">
            {articles.map((article) => (
              <li key={article.id} className="border-border border-b pb-8 last:border-0">
                <time dateTime={article.publishedAt} className="text-muted text-sm">
                  {formatNewsDate(article.publishedAt)}
                </time>
                <h2 className="text-foreground mt-1 text-xl font-semibold">{article.headline}</h2>
                <p className="text-muted mt-2">{article.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
