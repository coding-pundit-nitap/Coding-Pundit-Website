'use client';

import { X } from 'lucide-react';
import type { MouseEvent } from 'react';

import { cn } from '@pundit/ui';

import {
  FILM_CLOSE_LABEL,
  FILM_FALLBACK_LABEL,
  FILM_ROUND_BUTTON_CLASSES,
} from './FilmPreview.constants';
import type { FilmDialogProps } from './FilmPreview.interface';

export function FilmDialog({ film, dialogRef, filmRef, onClose }: FilmDialogProps) {
  function close() {
    dialogRef.current?.close();
  }

  function closeOnBackdrop(event: MouseEvent) {
    if (event.target === event.currentTarget) close();
  }

  function handleEnded() {
    if (document.fullscreenElement) void document.exitFullscreen();
    close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={film.title}
      onClose={onClose}
      className="bg-ink/95 text-ink-foreground fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden backdrop:bg-transparent"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
          <p className="min-w-0 truncate font-medium">{film.title}</p>
          <button
            type="button"
            aria-label={FILM_CLOSE_LABEL}
            onClick={close}
            className={cn(FILM_ROUND_BUTTON_CLASSES, 'bg-white/10 hover:bg-white/20')}
          >
            <X className="size-5" />
          </button>
        </div>
        <div
          onClick={closeOnBackdrop}
          className="flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-6 sm:pb-6"
        >
          <video
            ref={filmRef}
            src={film.videoUrl}
            controls
            playsInline
            preload="none"
            onEnded={handleEnded}
            className="motion-safe:animate-fade-in aspect-video w-full max-w-[calc((100dvh-7rem)*16/9)] rounded-xl bg-black"
          >
            <a href={film.videoUrl}>{FILM_FALLBACK_LABEL}</a>
          </video>
        </div>
      </div>
    </dialog>
  );
}
