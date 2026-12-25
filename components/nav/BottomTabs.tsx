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

const TABS = [
  { label: "Today", href: "/today", Icon: SunHorizonIcon },
  { label: "Pathways", href: "/pathways", Icon: PathIcon },
  { label: "Review", href: "/review", Icon: ClockCounterClockwiseIcon },
  { label: "Graph", href: "/concepts", Icon: TreeStructureIcon },
  { label: "You", href: "/you", Icon: UserCircleIcon },
];

export function BottomTabs() {
  const pathname = usePathname();
  if (inLesson(pathname) || isCurrent(pathname, "/practice")) return null;
  return (
    <nav aria-label="Main" className="shell sticky bottom-0 z-10 grid grid-cols-5 px-1 pt-1.5 pb-[max(10px,env(safe-area-inset-bottom))] peer-has-data-bar:hidden md:hidden">
      {TABS.map(({ label, href, Icon }) => {
        const current = isCurrent(pathname, href);
        return (
          <Link
            key={label}
            href={href}
            aria-current={current ? "page" : undefined}
            className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-ui text-label font-semibold ${current ? "text-text" : "text-text-2"}`}
          >
            <span className={`grid h-7 w-12 place-items-center rounded-full ${current ? "bg-accent text-on-accent" : ""}`}>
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
