import type { Icon } from "@phosphor-icons/react";
import { ClockCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ClockCounterClockwise";
import { PathIcon } from "@phosphor-icons/react/dist/ssr/Path";
import { SunHorizonIcon } from "@phosphor-icons/react/dist/ssr/SunHorizon";
import { TreeStructureIcon } from "@phosphor-icons/react/dist/ssr/TreeStructure";
import { UserCircleIcon } from "@phosphor-icons/react/dist/ssr/UserCircle";

type MenuItem = { label: string; shortLabel?: string; href: string; Icon: Icon; alsoHolds?: string[] };

export const MENU: MenuItem[] = [
  { label: "Today", href: "/today", Icon: SunHorizonIcon },
  { label: "Pathways", href: "/pathways", Icon: PathIcon },
  { label: "Review", href: "/review", Icon: ClockCounterClockwiseIcon },
  { label: "Concept graph", shortLabel: "Graph", href: "/concepts", Icon: TreeStructureIcon },
  { label: "You", href: "/you", Icon: UserCircleIcon, alsoHolds: ["/practice", "/assessments", "/library"] },
];

export const isAt = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export const isInLesson = (pathname: string) => pathname.startsWith("/lesson/");

export function currentMark(pathname: string, { href, alsoHolds = [] }: Pick<MenuItem, "href" | "alsoHolds">): "page" | "true" | undefined {
  if (isAt(pathname, href)) return "page";
  return alsoHolds.some((held) => isAt(pathname, held)) ? "true" : undefined;
}
