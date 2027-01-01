export type Dot = { x: number; y: number };
export type Field = { left: number; right: number; height: number };

const SHALLOWEST = 0.25;
const DEEPEST = 0.64;
const PEAK_OF_A_CURVE = 0.75;

export function lineBetween(from: Dot, to: Dot, field: Field): { path: string; middle: Dot } {
  const y = (from.y + to.y) / 2;
  if (from.x !== to.x) {
    const x = (from.x + to.x) / 2;
    return { path: `M ${from.x} ${from.y} C ${x} ${from.y} ${x} ${to.y} ${to.x} ${to.y}`, middle: { x, y } };
  }
  const share = SHALLOWEST + (DEEPEST - SHALLOWEST) * (Math.abs(from.y - to.y) / field.height);
  const reach = (from.x === field.left ? 1 : -1) * share * (field.right - field.left);
  return { path: `M ${from.x} ${from.y} C ${from.x + reach} ${from.y} ${to.x + reach} ${to.y} ${to.x} ${to.y}`, middle: { x: from.x + reach * PEAK_OF_A_CURVE, y } };
}
