/**
 * Opening hours and appointment slots of Itri. The practice is in Algiers, so "now" is always
 * read in the Africa/Algiers time zone, whatever the visitor's computer says.
 * The taken slots are made up, but always the same for a given day and time.
 */
import { addDays, weekday } from '../../shared/dates';

interface Hours {
  /** Minutes since midnight. */
  open: number;
  close: number;
  /** No appointment during the lunch break. */
  lunch?: readonly [number, number];
}

/** By weekday, 0 for Sunday: Sunday to Thursday all day, Saturday morning, closed on Friday. */
export const HOURS: Record<number, Hours | null> = {
  0: { open: 540, close: 1080, lunch: [750, 810] },
  1: { open: 540, close: 1080, lunch: [750, 810] },
  2: { open: 540, close: 1080, lunch: [750, 810] },
  3: { open: 540, close: 1080, lunch: [750, 810] },
  4: { open: 540, close: 1080, lunch: [750, 810] },
  5: null,
  6: { open: 540, close: 840 },
};

/** Length of a slot, in minutes. */
const SLOT = 30;
/** A slot must start at least this long after now to be booked online. */
const NOTICE = 60;
/** Out of 100, how many slots are already taken. */
const TAKEN = 42;

export interface Slot {
  time: string;
  free: boolean;
}

export interface Now {
  date: string;
  /** Minutes since midnight. */
  minutes: number;
}

/** The length of the shortest appointment: the default when no treatment is chosen yet. */
export const SHORTEST = SLOT;

export const toMinutes = (time: string): number => {
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** A small, stable hash (FNV-1a): the same day and time always give the same answer. */
const hash = (text: string) =>
  [...text].reduce((value, character) => Math.imul(value ^ character.charCodeAt(0), 16777619) >>> 0, 2166136261);

export const hoursOf = (date: string): Hours | null => HOURS[weekday(date)] ?? null;

/** The current date and time in Algiers. */
export const algiersNow = (): Now => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Algiers',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map((part) => [part.type, part.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
};

/**
 * The times a treatment of the given length can start on a day, from now on.
 * The practice works in blocks of 30 minutes: a 45-minute treatment needs two blocks in a row,
 * both free, and it cannot run into the lunch break or past closing time.
 * Times that are past, or too close to now, are left out; times already taken are kept, marked not free.
 */
export const daySlots = (date: string, now: Now, duration: number = SHORTEST): Slot[] => {
  const hours = hoursOf(date);
  if (!hours || date < now.date) return [];

  const isOpen = (minutes: number) =>
    minutes >= hours.open &&
    minutes + SLOT <= hours.close &&
    !(hours.lunch && minutes >= hours.lunch[0] && minutes < hours.lunch[1]);
  const isFree = (minutes: number) => hash(`${date} ${toTime(minutes)}`) % 100 >= TAKEN;
  const blocks = Math.max(1, Math.ceil(duration / SLOT));

  const slots: Slot[] = [];
  for (let start = hours.open; start + SLOT <= hours.close; start += SLOT) {
    const span = Array.from({ length: blocks }, (_, index) => start + index * SLOT);
    if (!span.every(isOpen)) continue;
    if (date === now.date && start < now.minutes + NOTICE) continue;
    slots.push({ time: toTime(start), free: span.every(isFree) });
  }
  return slots;
};

/** The coming days, with the number of free start times in each. */
export const upcomingDays = (count: number, now: Now, duration: number = SHORTEST) =>
  Array.from({ length: count }, (_, index) => {
    const date = addDays(now.date, index);
    return { date, open: Boolean(hoursOf(date)), free: daySlots(date, now, duration).filter((slot) => slot.free).length };
  });

/** The first free start time from now on. */
export const nextFreeSlot = (now: Now, duration: number = SHORTEST): { date: string; time: string } | undefined => {
  for (let index = 0; index < 30; index += 1) {
    const date = addDays(now.date, index);
    const slot = daySlots(date, now, duration).find((item) => item.free);
    if (slot) return { date, time: slot.time };
  }
  return undefined;
};

/** Whether the practice is open now; if not, when it opens next. */
export const openState = (now: Now): { open: true; closes: number } | { open: false; opens: { date: string; minutes: number } } => {
  const today = hoursOf(now.date);
  if (today && now.minutes >= today.open && now.minutes < today.close) return { open: true, closes: today.close };
  if (today && now.minutes < today.open) return { open: false, opens: { date: now.date, minutes: today.open } };
  for (let index = 1; index <= 7; index += 1) {
    const date = addDays(now.date, index);
    const hours = hoursOf(date);
    if (hours) return { open: false, opens: { date, minutes: hours.open } };
  }
  return { open: false, opens: { date: now.date, minutes: 0 } };
};
