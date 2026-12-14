/** Itri, the dental practice demo: a French-only site under /demos/sante/. */
export const base = '/demos/sante/';

export const pages = {
  home: '/demos/sante/',
  care: '/demos/sante/soins/',
  practice: '/demos/sante/cabinet/',
  booking: '/demos/sante/rendez-vous/',
  contact: '/demos/sante/contact/',
} as const;

export type PageKey = keyof typeof pages;

/** The booking page, opened on a given treatment, day or time. */
export const bookingLink = (choice: { care?: string; date?: string; time?: string } = {}): string => {
  const params = new URLSearchParams(Object.entries(choice).filter((entry): entry is [string, string] => Boolean(entry[1])));
  const query = params.toString();
  return query ? `${pages.booking}?${query}` : pages.booking;
};

/** '/demos/sante/soins/' → 'soins', the shape Astro expects for a [...path] param. */
export const toPathParam = (path: string): string | undefined => path.slice(base.length).replace(/\/$/, '') || undefined;
