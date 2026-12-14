import type { ImageMetadata } from 'astro';

/**
 * Every photo of the demo, by name, with the point to keep in view when a frame crops it.
 * The files live in src/assets/demos/boutique/<name>.webp (free photos from Unsplash).
 */
export const photos = {
  'deglet-nour': '50% 45%',
  'ghars-dates': '50% 50%',
  'evening-box': '55% 55%',
  figs: '50% 55%',
  'olive-oil': '45% 50%',
  'olive-oil-pour': '50% 50%',
  'jujube-honey': '35% 55%',
  'thyme-honey': '50% 50%',
  'honey-drip': '50% 45%',
  'ras-el-hanout': '50% 40%',
  chili: '50% 50%',
  'spice-trio': '50% 50%',
  'sahara-tea': '50% 50%',
  'tea-glass': '50% 55%',
  'palms-gold': '50% 40%',
  'dunes-night': '50% 60%',
  'palm-leaves': '50% 50%',
  'dates-palm': '50% 40%',
  'olive-tree': '50% 50%',
  bees: '50% 50%',
  hoggar: '50% 55%',
  oasis: '50% 60%',
  dunes: '50% 60%',
} as const;

export type PhotoName = keyof typeof photos;

const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/demos/boutique/*.webp', { eager: true });

/** The optimised image for a photo name, or undefined while the file is not there yet. */
export const getPhoto = (name: PhotoName): ImageMetadata | undefined =>
  files[`../../assets/demos/boutique/${name}.webp`]?.default;
