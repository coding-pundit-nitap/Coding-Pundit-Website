import { useRef, useState } from 'react';

import { useMotion } from '@/lib/gsap';

import { wantsLessData } from '../../lib/wants-less-data';

import { FILM_LOOP_VISIBLE_SHARE } from './FilmPreview.constants';

export function useFilmLoop() {
  const frameRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  const isStoppedRef = useRef(false);
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');

  function play() {
    void loopRef.current?.play().catch(() => undefined);
  }

  function pause() {
    loopRef.current?.pause();
  }

  function toggle() {
    isStoppedRef.current = status === 'playing';
    if (isStoppedRef.current) pause();
    else play();
  }

  useMotion(frameRef, () => {
    const frame = frameRef.current;
    if (!frame || wantsLessData()) return;

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) pause();
        else if (!isStoppedRef.current) play();
      },
      { threshold: FILM_LOOP_VISIBLE_SHARE },
    );
    visibility.observe(frame);

    return () => {
      visibility.disconnect();
      pause();
    };
  });

  return { frameRef, loopRef, status, setStatus, play, pause, toggle };
}
