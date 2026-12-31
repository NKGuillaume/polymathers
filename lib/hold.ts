import { samePoint, type Point } from "@/lib/plane";

export type Hold = { pointer: number; hasMoved: boolean } | null;

export const grab = (hold: Hold, pointer: number, isFirstFinger: boolean): Hold => (hold && !isFirstFinger ? hold : { pointer, hasMoved: false });
export const isHeldBy = (hold: Hold, pointer: number) => hold?.pointer === pointer;
export const carry = (hold: Hold, from: Point, to: Point): Hold => hold && { ...hold, hasMoved: hold.hasMoved || !samePoint(from, to) };
