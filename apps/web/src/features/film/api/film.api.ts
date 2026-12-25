import { clubFilm } from '../data/film.data';
import type { Film } from '../interfaces/film.interface';

export async function getClubFilm(): Promise<Film> {
  return clubFilm;
}
