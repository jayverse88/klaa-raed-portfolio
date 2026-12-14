/** Calendar arithmetic on YYYY-MM-DD dates, shared by the demos. Noon UTC keeps every sum clear of time zones. */
const DAY = 86_400_000;

const toTime = (isoDate: string) => Date.parse(`${isoDate}T12:00:00Z`);

export const addDays = (isoDate: string, days: number): string =>
  new Date(toTime(isoDate) + days * DAY).toISOString().slice(0, 10);

/** Whole days from one date to another (negative when the second one is earlier). */
export const daysBetween = (from: string, to: string): number => Math.round((toTime(to) - toTime(from)) / DAY);

/** 0 for Sunday to 6 for Saturday. */
export const weekday = (isoDate: string): number => new Date(toTime(isoDate)).getUTCDay();
