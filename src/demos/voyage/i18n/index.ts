import type { Locale } from '../../../i18n/routes';
import { en } from './en';
import { fr, type Dictionary } from './fr';

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

export type { Dictionary };
