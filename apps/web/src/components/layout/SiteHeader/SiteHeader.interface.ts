import type { ReactNode } from 'react';

import type { CurrentUser } from '@pundit/contracts';

export interface SiteHeaderProps {
  currentUser: CurrentUser | null;
  isSessionLoading: boolean;
  onLogout: () => Promise<boolean>;
  sessionError: string | null;
  search?: ReactNode;
}
