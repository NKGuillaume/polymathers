"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClockCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ClockCounterClockwise";
import { PathIcon } from "@phosphor-icons/react/dist/ssr/Path";
import { SunHorizonIcon } from "@phosphor-icons/react/dist/ssr/SunHorizon";
import { TreeStructureIcon } from "@phosphor-icons/react/dist/ssr/TreeStructure";
import { UserCircleIcon } from "@phosphor-icons/react/dist/ssr/UserCircle";
import { Pending } from "@/components/ui/Pending";
import { inLesson, isCurrent } from "./Sidebar";

// Below 768px. "You" also links to the Library.
const TABS = [
  { label: "Today", href: "/today", Icon: SunHorizonIcon },
  { label: "Pathways", href: "/pathways", Icon: PathIcon },
  { label: "Review", href: "/review", Icon: ClockCounterClockwiseIcon },
  { label: "Map", href: "/concepts", Icon: TreeStructureIcon },
  { label: "You", href: "/you", Icon: UserCircleIcon },
];

export function BottomTabs() {
  const pathname = usePathname();
  if (inLesson(pathname) || isCurrent(pathname, "/practice")) return null; // practice fills the phone and has its own way out
  return (
    <nav aria-label="Main" className="sticky bottom-0 grid grid-cols-5 border-t border-line bg-ground px-1 pt-1 pb-6 md:hidden">
      {TABS.map(({ label, href, Icon }) => {
        const current = isCurrent(pathname, href);
        return (
          <Link
            key={label}
            href={href}
            aria-current={current ? "page" : undefined}
            className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-ui text-label font-semibold ${current ? "text-text" : "text-text-2"}`}
          >
            {/* the current tab's icon sits on a square yellow mark, edged in ink on the light ground */}
            <span className={`grid size-7 place-items-center border-[1.5px] ${current ? "border-accent-edge bg-accent text-on-accent" : "border-transparent"}`}>
              <Icon size={20} aria-hidden="true" />
            </span>
            {label}
            <Pending />
          </Link>
        );
      })}
    </nav>
  );
}
