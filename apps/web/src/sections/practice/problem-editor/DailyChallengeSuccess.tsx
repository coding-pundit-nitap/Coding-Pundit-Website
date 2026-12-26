'use client';

import { useEffect, useState } from 'react';

import type { Streak } from '@pundit/contracts';

import { getDailyChallengeStreak } from '@/features/problems';

import { Metric } from './Metric';
import {
  CURRENT_STREAK_LABEL,
  DAILY_CHALLENGE_SUCCESS_DESCRIPTION,
  DAILY_CHALLENGE_SUCCESS_TITLE,
  getDaysText,
  LONGEST_STREAK_LABEL,
} from './ProblemEditor.constants';

export function DailyChallengeSuccess() {
  const [streak, setStreak] = useState<Streak | null>(null);

  useEffect(() => {
    let active = true;

    getDailyChallengeStreak()
      .then((current) => {
        if (active) setStreak(current);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      role="status"
      className="mt-6 rounded-xl border border-green-500/30 bg-green-500/5 p-4 sm:p-5"
    >
      <h3 className="text-base font-semibold text-green-600">{DAILY_CHALLENGE_SUCCESS_TITLE}</h3>
      <p className="text-muted-foreground mt-1 text-sm">{DAILY_CHALLENGE_SUCCESS_DESCRIPTION}</p>

      {streak && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Metric label={CURRENT_STREAK_LABEL} value={getDaysText(streak.currentStreak)} />
          <Metric label={LONGEST_STREAK_LABEL} value={getDaysText(streak.longestStreak)} />
        </div>
      )}
    </div>
  );
}
