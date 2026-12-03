import { Card } from '@pundit/ui';

import { ContentColumn, SectionHeader } from '@/components';

import {
  EXPLORE_CLUB_DESCRIPTION,
  EXPLORE_CLUB_EYEBROW,
  EXPLORE_CLUB_ITEMS,
  EXPLORE_CLUB_TITLE,
} from './ExploreClubSection.constants';

export function ExploreClubSection() {
  return (
    <section id="explore-club" className="py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow={EXPLORE_CLUB_EYEBROW}
          title={EXPLORE_CLUB_TITLE}
          description={EXPLORE_CLUB_DESCRIPTION}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {EXPLORE_CLUB_ITEMS.map(({ title, description, icon: Icon }) => (
            <Card
              key={title}
              className="reveal hover:border-primary/30 hover:shadow-primary/10 group p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground flex size-11 items-center justify-center rounded-xl transition-colors duration-500">
                <Icon className="size-5" />
              </div>
              <h3 className="text-foreground mt-6 font-semibold tracking-tight">{title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-6">{description}</p>
            </Card>
          ))}
        </div>
      </ContentColumn>
    </section>
  );
}
