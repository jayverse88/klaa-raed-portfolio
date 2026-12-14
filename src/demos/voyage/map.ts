/**
 * The destinations map of the home page: every airport placed by its latitude and longitude
 * (a plain grid projection, close enough at this scale), and a curved flight line from each
 * departure city to each destination.
 */
export const MAP_VIEW = { width: 1160, height: 580 } as const;

/** West and north edges of the drawing, and how many units per degree. */
const WEST = -8;
const NORTH = 46;
const SCALE = 10;

/** Latitude and longitude of every airport the agency flies to or from. */
const coordinates: Record<string, readonly [number, number]> = {
  ALG: [36.7, 3.2],
  ORN: [35.6, -0.6],
  TUN: [36.85, 10.2],
  IST: [41.0, 28.9],
  CAI: [30.1, 31.4],
  JED: [21.5, 39.2],
  DXB: [25.25, 55.36],
  DJG: [24.3, 9.45],
  MLE: [4.19, 73.53],
  ZNZ: [-6.17, 39.2],
  KUL: [2.75, 101.7],
};

export type Point = readonly [number, number];

/** Where a latitude and a longitude sit on the drawing. */
const toPoint = ([lat, lon]: readonly [number, number]): Point => [
  Math.round((lon - WEST) * SCALE),
  Math.round((NORTH - lat) * SCALE),
];

/** Where an airport sits on the drawing. */
export const place = (code: string): Point => toPoint(coordinates[code] ?? [0, 0]);

/** A flight line between two points, bowing north like a real route on a flat map. */
export const flightPath = (from: Point, to: Point): string => {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const length = Math.hypot(x2 - x1, y2 - y1);
  const lift = Math.min(140, length * 0.22);
  const cx = Math.round((x1 + x2) / 2);
  const cy = Math.round((y1 + y2) / 2 - lift);
  return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
};

/*
  The land, drawn roughly from a few coastal points (latitude, longitude), so the map shows
  dots on the continents only. Precise enough for a sketch of the region, never meant for navigation.
*/
type Outline = readonly (readonly [number, number])[];

const africa: Outline = [
  [35.8, -5.8], [35.3, -2.9], [36.7, 3.0], [37.1, 9.0], [37.0, 11.0], [33.5, 11.0], [32.9, 13.2], [30.4, 19.6],
  [32.8, 21.7], [31.6, 25.1], [31.2, 29.9], [31.4, 32.3], [29.9, 32.5], [27.2, 33.8], [22.0, 36.9], [18.0, 38.6],
  [15.6, 39.4], [12.6, 43.3], [11.8, 51.2], [2.0, 45.3], [-4.0, 39.7], [-6.8, 39.3], [-10.7, 40.4], [-15.0, 40.7],
  [-20.0, 35.0], [-25.9, 32.6], [-34.0, 25.6], [-34.4, 18.5], [-29.0, 16.9], [-22.9, 14.5], [-12.5, 13.5], [-6.0, 12.3],
  [-1.0, 9.0], [4.0, 9.7], [4.4, 6.0], [6.4, 3.4], [5.5, -0.2], [4.7, -2.0], [5.0, -7.5], [6.3, -10.8], [8.5, -13.2],
  [11.0, -15.6], [14.7, -17.4], [20.9, -17.0], [27.7, -13.2], [31.6, -9.7], [33.6, -7.6],
];

const eurasia: Outline = [
  [52, -14], [52, 116], [21.0, 108.0], [16.0, 108.2], [10.4, 107.1], [8.6, 104.7], [10.5, 104.0], [13.0, 100.9],
  [9.1, 99.3], [6.0, 102.3], [3.8, 103.3], [1.4, 104.2], [1.3, 103.6], [2.2, 101.8], [3.0, 101.4], [5.4, 100.3],
  [8.0, 98.3], [10.0, 98.5], [16.0, 97.6], [16.8, 94.4], [21.9, 89.0], [21.6, 87.5], [17.7, 83.3], [13.0, 80.3],
  [8.1, 77.5], [15.0, 74.0], [19.0, 72.8], [20.9, 70.4], [22.3, 68.9], [24.8, 66.9], [25.3, 60.6], [27.2, 56.3],
  [30.0, 48.9], [29.4, 48.0], [26.6, 50.2], [25.5, 51.5], [24.0, 52.0], [24.5, 54.5], [25.3, 55.4], [26.4, 56.3],
  [24.3, 56.8], [23.6, 58.6], [22.5, 59.8], [20.0, 58.0], [16.9, 54.0], [15.0, 50.0], [12.8, 45.0], [12.8, 43.3],
  [17.0, 42.5], [21.5, 39.1], [24.0, 38.0], [27.9, 35.3], [29.5, 34.9], [27.7, 34.2], [29.9, 32.6], [31.5, 34.4],
  [33.9, 35.5], [36.6, 36.2], [36.8, 34.6], [36.2, 30.5], [37.0, 27.3], [38.4, 26.8], [40.0, 26.2], [40.6, 22.9],
  [38.0, 24.0], [36.5, 22.5], [38.4, 21.0], [40.4, 19.5], [42.6, 18.1], [45.6, 13.8], [44.0, 12.6], [41.9, 16.0],
  [39.8, 18.4], [40.4, 17.0], [38.9, 16.6], [37.9, 15.6], [40.8, 14.2], [41.9, 12.2], [43.7, 10.3], [44.4, 8.9],
  [43.3, 5.4], [43.2, 3.1], [41.4, 2.2], [39.5, -0.4], [37.6, -0.9], [36.7, -4.4], [36.0, -5.6], [36.5, -6.3],
  [37.0, -8.9], [38.7, -9.5], [41.1, -8.7], [43.0, -9.3], [43.5, -3.8], [43.4, -1.8], [46.5, -1.8],
];

/* Inland seas, cut out of the land. */
const blackSea: Outline = [
  [41.2, 29.1], [41.5, 31.5], [42.0, 35.0], [41.0, 39.7], [41.6, 41.6], [43.0, 41.0], [44.6, 38.0], [45.3, 36.5],
  [44.4, 33.5], [46.0, 32.0], [46.5, 30.7], [43.2, 27.9], [42.0, 28.0],
];

const caspian: Outline = [
  [46.8, 49.0], [44.5, 47.0], [42.0, 48.0], [40.0, 49.5], [38.0, 48.9], [36.8, 51.0], [37.0, 54.0], [38.0, 53.8],
  [40.0, 53.0], [41.5, 52.5], [44.0, 51.0], [46.5, 53.0],
];

const islands: Outline[] = [
  [[38.2, 12.5], [38.3, 15.6], [36.7, 15.1], [37.6, 12.6]],
  [[41.2, 9.2], [39.2, 9.6], [39.0, 8.4], [40.9, 8.2]],
  [[-12.0, 49.3], [-16.0, 50.4], [-25.6, 47.1], [-25.0, 44.0], [-16.2, 44.4], [-13.0, 48.3]],
  [[9.8, 80.2], [6.0, 80.6], [6.6, 81.8], [8.5, 81.3]],
  [[5.6, 95.3], [3.0, 98.5], [1.0, 101.0], [-1.0, 103.8], [-5.9, 105.8], [-5.5, 104.5], [-2.0, 100.6], [1.5, 98.5]],
];

/** Every outline as one path; drawn with the even-odd rule, the inland seas become holes. */
export const landPath = [africa, eurasia, blackSea, caspian, ...islands]
  .map((outline) => `M${outline.map((point) => toPoint(point).join(' ')).join('L')}Z`)
  .join('');
