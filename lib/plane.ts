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
