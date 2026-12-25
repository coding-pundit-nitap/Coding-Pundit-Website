import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@pundit/ui';

import { ContentColumn, Reveal, SectionHeader, SpotlightCard } from '@/components';
import { getCoreTeamMembers } from '@/features/core-team';

import {
  EXPLORE_CLUB_AVATAR_LIMIT,
  EXPLORE_CLUB_DESCRIPTION,
  EXPLORE_CLUB_EYEBROW,
  EXPLORE_CLUB_ITEMS,
  EXPLORE_CLUB_TILE_CLASSES,
  EXPLORE_CLUB_TITLE,
} from './ExploreClubSection.constants';
import { ExploreTileVisual } from './ExploreTileVisual';

export async function ExploreClubSection() {
  const members = await getCoreTeamMembers();
  const memberInitials = members
    .slice(0, EXPLORE_CLUB_AVATAR_LIMIT)
    .map((member) => member.initials);

  return (
    <section id="explore-club" className="border-border bg-muted/60 border-t py-16 sm:py-24">
      <ContentColumn>
        <SectionHeader
          eyebrow={EXPLORE_CLUB_EYEBROW}
          title={EXPLORE_CLUB_TITLE}
          description={EXPLORE_CLUB_DESCRIPTION}
        />
        <Reveal className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
          {EXPLORE_CLUB_ITEMS.map(({ title, description, href, icon: Icon, size, visual }) => (
            <SpotlightCard key={title} className={EXPLORE_CLUB_TILE_CLASSES[size]}>
              <Link
                href={href}
                className={cn(
                  'group/tile rounded-card focus-visible:outline-primary flex h-full gap-6 p-5 focus-visible:outline-2 focus-visible:-outline-offset-2 sm:flex-col sm:p-7',
                  size === 'wide' && 'lg:flex-row lg:justify-between',
                )}
              >
                <div
                  className={cn(
                    'flex flex-1 gap-4 sm:flex-col sm:gap-5',
                    size === 'wide' && 'lg:max-w-[48%]',
                  )}
                >
                  <div className="bg-secondary text-primary group-hover/tile:bg-primary group-hover/tile:text-primary-foreground flex size-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-foreground flex items-center gap-2 text-xl font-semibold tracking-tight">
                      {title}
                      <ArrowRight
                        aria-hidden="true"
                        className="text-primary size-4 transition-transform duration-300 group-hover/tile:translate-x-1"
                      />
                    </h3>
                    <p className="text-muted-foreground mt-1.5 text-sm leading-6">{description}</p>
                  </div>
                </div>
                <div
                  className={cn(
                    'hidden items-end sm:flex',
                    size === 'wide' && 'lg:flex-1 lg:justify-end',
                  )}
                >
                  <ExploreTileVisual
                    kind={visual}
                    memberInitials={memberInitials}
                    memberCount={members.length}
                  />
                </div>
              </Link>
            </SpotlightCard>
          ))}
        </Reveal>
      </ContentColumn>
    </section>
  );
}
