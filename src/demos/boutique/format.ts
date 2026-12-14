/** Formatting for Wahat (English, US dollars), shared by the pages and the scripts. */
import type { PluralForms } from '../shared/format';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const wholeMoney = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/** 1400 → "$14", 1450 → "$14.50". */
export const formatPrice = (cents: number): string =>
  cents % 100 === 0 ? wholeMoney.format(cents / 100) : money.format(cents / 100);

const toDate = (isoDate: string) => new Date(`${isoDate}T12:00:00Z`);

const dayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });

/** "2026-10-14" → "Wed 14 Oct". */
export const formatDay = (isoDate: string): string => dayFormat.format(toDate(isoDate)).replace(',', '');

/** Two dates → "Wed 14 to Mon 19 Oct" (the month is only written once when it is the same). */
export const formatRange = ([from, to]: readonly [string, string]): string => {
  const first = formatDay(from);
  const last = formatDay(to);
  const sameMonth = from.slice(0, 7) === to.slice(0, 7);
  return `${sameMonth ? first.replace(/\s\S+$/, '') : first} to ${last}`;
};

/** 1 → "1 product", 3 → "3 products". */
export const count = (value: number, [one, many]: PluralForms): string => `${value} ${value === 1 ? one : many}`;

/** Today in Algiers, as YYYY-MM-DD: parcels leave from there. */
export const todayInAlgiers = (now = new Date()): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Algiers' }).format(now);
