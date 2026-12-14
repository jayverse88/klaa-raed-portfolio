import type { ImageMetadata } from 'astro';

/**
 * Every photo of the demo, by name, with the point to keep in view when a frame crops it.
 * The files live in src/assets/demos/voyage/<name>.webp (free photos from Unsplash).
 */
export const photos = {
  'makkah-arch': '50% 50%',
  'madinah-minarets': '55% 50%',
  'kaaba-pilgrims': '60% 85%',
  'makkah-fajr': '50% 45%',
  'kaaba-door': '50% 40%',
  'kaaba-tower': '50% 55%',
  'madinah-umbrellas': '40% 50%',
  'madinah-sun': '62% 50%',
  'tower-palm': '50% 50%',
  'madinah-lattice': '42% 50%',
  istanbul: '72% 50%',
  'istanbul-sea': '50% 50%',
  'kuala-lumpur': '43% 50%',
  langkawi: '45% 50%',
  'egypt-giza': '42% 50%',
  egypt: '55% 50%',
  tunisia: '50% 50%',
  'tunisia-alley': '50% 50%',
  zanzibar: '50% 50%',
  'zanzibar-alley': '50% 50%',
  plane: '35% 50%',
  'algiers-casbah': '35% 50%',
  dubai: '50% 45%',
  'dubai-desert': '45% 55%',
  djanet: '50% 50%',
  'djanet-road': '45% 55%',
  maldives: '50% 50%',
  'maldives-aerial': '50% 50%',
} as const;

export type PhotoName = keyof typeof photos;

const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/demos/voyage/*.webp', { eager: true });

/** The optimised image for a photo name, or undefined while the file is not there yet. */
export const getPhoto = (name: PhotoName): ImageMetadata | undefined =>
  files[`../../assets/demos/voyage/${name}.webp`]?.default;
