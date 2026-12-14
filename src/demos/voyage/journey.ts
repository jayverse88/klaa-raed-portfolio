/**
 * The drawing of the path on the home page: one stop per step of the programme, spread over
 * equal columns, rising and falling like a road, joined by a smooth curve.
 */
export const MAP_WIDTH = 1200;
export const MAP_HEIGHT = 180;

/** Heights of the stops, in turn: the line goes up and down between them. */
const WAVE = [118, 58, 112, 50, 104, 66];

type Point = readonly [number, number];

const round = (value: number) => Math.round(value * 10) / 10;

/** A curve through every point (Catmull-Rom, written as cubic Bézier segments). */
const smoothPath = (points: Point[]): string =>
  points.reduce((path, current, index) => {
    if (index === 0) return `M${current[0]} ${current[1]}`;
    const previous = points[index - 1] ?? current;
    const before = points[index - 2] ?? previous;
    const after = points[index + 1] ?? current;
    const first = [previous[0] + (current[0] - before[0]) / 6, previous[1] + (current[1] - before[1]) / 6].map(round);
    const second = [current[0] - (after[0] - previous[0]) / 6, current[1] - (after[1] - previous[1]) / 6].map(round);
    return `${path} C${first.join(' ')} ${second.join(' ')} ${current[0]} ${current[1]}`;
  }, '');

/** Where each of `count` stops sits on the map, and the line that joins them from edge to edge. */
export const journeyMap = (count: number) => {
  const stops: Point[] = Array.from({ length: count }, (_, index) => [
    round(((index + 0.5) * MAP_WIDTH) / count),
    WAVE[index % WAVE.length] ?? MAP_HEIGHT / 2,
  ]);
  return { stops, path: smoothPath([[0, 150], ...stops, [MAP_WIDTH, 96]]) };
};
