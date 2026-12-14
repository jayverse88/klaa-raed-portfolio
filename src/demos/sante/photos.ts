import type { ImageMetadata } from 'astro';

/**
 * Every photo of the demo, by name, with the point to keep in view when a frame crops it.
 * The files live in src/assets/demos/sante/<name>.webp (free photos from Unsplash).
 */
export const photos = {
  'room-window': '50% 62%',
  'room-orange': '38% 60%',
  'room-white': '55% 55%',
  'room-wide': '45% 55%',
  'chair-orange': '62% 60%',
  'tools-tray': '50% 50%',
  'tools-red': '62% 45%',
  'tools-gloved': '58% 45%',
  brushes: '50% 58%',
  'xray-screen': '52% 40%',
  'xray-panoramic': '50% 52%',
  'waiting-room': '45% 72%',
  'smile-woman': '42% 30%',
  'smile-portrait': '50% 62%',
  'smile-family': '50% 32%',
} as const;

export type PhotoName = keyof typeof photos;

const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/demos/sante/*.webp', { eager: true });

/** The optimised image for a photo name, or undefined while the file is not there yet. */
export const getPhoto = (name: PhotoName): ImageMetadata | undefined =>
  files[`../../assets/demos/sante/${name}.webp`]?.default;
