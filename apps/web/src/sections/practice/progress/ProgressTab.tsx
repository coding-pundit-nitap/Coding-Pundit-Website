'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { getActiveSession } from '@/features/auth';
import { getUserProblemProgress } from '@/features/problems';
import type { ProblemProgress } from '@/features/problems';

export function ProgressTab() {
  const [items, setItems] = useState<ProblemProgress[]>([]);
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      try {
        const session = await getActiveSession();
        if (!active) return;

        setAuthenticated(Boolean(session));

        if (!session) {
          setLoading(false);
          return;
        }

        const result = await getUserProblemProgress();
        if (active) setItems(result);
      } catch {
        if (active) setError('Unable to load your progress. Try again.');
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProgress();

    return () => {
      active = false;
    };
  }, []);

  const solved = items.filter((item) => item.status === 'SOLVED').length;
  const attempted = items.length - solved;

  return (
    <section className="space-y-6 py-8">
      <div>
        <h2 className="text-xl font-semibold">My Progress</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Track your solved and attempted problems.
        </p>
      </div>

      {loading ? (
        <p className="text-muted-foreground text-sm">Loading your progress...</p>
      ) : error ? (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      ) : authenticated === false ? (
        <p className="text-muted-foreground text-sm">
          Sign in to view your problem-solving progress.
        </p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border-border rounded-xl border p-5">
              <p className="text-muted-foreground text-sm">Solved</p>
              <p className="mt-2 text-3xl font-semibold">{solved}</p>
            </div>
            <div className="border-border rounded-xl border p-5">
              <p className="text-muted-foreground text-sm">Attempted</p>
              <p className="mt-2 text-3xl font-semibold">{attempted}</p>
            </div>
          </div>

          {items.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No problem attempts yet. Start solving to build your progress.
            </p>
          ) : (
            <div className="border-border divide-border divide-y rounded-xl border">
              {items.map((item) => (
                <div
                  key={item.problem.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <Link
                      href={`/practice/${item.problem.slug}`}
                      className="hover:text-primary font-medium"
                    >
                      {item.problem.title}
                    </Link>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {item.problem.difficulty} · {item.attemptsCount} attempts
                    </p>
                  </div>
                  <span className="text-xs font-medium">
                    {item.status === 'SOLVED' ? 'Solved' : 'Attempted'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
