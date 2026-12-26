import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import type { EventDetail } from '@/features/events';

export interface EventDetailSectionProps {
  event: EventDetail;
}

export interface EventFactProps {
  icon: LucideIcon;
  label: string;
  className?: string;
  children: ReactNode;
}
