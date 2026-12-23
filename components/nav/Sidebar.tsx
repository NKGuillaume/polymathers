"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BooksIcon } from "@phosphor-icons/react/dist/ssr/Books";
import { ListChecksIcon } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { ClockCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ClockCounterClockwise";
import { PathIcon } from "@phosphor-icons/react/dist/ssr/Path";
import { ShuffleIcon } from "@phosphor-icons/react/dist/ssr/Shuffle";
import { SunHorizonIcon } from "@phosphor-icons/react/dist/ssr/SunHorizon";
import { TreeStructureIcon } from "@phosphor-icons/react/dist/ssr/TreeStructure";
import { UserFocusIcon } from "@phosphor-icons/react/dist/ssr/UserFocus";

import { Pending } from "@/components/ui/Pending";

// a lesson has its own top bar and back link, so neither nav shows there
export const inLesson = (pathname: string) => pathname.startsWith("/lesson/");

export const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

const STUDY = [
  { label: "Today", href: "/today", Icon: SunHorizonIcon },
  { label: "Pathways", href: "/pathways", Icon: PathIcon },
  { label: "Review", href: "/review", Icon: ClockCounterClockwiseIcon },
  { label: "Practice", href: "/practice", Icon: ShuffleIcon },
  { label: "Assessments", href: "/assessments", Icon: ListChecksIcon },
  { label: "Concept map", href: "/concepts", Icon: TreeStructureIcon },
];
const ACCOUNT = [
  { label: "Library", href: "/library", Icon: BooksIcon },
  { label: "Profile", href: "/you", Icon: UserFocusIcon },
];

export function Sidebar() {
  const pathname = usePathname();
  if (inLesson(pathname)) return null;
  const list = (items: typeof STUDY) => (
    <ul className="grid gap-1">
      {items.map(({ label, href, Icon }) => {
        const current = isCurrent(pathname, href);
        return (
          <li key={label}>
            <Link
              href={href}
              aria-current={current ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-ui px-3 text-ui ${
                current ? "bg-text font-bold text-ground" : "font-medium hover:bg-surface-2"
              }`}
            >
              <Icon size={20} aria-hidden="true" />
              {label}
              <Pending />
            </Link>
          </li>
        );
      })}
    </ul>
  );
  return (
    <nav aria-label="Main" className="sticky top-0 hidden h-dvh w-[232px] shrink-0 flex-col overflow-y-auto border-r border-line px-3 py-6 md:flex">
      <p className="mx-3 mb-8 text-title font-black tracking-[-0.02em]">Polymathers</p>
      {list(STUDY)}
      <div className="m-3 h-px bg-line" />
      {list(ACCOUNT)}
    </nav>
  );
}
