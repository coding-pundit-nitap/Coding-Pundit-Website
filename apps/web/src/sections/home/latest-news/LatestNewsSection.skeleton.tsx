import { LATEST_NEWS_SECTION_LABEL } from './LatestNewsSection.constants';

export function LatestNewsSkeleton() {
  return (
    <section
      aria-label={LATEST_NEWS_SECTION_LABEL}
      aria-busy="true"
      className="border-border bg-surface-muted border-b"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:gap-6">
        <div className="bg-border h-3 w-24 shrink-0 animate-pulse rounded" />
        <div className="flex flex-1 flex-col gap-2">
          <div className="bg-border h-3 w-full animate-pulse rounded" />
          <div className="bg-border h-3 w-4/5 animate-pulse rounded" />
        </div>
      </div>
    </section>
  );
}
