export type Point = [number, number];
type Range = { x: Point; y: Point };

export const samePoint = (a: Point, b: Point) => a[0] === b[0] && a[1] === b[1];

const PLACES_SHOWN = 100;
export const tidy = (n: number) => Math.round(n * PLACES_SHOWN) / PLACES_SHOWN + 0;
export const listOf = (point: Point) => `[${point.map((n) => String(tidy(n)).replace("-", "\u2212")).join(", ")}]`;

export function whereIs([across, up]: Point, names?: [string, string]): string {
  const [acrossName, upName] = names ?? ["across", "up"];
  return `${tidy(across)} ${acrossName}, ${tidy(up)} ${upName}`;
}

const nearest = (n: number, [low, high]: Point) => Math.min(high, Math.max(low, Math.round(n))) + 0;
export const snapTo = (plane: Range, [across, up]: Point): Point => [nearest(across, plane.x), nearest(up, plane.y)];

const whole = ([low, high]: Point) => Array.from({ length: high - low + 1 }, (_, i) => low + i);
export const spotsIn = ({ x, y }: Range) => whole(x).flatMap((across) => whole(y).map((up): Point => [across, up]));

const STEPS: Record<string, Point> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
export function steppedBy(plane: Range, from: Point, key: string): Point | null {
  if (!Object.hasOwn(STEPS, key)) return null;
  const [across, up] = STEPS[key];
  return snapTo(plane, [from[0] + across, from[1] + up]);
}

const SHORTEST_LINE = 1e-6;
export function acrossPicture({ x: [left, right], y: [low, high] }: Range, line: { x: number; y: number; is: number }): [Point, Point] | null {
  const atSides = line.y ? [left, right].map((across): Point => [across, (line.is - line.x * across) / line.y]).filter(([, up]) => up >= low && up <= high) : [];
  const atEnds = line.x ? [low, high].map((up): Point => [(line.is - line.y * up) / line.x, up]).filter(([across]) => across >= left && across <= right) : [];
  const ends = [...atSides, ...atEnds].toSorted((a, b) => a[0] - b[0] || a[1] - b[1]);
  const [first, last] = [ends[0], ends.at(-1)];
  return first && last && Math.hypot(last[0] - first[0], last[1] - first[1]) > SHORTEST_LINE ? [first, last] : null;
}
