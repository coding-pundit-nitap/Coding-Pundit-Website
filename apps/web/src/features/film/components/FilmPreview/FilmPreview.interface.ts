import type { RefObject } from 'react';

import type { Film } from '../../interfaces/film.interface';

export interface FilmPreviewProps {
  film: Film;
}

export interface FilmDialogProps {
  film: Film;
  dialogRef: RefObject<HTMLDialogElement | null>;
  filmRef: RefObject<HTMLVideoElement | null>;
  onClose: () => void;
}
