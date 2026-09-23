export interface NewsTickerItem {
  id: string;
  headline: string;
  publishedLabel: string;
}

export interface LatestNewsViewProps {
  items: NewsTickerItem[];
}
