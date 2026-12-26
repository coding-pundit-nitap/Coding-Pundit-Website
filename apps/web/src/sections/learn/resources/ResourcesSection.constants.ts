import { FileText, Lightbulb } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { LEARN_TRACK_ICONS } from '@/features/learn';

export const RESOURCES_TITLE = 'Learning Resources';

export const RESOURCES_DESCRIPTION = 'Free places to learn, sorted by what you want to do.';

export const RESOURCE_ICONS: Record<string, LucideIcon | undefined> = {
  ...LEARN_TRACK_ICONS,
  documentation: FileText,
  projects: Lightbulb,
};
