export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Every page of the site, with its address in each language. */
export const routes = {
  home: { fr: '/', en: '/en/' },
  work: { fr: '/realisations/', en: '/en/work/' },
  pianoPiano: { fr: '/realisations/piano-piano/', en: '/en/work/piano-piano/' },
  services: { fr: '/services/', en: '/en/services/' },
  about: { fr: '/a-propos/', en: '/en/about/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  thanks: { fr: '/merci/', en: '/en/thanks/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export const otherLocale = (lang: Locale): Locale => (lang === 'fr' ? 'en' : 'fr');

/** Turns '/en/work/' into 'en/work', the shape Astro expects for a [...path] param. */
export const toPathParam = (path: string): string | undefined =>
  path.replace(/^\/|\/$/g, '') || undefined;
