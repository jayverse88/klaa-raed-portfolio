/**
 * The demo stays online for a long time, so its departures must never end up in the past.
 * When the earliest one gets too close to today, the whole calendar moves forward by whole
 * weeks (a Thursday departure stays a Thursday). The same rule runs at build time and again
 * in the visitor's browser, so a page built months ago still shows upcoming dates.
 */
import { daysBetween } from '../../shared/dates';

export { addDays, daysBetween } from '../../shared/dates';

/** The earliest departure is always at least this many days ahead. */
const LEAD_DAYS = 14;

/** Today in the local time zone, as YYYY-MM-DD. */
export const localToday = (): string => {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
};

/** Days to add to every departure so the earliest one stays LEAD_DAYS ahead of today. */
export const calendarShift = (earliest: string, today: string): number => {
  const gap = daysBetween(today, earliest);
  return gap >= LEAD_DAYS ? 0 : Math.ceil((LEAD_DAYS - gap) / 7) * 7;
};
