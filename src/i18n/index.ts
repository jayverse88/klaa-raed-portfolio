import { en } from './en';
import { fr, type Dictionary } from './fr';
import type { Locale } from './routes';

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

/** English pages live under /en/, everything else is French. */
export const getLang = (url: URL): Locale => (url.pathname.startsWith('/en/') ? 'en' : 'fr');

export * from './routes';
export type { Dictionary };
