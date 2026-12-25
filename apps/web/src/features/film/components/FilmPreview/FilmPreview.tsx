'use client';

import { Pause, Play } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';

import { buttonVariants, cn } from '@pundit/ui';

import { ContentColumn, ExpandMedia } from '@/components';

import { FilmDialog } from './FilmDialog';
import {
  FILM_CREDITS_LABEL,
  FILM_LOOP_PAUSE_LABEL,
  FILM_LOOP_PLAY_LABEL,
  FILM_ROUND_BUTTON_CLASSES,
  FILM_WATCH_LABEL,
} from './FilmPreview.constants';
import type { FilmPreviewProps } from './FilmPreview.interface';
import { useFilmLoop } from './use-film-loop';

export function FilmPreview({ film }: FilmPreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
  const shouldResumeRef = useRef(false);
  const { frameRef, loopRef, status, setStatus, play, pause, toggle } = useFilmLoop();
  const isPlaying = status === 'playing';

  function openFilm() {
    shouldResumeRef.current = isPlaying;
    pause();
    dialogRef.current?.showModal();
    void filmRef.current?.play().catch(() => undefined);
  }

  function handleFilmClose() {
    filmRef.current?.pause();
    if (shouldResumeRef.current) play();
  }

  return (
    <div ref={frameRef}>
      <ExpandMedia className="aspect-video max-h-svh w-full">
        <Image
          src={film.posterUrl}
          alt={film.posterAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <video
          ref={loopRef}
          src={film.loopUrl}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setStatus('playing')}
          onPause={() => setStatus('paused')}
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-700',
            status === 'idle' && 'opacity-0',
          )}
        />

        <div className="from-ink/70 absolute inset-0 flex items-end bg-gradient-to-t to-transparent to-40%">
          <ContentColumn className="flex items-center justify-between gap-4 pb-4 sm:pb-10">
            <button
              type="button"
              onClick={openFilm}
              className="group/film cursor-pointer after:absolute after:inset-0 focus-visible:outline-none"
            >
              <span
                className={cn(
                  buttonVariants({ variant: 'light', size: 'lg' }),
                  'group-focus-visible/film:ring-gold h-10 px-4 text-sm shadow-2xl group-hover/film:-translate-y-0.5 group-hover/film:bg-white group-focus-visible/film:ring-4 sm:h-12 sm:px-7 sm:text-base',
                )}
              >
                <Play className="fill-current" />
                {FILM_WATCH_LABEL}
                <span className="font-mono text-xs opacity-60">{film.duration}</span>
              </span>
            </button>

            {status !== 'idle' && (
              <button
                type="button"
                aria-label={isPlaying ? FILM_LOOP_PAUSE_LABEL : FILM_LOOP_PLAY_LABEL}
                onClick={toggle}
                className={cn(
                  FILM_ROUND_BUTTON_CLASSES,
                  'text-ink-foreground bg-ink/60 hover:bg-ink/80 motion-safe:animate-fade-in relative backdrop-blur',
                )}
              >
                {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
            )}
          </ContentColumn>
        </div>
      </ExpandMedia>

      <ContentColumn>
        <p className="text-ink-foreground/50 py-4 text-xs leading-5">
          {FILM_CREDITS_LABEL}{' '}
          {film.credits.map(({ label, url }, index) => (
            <span key={url}>
              {index > 0 && ' · '}
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink-foreground underline-offset-4 transition-colors hover:underline"
              >
                {label}
              </a>
            </span>
          ))}
        </p>
      </ContentColumn>

      <FilmDialog film={film} dialogRef={dialogRef} filmRef={filmRef} onClose={handleFilmClose} />
    </div>
  );
}
