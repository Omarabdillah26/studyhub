import { BookOpen, CheckCircle2, Layers, Trophy } from 'lucide-react';
import type { RecentActivity } from './types';

export const activityMeta: Record<
  RecentActivity['type'],
  { icon: React.ComponentType<{ className?: string }>; className: string }
> = {
  quiz: { icon: CheckCircle2, className: 'bg-primary/10 text-primary' },
  exam: { icon: Trophy, className: 'bg-amber-500/15 text-amber-600' },
  flashcards: { icon: Layers, className: 'bg-emerald-500/15 text-emerald-600' },
  lesson: { icon: BookOpen, className: 'bg-blue-500/15 text-blue-600' },
};
