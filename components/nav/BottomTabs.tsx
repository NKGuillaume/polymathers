"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import { ClockCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ClockCounterClockwise";
import { PathIcon } from "@phosphor-icons/react/dist/ssr/Path";
import { SunHorizonIcon } from "@phosphor-icons/react/dist/ssr/SunHorizon";
import { UserCircleIcon } from "@phosphor-icons/react/dist/ssr/UserCircle";
import { isCurrent } from "./Sidebar";

// Below 768px (design Issue 13). "You" will hold Profile, Library and Settings.
const TABS = [
  { label: "Today", href: "/soon", Icon: SunHorizonIcon },
  { label: "Pathways", href: "/pathways", Icon: PathIcon },
  { label: "Review", href: "/soon", Icon: ClockCounterClockwiseIcon },
  { label: "Tutor", href: "/soon", Icon: ChatCircleTextIcon },
  { label: "You", href: "/soon", Icon: UserCircleIcon },
];

export function BottomTabs() {
  const pathname = usePathname();
  if (pathname.startsWith("/lesson/")) return null; // a lesson has its own top bar and back link (Issue 13)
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
          </Link>
        );
      })}
    </nav>
  );
}
