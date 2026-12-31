"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pending } from "@/components/ui/Pending";
import { currentMark, isAt, isInLesson, MENU } from "./screens";

export function BottomTabs() {
  const pathname = usePathname();
  if (isInLesson(pathname) || isAt(pathname, "/practice")) return null;
  return (
    <nav aria-label="Main" className="shell sticky bottom-0 z-10 grid grid-cols-5 px-1 pt-1.5 pb-[max(10px,env(safe-area-inset-bottom))] peer-has-data-bar:hidden md:hidden">
      {MENU.map((item) => {
        const { label, shortLabel, href, Icon } = item;
        const mark = currentMark(pathname, item);
        return (
          <Link
            key={href}
            href={href}
            aria-current={mark}
            className={`flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-ui text-label font-semibold ${mark ? "text-text" : "text-text-2"}`}
          >
            <span className={`grid h-7 w-12 place-items-center rounded-full ${mark ? "bg-accent text-on-accent" : ""}`}>
              <Icon size={20} aria-hidden="true" />
            </span>
            {shortLabel ?? label}
            <Pending />
          </Link>
        );
      })}
    </nav>
  );
}
