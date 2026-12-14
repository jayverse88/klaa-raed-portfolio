import type { Locale } from '../../i18n/routes';

/** Darb Voyages lives under /demos/voyage/, with its English version under /demos/voyage/en/. */
export const base = '/demos/voyage/';

export const pages = {
  home: { fr: '/demos/voyage/', en: '/demos/voyage/en/' },
  omra: { fr: '/demos/voyage/omra/', en: '/demos/voyage/en/umrah/' },
  trips: { fr: '/demos/voyage/voyages/', en: '/demos/voyage/en/trips/' },
  agency: { fr: '/demos/voyage/agence/', en: '/demos/voyage/en/agency/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof pages;

/** Address of one offer page, from its slug in that language. */
export const offerPath = (lang: Locale, slug: string): string =>
  lang === 'fr' ? `/demos/voyage/offres/${slug}/` : `/demos/voyage/en/offers/${slug}/`;

/** '/demos/voyage/en/umrah/' → 'en/umrah', the shape Astro expects for a [...path] param. */
export const toPathParam = (path: string): string | undefined => path.slice(base.length).replace(/\/$/, '') || undefined;
