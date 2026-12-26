import { ContentColumn } from '@/components';

export function ProblemListSkeleton() {
  return (
    <ContentColumn aria-busy="true" className="space-y-8 py-10 sm:py-12">
      <div className="bg-muted rounded-card h-56 motion-safe:animate-pulse sm:h-40" />
      <div className="bg-muted h-11 rounded-xl motion-safe:animate-pulse" />
      <div className="bg-muted rounded-card h-[36rem] motion-safe:animate-pulse" />
    </ContentColumn>
  );
}
