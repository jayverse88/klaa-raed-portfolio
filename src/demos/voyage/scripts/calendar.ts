import { addDays, calendarShift, daysBetween, localToday } from '../data/calendar';
import { formatDate, formatDaysAhead, formatMonth, formatShortDate } from '../../shared/format';
import type { Departure } from '../data/offers';
import type { Locale } from '../../../i18n/routes';

/** The language of the page, read from <html lang>. */
export const pageLang = (): Locale => (document.documentElement.lang === 'en' ? 'en' : 'fr');

/** A date in the style its element asks for: data-format="short" gives "19 nov.", anything else "19 novembre 2026". */
export const formatDay = (lang: Locale, isoDate: string, format?: string): string =>
  format === 'short' ? formatShortDate(lang, isoDate) : formatDate(lang, isoDate);

/** Writes a date into an element that carries data-date, in that element's format. */
export const writeDate = (element: HTMLElement, isoDate: string): void => {
  element.dataset.date = isoDate;
  element.textContent = formatDay(pageLang(), isoDate, element.dataset.format);
};

/** The departure dates behind a month list: one list, or one per group (the finder keeps Omra and trips apart). */
type MonthDates = string[] | Record<string, string[]>;

const readMonthDates = (select: HTMLSelectElement): MonthDates =>
  JSON.parse(select.dataset.monthDates ?? '[]') as MonthDates;

/** The dates of a month list, or of one of its groups. */
export const monthDates = (select: HTMLSelectElement, group?: string): string[] => {
  const data = readMonthDates(select);
  return Array.isArray(data) ? data : (data[group ?? ''] ?? []);
};

/** Fills a month list from departure dates. Its first option ("any month") stays, and so does the choice if still offered. */
export const fillMonths = (select: HTMLSelectElement, dates: string[]): void => {
  const lang = pageLang();
  const chosen = select.value;
  const months = [...new Set(dates.map((date) => date.slice(0, 7)))].sort();
  const [any] = [...select.options];
  select.replaceChildren(...(any ? [any] : []), ...months.map((month) => new Option(formatMonth(lang, month), month)));
  select.value = months.includes(chosen) ? chosen : '';
};

/**
 * Moves every date of the page forward if the page was built long ago (see data/calendar.ts).
 * It must run before anything reads a date; every script calls it first, and the page
 * remembers that it ran, so the dates only move once.
 */
export function syncCalendar(): void {
  const root = document.documentElement;
  if (root.dataset.calendarSynced) return;
  root.dataset.calendarSynced = 'true';

  const earliest = root.dataset.earliest;
  const shift = earliest ? calendarShift(earliest, localToday()) : 0;
  if (!earliest || shift === 0) return;

  const move = (isoDate: string) => addDays(isoDate, shift);
  root.dataset.earliest = move(earliest);

  // Dates written in the page.
  document.querySelectorAll<HTMLElement>('[data-date]').forEach((element) => writeDate(element, move(element.dataset.date ?? '')));
  document.querySelectorAll<HTMLElement>('[data-countdown]').forEach((element) => {
    element.dataset.countdown = move(element.dataset.countdown ?? '');
  });

  // Departures handed to the scripts, with what is derived from them.
  document.querySelectorAll<HTMLElement>('[data-departures]').forEach((element) => {
    const departures = (JSON.parse(element.dataset.departures ?? '[]') as Departure[]).map((departure) => ({
      ...departure,
      date: move(departure.date),
    }));
    const dates = departures.map((departure) => departure.date).sort();
    element.dataset.departures = JSON.stringify(departures);
    if (element.dataset.next) element.dataset.next = dates[0];
    if (element.dataset.months) element.dataset.months = [...new Set(dates.map((date) => date.slice(0, 7)))].join(' ');
  });

  // Dates behind the month lists (a list, or one list per group). Their owners rebuild the options.
  document.querySelectorAll<HTMLSelectElement>('select[data-month-dates]').forEach((select) => {
    const data = readMonthDates(select);
    const moved = Array.isArray(data)
      ? data.map(move)
      : Object.fromEntries(Object.entries(data).map(([group, dates]) => [group, dates.map(move)]));
    select.dataset.monthDates = JSON.stringify(moved);
  });
}

/** "dans 45 jours" next to the dates marked data-countdown. */
export function initCountdowns(): void {
  const lang = pageLang();
  document.querySelectorAll<HTMLElement>('[data-countdown]').forEach((element) => {
    const days = daysBetween(localToday(), element.dataset.countdown ?? '');
    if (!Number.isFinite(days) || days < 0) return;
    element.textContent = formatDaysAhead(lang, days);
    element.hidden = false;
  });
}
