import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/routes';
import { pages as boutique } from '../demos/boutique/routes';
import { pages as sante } from '../demos/sante/routes';
import { pages as voyage } from '../demos/voyage/routes';
import boutiquePreview from '../assets/projects/demos/boutique.webp';
import santePreview from '../assets/projects/demos/sante.webp';
import voyagePreview from '../assets/projects/demos/voyage.webp';

/**
 * The demo websites, in the order the Work page shows them.
 * Their names and descriptions live in the dictionaries, under work.demos.
 * A demo without an address is still being built. `languages` says which languages the demo itself is written in.
 * `preview` is a capture of the demo's home page, shown on its card.
 */
export const demos: {
  id: 'voyage' | 'sante' | 'boutique';
  languages: Locale[];
  preview: ImageMetadata;
  href?: Record<Locale, string>;
}[] = [
  { id: 'voyage', languages: ['fr', 'en'], preview: voyagePreview, href: voyage.home },
  // Itri is in French only: both versions of the portfolio lead to the same address.
  { id: 'sante', languages: ['fr'], preview: santePreview, href: { fr: sante.home, en: sante.home } },
  // Wahat is in English only: both versions of the portfolio lead to the same address.
  { id: 'boutique', languages: ['en'], preview: boutiquePreview, href: { fr: boutique.home, en: boutique.home } },
];
