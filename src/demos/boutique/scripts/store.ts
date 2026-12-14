/**
 * What the visitor chose: the basket lines and the delivery country.
 * Both are kept in this browser only (localStorage), so the basket survives a reload.
 * If storage is blocked (private window, strict settings), everything still works for the visit.
 */
import { DEFAULT_COUNTRY, findCountry } from '../data/shipping';
import type { Size } from '../data/products';

export interface CatalogItem {
  slug: string;
  name: string;
  sizes: Size[];
  thumb: string;
  link: string;
}

export interface Line {
  slug: string;
  /** Index of the size in the product's list. */
  size: number;
  quantity: number;
}

const BASKET_KEY = 'wahat-basket';
const COUNTRY_KEY = 'wahat-country';
export const MAX_QUANTITY = 12;

/** The products, as written in the page by the layout. */
export const catalog: CatalogItem[] = (() => {
  try {
    return JSON.parse(document.getElementById('w-catalog')?.textContent ?? '[]') as CatalogItem[];
  } catch {
    return [];
  }
})();

export const findItem = (slug: string): CatalogItem | undefined => catalog.find((item) => item.slug === slug);

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: string | null): void => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Storage blocked: the choice simply lasts for this visit.
  }
};

/** Only keeps lines that still match a product and a size. */
const clean = (value: unknown): Line[] => {
  if (!Array.isArray(value)) return [];
  return value
    .filter((line): line is Line => {
      const item = findItem(line?.slug);
      return Boolean(item) && Number.isInteger(line.size) && Boolean(item!.sizes[line.size]) && Number.isInteger(line.quantity);
    })
    .map((line) => ({ ...line, quantity: Math.min(Math.max(line.quantity, 1), MAX_QUANTITY) }));
};

let lines: Line[] = (() => {
  try {
    return clean(JSON.parse(read(BASKET_KEY) ?? '[]'));
  } catch {
    return [];
  }
})();

type Listener = (change: { added?: Line }) => void;
const listeners = new Set<Listener>();

const save = (change: { added?: Line } = {}) => {
  write(BASKET_KEY, lines.length ? JSON.stringify(lines) : null);
  listeners.forEach((listener) => listener(change));
};

export const basket = {
  lines: (): readonly Line[] => lines,

  count: (): number => lines.reduce((sum, line) => sum + line.quantity, 0),

  /** In US cents. */
  subtotal: (): number =>
    lines.reduce((sum, line) => sum + (findItem(line.slug)?.sizes[line.size]?.price ?? 0) * line.quantity, 0),

  add(slug: string, size: number, quantity = 1): void {
    const existing = lines.find((line) => line.slug === slug && line.size === size);
    if (existing) existing.quantity = Math.min(existing.quantity + quantity, MAX_QUANTITY);
    else lines = clean([...lines, { slug, size, quantity }]);
    save({ added: { slug, size, quantity } });
  },

  setQuantity(slug: string, size: number, quantity: number): void {
    if (quantity < 1) return basket.remove(slug, size);
    lines = lines.map((line) =>
      line.slug === slug && line.size === size ? { ...line, quantity: Math.min(quantity, MAX_QUANTITY) } : line,
    );
    save();
  },

  remove(slug: string, size: number): void {
    lines = lines.filter((line) => !(line.slug === slug && line.size === size));
    save();
  },

  clear(): void {
    lines = [];
    save();
  },

  subscribe(listener: Listener): void {
    listeners.add(listener);
  },
};

// Another tab changed the basket: follow it.
window.addEventListener('storage', (event) => {
  if (event.key !== BASKET_KEY) return;
  try {
    lines = clean(JSON.parse(event.newValue ?? '[]'));
  } catch {
    lines = [];
  }
  listeners.forEach((listener) => listener({}));
});

/** The delivery country: the last one chosen, or a guess from the browser language, or France. */
let country = (() => {
  const saved = findCountry(read(COUNTRY_KEY));
  if (saved) return saved.code;
  const guess = navigator.languages
    .map((language) => findCountry(language.split('-')[1]))
    .find(Boolean);
  return guess?.code ?? DEFAULT_COUNTRY;
})();

const countryListeners = new Set<(code: string) => void>();

export const delivery = {
  country: (): string => country,

  setCountry(code: string): void {
    if (!findCountry(code) || code === country) return;
    country = code;
    write(COUNTRY_KEY, code);
    countryListeners.forEach((listener) => listener(code));
  },

  subscribe(listener: (code: string) => void): void {
    countryListeners.add(listener);
  },
};
