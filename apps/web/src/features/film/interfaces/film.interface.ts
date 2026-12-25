export interface FilmCredit {
  label: string;
  url: string;
}

export interface Film {
  title: string;
  duration: string;
  videoUrl: string;
  loopUrl: string;
  posterUrl: string;
  posterAlt: string;
  credits: FilmCredit[];
}
