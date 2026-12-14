/**
 * The pantry of Wahat: categories, regions and products.
 * Wahat is a fictional shop: products, prices and stock are made up for the demonstration.
 * Prices are in US cents, so sums never suffer from rounding.
 */
import type { PhotoName } from '../photos';

export type CategoryId = 'dates' | 'oil' | 'honey' | 'spices' | 'tea';

export const categories: readonly { id: CategoryId; name: string; line: string; photo: PhotoName }[] = [
  { id: 'dates', name: 'Dates & figs', line: 'Picked on the branch', photo: 'deglet-nour' },
  { id: 'oil', name: 'Olive oil', line: 'Pressed in Kabylie', photo: 'olive-oil' },
  { id: 'honey', name: 'Honey', line: 'Wild and mountain', photo: 'honey-drip' },
  { id: 'spices', name: 'Spices', line: 'Ground in small batches', photo: 'ras-el-hanout' },
  { id: 'tea', name: 'Tea & gifts', line: 'For long evenings', photo: 'sahara-tea' },
];

export type RegionId = 'biskra' | 'bejaia' | 'kabylie' | 'djelfa' | 'ghardaia' | 'tamanrasset';

export interface Region {
  name: string;
  /** Where exactly, in a few words. */
  place: string;
  /** What grows there, in one sentence. */
  text: string;
  /** A landscape of the region. */
  photo: PhotoName;
  /** Position on the map, in degrees. */
  lon: number;
  lat: number;
}

export const regions: Record<RegionId, Region> = {
  kabylie: {
    name: 'Kabylie',
    place: 'Djurdjura mountains',
    text: 'Old Chemlal olive trees on the slopes, and thyme in flower for the bees.',
    photo: 'olive-tree',
    lon: 4.05,
    lat: 36.71,
  },
  bejaia: {
    name: 'Béni Maouche',
    place: 'Béjaïa hills',
    text: 'Figs dried in the sun on reed mats, as they have been for generations.',
    photo: 'figs',
    lon: 4.77,
    lat: 36.5,
  },
  djelfa: {
    name: 'Djelfa',
    place: 'High steppe',
    text: 'Wild jujube trees, and bees that fly from one to the next all spring.',
    photo: 'bees',
    lon: 3.25,
    lat: 34.67,
  },
  biskra: {
    name: 'Biskra',
    place: 'Tolga palm groves',
    text: 'The home of Deglet Nour, at the gates of the Sahara.',
    photo: 'dates-palm',
    lon: 5.73,
    lat: 34.85,
  },
  ghardaia: {
    name: 'Ghardaïa',
    place: "M'zab valley",
    text: 'Spice stalls where every family keeps its own blend.',
    photo: 'dunes',
    lon: 3.67,
    lat: 32.49,
  },
  tamanrasset: {
    name: 'Tamanrasset',
    place: 'Hoggar',
    text: 'Green tea brewed three times, the way the desert drinks it.',
    photo: 'hoggar',
    lon: 5.52,
    lat: 22.79,
  },
};

export interface Size {
  label: string;
  /** In US cents. */
  price: number;
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  region: RegionId;
  /** The first photo is the main one. */
  photos: readonly PhotoName[];
  sizes: readonly Size[];
  badge?: string;
  /** One short line under the name. */
  line: string;
  description: string;
  /** Three words for the taste. */
  notes: readonly [string, string, string];
  use: string;
  keeps: string;
  /** Products that go well with this one. */
  pairs: readonly string[];
}

export const products: readonly Product[] = [
  {
    slug: 'deglet-nour',
    name: 'Deglet Nour on the branch',
    category: 'dates',
    region: 'biskra',
    photos: ['deglet-nour', 'dates-palm'],
    sizes: [
      { label: '500 g', price: 1400 },
      { label: '1 kg', price: 2400 },
    ],
    badge: 'New harvest',
    line: 'The “date of light”',
    description:
      'Deglet Nour means “date of light”: hold one up to a lamp and its amber flesh glows. These come from the palm groves of Tolga, picked on the branch and packed the same week.',
    notes: ['Honey', 'Caramel', 'Light'],
    use: 'With a glass of mint tea, stuffed with almonds, or chopped into couscous and salads.',
    keeps: 'Up to six months in a cool, dry place. Twelve months in the fridge.',
    pairs: ['sahara-tea', 'jujube-honey', 'ghars-dates'],
  },
  {
    slug: 'ghars-dates',
    name: 'Ghars soft dates',
    category: 'dates',
    region: 'biskra',
    photos: ['ghars-dates'],
    sizes: [
      { label: '500 g', price: 1100 },
      { label: '1 kg', price: 1900 },
    ],
    line: 'Soft, dark and melting',
    description:
      'Ghars is the softest Algerian date, almost a paste in its own skin. It is the date of family pastries: makroud, date-filled biscuits and spreads.',
    notes: ['Molasses', 'Brown sugar', 'Soft'],
    use: 'In pastries, blended into smoothies, or straight from the box.',
    keeps: 'Up to four months in a cool, dry place. Eight months in the fridge.',
    pairs: ['deglet-nour', 'spice-trio', 'thyme-honey'],
  },
  {
    slug: 'beni-maouche-figs',
    name: 'Béni Maouche figs',
    category: 'dates',
    region: 'bejaia',
    photos: ['figs'],
    sizes: [{ label: '400 g', price: 1600 }],
    line: 'Dried in the sun, on reed mats',
    description:
      'The figs of Béni Maouche were the first Algerian food to earn a protected origin label. They are dried slowly in the open air, which keeps them tender and deeply sweet.',
    notes: ['Jam', 'Seeds', 'Sun'],
    use: 'With cheese, on yogurt with a spoon of honey, or chopped into a tagine.',
    keeps: 'Up to six months in a cool, dry place.',
    pairs: ['thyme-honey', 'olive-oil', 'deglet-nour'],
  },
  {
    slug: 'olive-oil',
    name: 'Chemlal extra virgin olive oil',
    category: 'oil',
    region: 'kabylie',
    photos: ['olive-oil'],
    sizes: [
      { label: '500 ml', price: 1900 },
      { label: '1 l', price: 3400 },
    ],
    line: 'From the old trees of Kabylie',
    description:
      'Chemlal is the olive of Kabylie, grown on terraces that families have kept for centuries. Cold pressed within a day of the harvest, it is fruity, green and gently peppery.',
    notes: ['Green almond', 'Artichoke', 'Pepper'],
    use: 'Raw on bread, on salads and soups, or to finish a couscous.',
    keeps: 'Eighteen months away from light and heat.',
    pairs: ['early-harvest-oil', 'spice-trio', 'beni-maouche-figs'],
  },
  {
    slug: 'early-harvest-oil',
    name: 'Early harvest olive oil',
    category: 'oil',
    region: 'kabylie',
    photos: ['olive-oil-pour'],
    sizes: [{ label: '250 ml', price: 1600 }],
    badge: 'Limited',
    line: 'Green olives, first days of autumn',
    description:
      'Pressed from olives picked still green, in the very first days of the season. Less oil comes out of each tree, but it is the most intense of the year: grassy, bitter and long.',
    notes: ['Cut grass', 'Tomato leaf', 'Bitter'],
    use: 'A few drops at the end: on grilled vegetables, white beans or a bowl of chorba.',
    keeps: 'Twelve months away from light and heat.',
    pairs: ['olive-oil', 'chili', 'ras-el-hanout'],
  },
  {
    slug: 'jujube-honey',
    name: 'Wild jujube honey',
    category: 'honey',
    region: 'djelfa',
    photos: ['jujube-honey', 'honey-drip'],
    sizes: [
      { label: '250 g', price: 2900 },
      { label: '500 g', price: 5200 },
    ],
    badge: 'Rare',
    line: 'The honey of the steppe',
    description:
      'Bees gather it from the wild jujube trees of the high steppe, in a short spring season. Dark, thick and slow, it is one of the most prized honeys of North Africa.',
    notes: ['Toffee', 'Dried fruit', 'Warm'],
    use: 'By the spoon, in warm milk, or with dates for an evening snack.',
    keeps: 'Honey keeps for years. It may set over time: warm the jar gently.',
    pairs: ['deglet-nour', 'sahara-tea', 'thyme-honey'],
  },
  {
    slug: 'thyme-honey',
    name: 'Mountain thyme honey',
    category: 'honey',
    region: 'kabylie',
    photos: ['thyme-honey'],
    sizes: [{ label: '250 g', price: 2200 }],
    line: 'Bees in the Djurdjura',
    description:
      'A clear, fragrant honey from the thyme that covers the Djurdjura in early summer. Lighter than jujube honey, with a herbal finish that stays.',
    notes: ['Thyme', 'Lemon', 'Floral'],
    use: 'On bread with butter, in tea, or on figs and cheese.',
    keeps: 'Honey keeps for years. It may set over time: warm the jar gently.',
    pairs: ['beni-maouche-figs', 'jujube-honey', 'sahara-tea'],
  },
  {
    slug: 'ras-el-hanout',
    name: 'Ras el hanout',
    category: 'spices',
    region: 'ghardaia',
    photos: ['ras-el-hanout'],
    sizes: [{ label: '100 g', price: 900 }],
    line: '“The head of the shop”',
    description:
      'Ras el hanout means “the head of the shop”: the best blend a spice seller can make. Ours is ground in small batches in the M’zab valley, warm and round rather than hot.',
    notes: ['Cinnamon', 'Clove', 'Rose'],
    use: 'In tagines, chorba, roast vegetables or a pot of lentils.',
    keeps: 'Twelve months in its closed tin.',
    pairs: ['spice-trio', 'chili', 'olive-oil'],
  },
  {
    slug: 'chili',
    name: 'Sun-dried chili',
    category: 'spices',
    region: 'biskra',
    photos: ['chili'],
    sizes: [{ label: '80 g', price: 800 }],
    line: 'Dried on the rooftops',
    description:
      'Red chilies dried on the flat rooftops of Biskra, then crushed by hand. Fruity before it is hot: the heat comes slowly and does not hide the taste.',
    notes: ['Red pepper', 'Smoke', 'Slow heat'],
    use: 'In chorba, with grilled meat or fish, or on a fried egg.',
    keeps: 'Twelve months in its closed tin.',
    pairs: ['ras-el-hanout', 'early-harvest-oil', 'spice-trio'],
  },
  {
    slug: 'spice-trio',
    name: 'The Algerian spice trio',
    category: 'spices',
    region: 'ghardaia',
    photos: ['spice-trio'],
    sizes: [{ label: '3 × 60 g', price: 1800 }],
    line: 'Cumin, caraway and sweet paprika',
    description:
      'The three spices every Algerian kitchen reaches for: cumin for lentils, caraway for chorba, sweet paprika for almost everything else. Three tins, one box.',
    notes: ['Earthy', 'Anise', 'Sweet pepper'],
    use: 'Your first chorba, a dish of chickpeas, a marinade for the grill.',
    keeps: 'Twelve months in their closed tins.',
    pairs: ['ras-el-hanout', 'chili', 'olive-oil'],
  },
  {
    slug: 'sahara-tea',
    name: 'Sahara green tea with mint',
    category: 'tea',
    region: 'tamanrasset',
    photos: ['sahara-tea', 'tea-glass'],
    sizes: [{ label: '150 g', price: 1200 }],
    line: 'Brewed three times',
    description:
      'Gunpowder green tea and dried mint, the tea of the long evenings in the south. Brewed three times, it goes from strong to sweet to gentle, one small glass at a time.',
    notes: ['Mint', 'Smoke', 'Sweet'],
    use: 'Brew strong, sweeten to taste, pour from high up for the foam.',
    keeps: 'Twelve months in its closed tin.',
    pairs: ['deglet-nour', 'jujube-honey', 'evening-box'],
  },
  {
    slug: 'evening-box',
    name: 'The evening box',
    category: 'tea',
    region: 'tamanrasset',
    photos: ['evening-box'],
    sizes: [{ label: 'Gift box', price: 4900 }],
    badge: 'Gift',
    line: 'Dates, honey and tea, ready to give',
    description:
      'Everything for an evening of tea: Deglet Nour dates (500 g), wild jujube honey (250 g) and Sahara green tea with mint (150 g), in a box with a handwritten card.',
    notes: ['Dates', 'Honey', 'Tea'],
    use: 'A present for someone far away. Add a message at checkout.',
    keeps: 'See each product: the dates are the first to finish anyway.',
    pairs: ['deglet-nour', 'jujube-honey', 'sahara-tea'],
  },
];

export const getProduct = (slug: string): Product | undefined => products.find((product) => product.slug === slug);

export const categoryName = (id: CategoryId): string => categories.find((category) => category.id === id)?.name ?? id;

/** The products shown first on the home page. */
export const featured = ['deglet-nour', 'olive-oil', 'jujube-honey', 'ras-el-hanout'] as const;
