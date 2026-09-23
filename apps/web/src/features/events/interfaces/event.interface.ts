export interface Event {
  id: string;
  slug: string;
  title: string;
  summary: string;
  startsAt: string;
  location: string;
  coverImageUrl: string | null;
}
