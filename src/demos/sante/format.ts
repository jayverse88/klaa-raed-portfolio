/**
 * French formats of the Itri demo, used on the server and in the browser.
 * A no-break space keeps "10 h 30" or "2 000 DA" on one line.
 */
import { daysBetween } from '../shared/dates';
import { formatPrice } from '../shared/format';
import type { Care } from './data/care';

const NBSP = ' ';
const toDate = (isoDate: string) => new Date(`${isoDate}T12:00:00`);

/** '10:30' → '10 h 30', '09:00' → '9 h'. */
export const formatTime = (time: string): string => {
  const [hours = '0', minutes = '00'] = time.split(':');
  return minutes === '00' ? `${Number(hours)}${NBSP}h` : `${Number(hours)}${NBSP}h${NBSP}${minutes}`;
};

/** 540 minutes since midnight → '9 h'. */
export const formatMinutes = (minutes: number): string =>
  formatTime(`${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`);

/** 30 → '30 min', 60 → '1 h', 90 → '1 h 30'. */
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest}${NBSP}min`;
  return rest ? `${hours}${NBSP}h${NBSP}${rest}` : `${hours}${NBSP}h`;
};

/** '2026-10-12' → 'lundi 12 octobre'. */
export const formatDay = (isoDate: string): string =>
  new Intl.DateTimeFormat('fr-DZ', { weekday: 'long', day: 'numeric', month: 'long' }).format(toDate(isoDate));

/** '2026-10-12' → 'lundi'. */
export const formatWeekday = (isoDate: string): string =>
  new Intl.DateTimeFormat('fr-DZ', { weekday: 'long' }).format(toDate(isoDate));

/** The parts of a short day label: 'lun.', '12', 'oct.'. */
export const dayParts = (isoDate: string) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('fr-DZ', { weekday: 'short', day: 'numeric', month: 'short' })
      .formatToParts(toDate(isoDate))
      .map((part) => [part.type, part.value]),
  );
  return { weekday: parts.weekday ?? '', day: parts.day ?? '', month: parts.month ?? '' };
};

/** 'aujourd’hui', 'demain', or the day itself: 'lundi 12 octobre'. */
export const formatRelativeDay = (isoDate: string, today: string): string => {
  const gap = daysBetween(today, isoDate);
  if (gap === 0) return 'aujourd’hui';
  if (gap === 1) return 'demain';
  return formatDay(isoDate);
};

/** 'demain' → 'Demain'. */
export const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

/** '2 000 DA' or 'dès 5 000 DA'. */
export const formatCarePrice = (item: Pick<Care, 'price' | 'priceFrom'>): string =>
  `${item.priceFrom ? `dès${NBSP}` : ''}${formatPrice('fr', item.price).replace(/\s/g, NBSP)}`;
