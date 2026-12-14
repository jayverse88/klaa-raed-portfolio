/**
 * Worldwide delivery from Algiers: zones, countries, prices and arrival dates.
 * Used on the server (product and home pages) and in the browser (basket and checkout).
 * Prices are in US cents. Everything here is fictional.
 */
import { addDays, weekday } from '../../shared/dates';

export type ZoneId = 'dz' | 'mena' | 'europe' | 'americas' | 'world';
export type MethodId = 'standard' | 'express';

export interface Rate {
  price: number;
  /** Days on the road, after the parcel leaves Algiers: [fastest, slowest]. */
  days: readonly [number, number];
}

export const zones: Record<ZoneId, { name: string } & Record<MethodId, Rate>> = {
  dz: { name: 'Algeria', standard: { price: 400, days: [2, 4] }, express: { price: 900, days: [1, 2] } },
  mena: {
    name: 'North Africa and Middle East',
    standard: { price: 1200, days: [5, 8] },
    express: { price: 2400, days: [2, 4] },
  },
  europe: { name: 'Europe', standard: { price: 1400, days: [4, 7] }, express: { price: 2900, days: [2, 3] } },
  americas: { name: 'The Americas', standard: { price: 2400, days: [7, 12] }, express: { price: 4200, days: [3, 5] } },
  world: { name: 'Rest of the world', standard: { price: 2600, days: [8, 14] }, express: { price: 4500, days: [4, 6] } },
};

export const methods: Record<MethodId, { name: string; line: string }> = {
  standard: { name: 'Standard', line: 'Tracked, signed for on delivery' },
  express: { name: 'Express', line: 'Tracked, by air, first in line' },
};

/** Standard delivery is free from this basket total, everywhere. */
export const FREE_FROM = 12000;

/** [ISO code, name, zone], sorted by name. */
const list: readonly (readonly [string, string, ZoneId])[] = [
  ['DZ', 'Algeria', 'dz'],
  ['AU', 'Australia', 'world'],
  ['AT', 'Austria', 'europe'],
  ['BH', 'Bahrain', 'mena'],
  ['BE', 'Belgium', 'europe'],
  ['BR', 'Brazil', 'americas'],
  ['CA', 'Canada', 'americas'],
  ['CN', 'China', 'world'],
  ['CI', 'Côte d’Ivoire', 'world'],
  ['DK', 'Denmark', 'europe'],
  ['EG', 'Egypt', 'mena'],
  ['FI', 'Finland', 'europe'],
  ['FR', 'France', 'europe'],
  ['DE', 'Germany', 'europe'],
  ['GR', 'Greece', 'europe'],
  ['IN', 'India', 'world'],
  ['ID', 'Indonesia', 'world'],
  ['IE', 'Ireland', 'europe'],
  ['IT', 'Italy', 'europe'],
  ['JP', 'Japan', 'world'],
  ['JO', 'Jordan', 'mena'],
  ['KW', 'Kuwait', 'mena'],
  ['LB', 'Lebanon', 'mena'],
  ['LU', 'Luxembourg', 'europe'],
  ['MY', 'Malaysia', 'world'],
  ['MX', 'Mexico', 'americas'],
  ['MA', 'Morocco', 'mena'],
  ['NL', 'Netherlands', 'europe'],
  ['NZ', 'New Zealand', 'world'],
  ['NG', 'Nigeria', 'world'],
  ['NO', 'Norway', 'europe'],
  ['OM', 'Oman', 'mena'],
  ['PL', 'Poland', 'europe'],
  ['PT', 'Portugal', 'europe'],
  ['QA', 'Qatar', 'mena'],
  ['SA', 'Saudi Arabia', 'mena'],
  ['SN', 'Senegal', 'world'],
  ['SG', 'Singapore', 'world'],
  ['ZA', 'South Africa', 'world'],
  ['KR', 'South Korea', 'world'],
  ['ES', 'Spain', 'europe'],
  ['SE', 'Sweden', 'europe'],
  ['CH', 'Switzerland', 'europe'],
  ['TN', 'Tunisia', 'mena'],
  ['TR', 'Turkey', 'mena'],
  ['AE', 'United Arab Emirates', 'mena'],
  ['GB', 'United Kingdom', 'europe'],
  ['US', 'United States', 'americas'],
];

export const countries = list.map(([code, name, zone]) => ({ code, name, zone }));

export type Country = (typeof countries)[number];

export const DEFAULT_COUNTRY = 'FR';

export const findCountry = (code: string | null | undefined): Country | undefined =>
  countries.find((country) => country.code === code?.toUpperCase());

/** The shipping price of a basket, in cents. */
export const shippingPrice = (zone: ZoneId, method: MethodId, subtotal: number): number =>
  method === 'standard' && subtotal >= FREE_FROM ? 0 : zones[zone][method].price;

/**
 * Parcels leave Algiers on the next working day (Sunday to Thursday), then travel.
 * Returns the earliest and latest arrival dates, as YYYY-MM-DD.
 */
export const arrivalRange = (today: string, rate: Rate): readonly [string, string] => {
  let leaves = addDays(today, 1);
  while (weekday(leaves) === 5 || weekday(leaves) === 6) leaves = addDays(leaves, 1);
  return [addDays(leaves, rate.days[0]), addDays(leaves, rate.days[1])];
};
