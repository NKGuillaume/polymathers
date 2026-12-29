"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pending } from "@/components/ui/Pending";
import { Wordmark } from "@/components/Wordmark";
import { currentMark, isInLesson, MENU } from "./screens";

export function Sidebar() {
  const pathname = usePathname();
  if (isInLesson(pathname)) return null;
  return (
    <nav aria-label="Main" className="shell sticky top-0 hidden h-dvh w-[232px] shrink-0 flex-col overflow-y-auto px-3 py-6 md:flex">
      <p className="mx-3 mb-8">
        <Wordmark />
      </p>
      <ul className="grid gap-1">
        {MENU.map((item) => {
          const { label, href, Icon } = item;
          const mark = currentMark(pathname, item);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={mark}
                className={`flex min-h-11 items-center gap-3 rounded-ui px-3 text-ui ${
                  mark ? "bg-accent font-bold text-on-accent" : "font-medium hover:bg-surface-2"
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
    </nav>
  );
}
