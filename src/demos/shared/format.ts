import type { Locale } from '../../i18n/routes';

/** Formatting shared by the demos, on the server and in the browser. */
const intlLocale: Record<Locale, string> = { fr: 'fr-DZ', en: 'en-GB' };

const toDate = (isoDate: string) => new Date(`${isoDate}T12:00:00`);

/** 239000 → "239 000 DA" in French, "DZD 239,000" in English. */
export const formatPrice = (lang: Locale, amount: number): string =>
  new Intl.NumberFormat(intlLocale[lang], { style: 'currency', currency: 'DZD', maximumFractionDigits: 0 }).format(
    amount,
  );

/** "2026-11-12" → "12 novembre 2026" / "12 November 2026". */
export const formatDate = (lang: Locale, isoDate: string, withYear = true): string =>
  new Intl.DateTimeFormat(intlLocale[lang], {
    day: 'numeric',
    month: 'long',
    ...(withYear && { year: 'numeric' }),
  }).format(toDate(isoDate));

/** "2026-11-12" → "12 nov." / "12 Nov": for tickets and boards, where space is short. */
export const formatShortDate = (lang: Locale, isoDate: string): string =>
  new Intl.DateTimeFormat(intlLocale[lang], { day: 'numeric', month: 'short' }).format(toDate(isoDate));

/** "2026-11-12" → "novembre 2026" / "November 2026". */
export const formatMonth = (lang: Locale, isoMonth: string): string =>
  new Intl.DateTimeFormat(intlLocale[lang], { month: 'long', year: 'numeric' }).format(toDate(`${isoMonth}-15`));

/** 45 → "dans 45 jours" / "in 45 days"; 1 → "demain" / "tomorrow". */
export const formatDaysAhead = (lang: Locale, days: number): string =>
  new Intl.RelativeTimeFormat(intlLocale[lang], { numeric: 'auto' }).format(days, 'day');

/** A word in its singular or plural form: [one, many]. */
export type PluralForms = readonly [string, string];

/** 1 → "1 voyageur", 0 → "0 voyageur" in French but "0 travellers" in English. */
export const plural = (lang: Locale, count: number, [one, many]: PluralForms): string =>
  `${count} ${new Intl.PluralRules(intlLocale[lang]).select(count) === 'one' ? one : many}`;
