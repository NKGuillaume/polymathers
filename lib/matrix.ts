import { listOf, type Point } from "./plane";

export type Machine = { columns: [Point, Point]; shift: Point };
export const DOES_NOTHING: Machine = { columns: [[1, 0], [0, 1]], shift: [0, 0] };
export const SIZES: Record<"poster" | "square", Point> = { poster: [2, 3], square: [1, 1] };

const FINEST = 1e9;
export const exact = (n: number) => Math.round(n * FINEST) / FINEST + 0;

export const send = ({ columns: [first, second], shift }: Machine, [across, up]: Point): Point => [
  exact(across * first[0] + up * second[0] + shift[0]),
  exact(across * first[1] + up * second[1] + shift[1]),
];
const withoutShift = (machine: Machine): Machine => ({ ...machine, shift: [0, 0] });
export const after = (second: Machine, first: Machine): Machine => ({
  columns: [send(withoutShift(second), first.columns[0]), send(withoutShift(second), first.columns[1])],
  shift: send(second, first.shift),
});
export const areaOf = ({ columns: [first, second] }: Machine) => exact(first[0] * second[1] - first[1] * second[0]);
export const cornersOf = (machine: Machine, width: number, height: number) => ([[0, 0], [width, 0], [width, height], [0, height]] as Point[]).map((corner) => send(machine, corner));
export const saysMachine = ({ columns: [first, second], shift }: { columns: Machine["columns"]; shift?: Point }) =>
  `A machine sends [1, 0] to ${listOf(first)} and [0, 1] to ${listOf(second)}${shift ? `, and moves the middle to ${listOf(shift)}` : ""}`;
export const saysCorners = (shape: "poster" | "square", machine: Machine) =>
  `The corners of the ${shape} are now at ${cornersOf(machine, ...SIZES[shape]).map(listOf).join(", ")}`;
