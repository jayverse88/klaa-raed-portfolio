/** Wahat, the fine-food shop demo: an English-only site under /demos/boutique/. */
import type { CategoryId } from './data/products';

export const base = '/demos/boutique/';

export const pages = {
  home: '/demos/boutique/',
  shop: '/demos/boutique/shop/',
  basket: '/demos/boutique/basket/',
  checkout: '/demos/boutique/checkout/',
  story: '/demos/boutique/story/',
} as const;

export type PageKey = keyof typeof pages;

/** The page of one product. */
export const productLink = (slug: string): string => `${pages.shop}${slug}/`;

/** The shop, opened on one category. */
export const categoryLink = (category: CategoryId): string => `${pages.shop}?category=${category}`;

/** '/demos/boutique/shop/' → 'shop', the shape Astro expects for a [...path] param. */
export const toPathParam = (path: string): string | undefined => path.slice(base.length).replace(/\/$/, '') || undefined;
