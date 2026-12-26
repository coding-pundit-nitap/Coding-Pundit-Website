import type { CoreTeamMember } from '@/features/core-team';

import type { EXPLORE_CLUB_ITEMS } from './ExploreClubSection.constants';

export interface ExploreTileVisualProps {
  kind: (typeof EXPLORE_CLUB_ITEMS)[number]['visual'];
  members: Pick<CoreTeamMember, 'slug' | 'initials'>[];
  memberCount: number;
}
