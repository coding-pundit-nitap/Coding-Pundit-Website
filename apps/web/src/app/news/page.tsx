import type { Metadata } from 'next';

import { NewsListSection } from '@/sections/news/news-list';

export const metadata: Metadata = {
  title: 'News',
  description: 'Announcements, results, and updates from Coding Pundit.',
};

export default function NewsPage() {
  return <NewsListSection />;
}
