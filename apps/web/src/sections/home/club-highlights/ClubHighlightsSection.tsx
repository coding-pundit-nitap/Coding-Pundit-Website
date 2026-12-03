import { Check } from 'lucide-react';

import { Card } from '@pundit/ui';

import { ContentColumn, SectionHeader } from '@/components';

import {
  CLUB_HIGHLIGHTS,
  CLUB_HIGHLIGHTS_DESCRIPTION,
  CLUB_HIGHLIGHTS_EYEBROW,
  CLUB_HIGHLIGHTS_TITLE,
} from './ClubHighlightsSection.constants';

export function ClubHighlightsSection() {
  return (
    <section className="border-border bg-muted/60 border-y py-24 sm:py-28">
      <ContentColumn>
        <SectionHeader
          eyebrow={CLUB_HIGHLIGHTS_EYEBROW}
          title={CLUB_HIGHLIGHTS_TITLE}
          description={CLUB_HIGHLIGHTS_DESCRIPTION}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {CLUB_HIGHLIGHTS.map(({ title, icon: Icon, items }) => (
            <Card key={title} className="reveal p-7">
              <div className="flex items-center gap-3">
                <div className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-xl">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-foreground font-semibold tracking-tight">{title}</h3>
              </div>
              <ul className="mt-6 flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item} className="text-muted-foreground flex items-center gap-3 text-sm">
                    <Check className="text-primary size-4 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </ContentColumn>
    </section>
  );
}
