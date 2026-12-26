import { BrainCircuit, Code2, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { LearnTrackId } from '../interfaces/track.interface';

export const LEARN_TRACK_ICONS: Record<LearnTrackId, LucideIcon> = {
  dsa: BrainCircuit,
  'web-development': Code2,
  'ai-ml': Sparkles,
};
