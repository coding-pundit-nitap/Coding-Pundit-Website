import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { ContentColumn, SectionHeader } from '@/components';
import { FilmPreview, getClubFilm } from '@/features/film';

import {
  CLUB_INTRO_DESCRIPTION,
  CLUB_INTRO_EYEBROW,
  CLUB_INTRO_LINK_LABEL,
  CLUB_INTRO_TITLE,
} from './ClubIntroSection.constants';

export async function ClubIntroSection() {
  const film = await getClubFilm();

  return (
    <section
      id="club-intro"
      className="bg-ink text-ink-foreground relative isolate overflow-hidden pt-16 sm:pt-24"
    >
      <div className="bg-primary/30 pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full blur-3xl" />
      <div className="grain pointer-events-none absolute inset-0 -z-10" />

      <ContentColumn>
        <SectionHeader
          tone="inverted"
          eyebrow={CLUB_INTRO_EYEBROW}
          title={CLUB_INTRO_TITLE}
          action={
            <div className="sm:w-72 lg:w-[26rem]">
              <p className="text-ink-foreground/70 text-pretty leading-7">
                {CLUB_INTRO_DESCRIPTION}
              </p>
              <Link
                href="/about"
                className="text-ink-foreground group mt-4 inline-flex items-center gap-2 font-medium"
              >
                {CLUB_INTRO_LINK_LABEL}
                <ArrowRight
                  aria-hidden="true"
                  className="text-gold size-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          }
        />
      </ContentColumn>

      <FilmPreview film={film} />
    </section>
  );
}
