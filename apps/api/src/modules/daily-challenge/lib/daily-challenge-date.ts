const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface DailyChallengeDateInfo {
  dateKey: Date;
  startAt: Date;
  endAt: Date;
  resetsAt: string;
}

export function getDailyChallengeDateInfo(now: Date = new Date()): DailyChallengeDateInfo {
  const shifted = new Date(now.getTime() + IST_OFFSET_MS);
  const dateKey = new Date(
    Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()),
  );
  const startAt = new Date(dateKey.getTime() - IST_OFFSET_MS);
  const endAt = new Date(startAt.getTime() + DAY_MS);

  return {
    dateKey,
    startAt,
    endAt,
    resetsAt: endAt.toISOString(),
  };
}

export function parseIstDateKey(value: string): Date {
  const [year, month, day] = value.split('-').map(Number);

  if (year === undefined || month === undefined || day === undefined) {
    throw new Error('Invalid IST date key');
  }

  return new Date(Date.UTC(year, month - 1, day));
}
