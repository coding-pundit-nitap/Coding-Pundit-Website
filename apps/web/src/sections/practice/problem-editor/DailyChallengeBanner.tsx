import { DAILY_CHALLENGE_DESCRIPTION, DAILY_CHALLENGE_LABEL } from './ProblemEditor.constants';
import type { DailyChallengeBannerProps } from './ProblemEditor.interface';

export function DailyChallengeBanner({ challenge }: DailyChallengeBannerProps) {
  return (
    <div className="border-primary/30 bg-primary/5 mb-5 rounded-xl border p-4">
      <p className="text-primary flex flex-wrap items-center gap-2 text-sm font-semibold">
        {DAILY_CHALLENGE_LABEL}
        <span className="bg-primary/10 rounded-md px-2 py-1 text-xs font-medium">
          #{challenge.number}
        </span>
      </p>
      <p className="text-foreground mt-1 font-semibold">{challenge.title}</p>
      <p className="text-muted-foreground mt-1 text-sm">{DAILY_CHALLENGE_DESCRIPTION}</p>
    </div>
  );
}
