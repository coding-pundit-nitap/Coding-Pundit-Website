'use client';

import { useRef } from 'react';

import { gsap, useMotion } from '@/lib/gsap';

import { EXPAND_MEDIA_COLUMN_WIDTH, EXPAND_MEDIA_GUTTER } from './ExpandMedia.constants';
import type { ExpandMediaProps } from './ExpandMedia.interface';

export function ExpandMedia({ children, className }: ExpandMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);

  useMotion(ref, () => {
    const frame = ref.current;
    if (!frame || !figureRef.current) return;

    const getStartScale = () =>
      Math.min(EXPAND_MEDIA_COLUMN_WIDTH, frame.clientWidth - EXPAND_MEDIA_GUTTER) /
      frame.clientWidth;

    gsap.fromTo(
      figureRef.current,
      { scale: getStartScale, borderRadius: '2rem' },
      {
        scale: 1,
        borderRadius: '0rem',
        ease: 'none',
        scrollTrigger: {
          trigger: frame,
          start: 'top bottom',
          end: 'center 60%',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      },
    );
  });

  return (
    <div ref={ref} className={className}>
      <figure ref={figureRef} className="relative size-full origin-top overflow-hidden">
        {children}
      </figure>
    </div>
  );
}
