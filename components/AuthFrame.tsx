import Link from "next/link";
import { PlateWall } from "./PlateWall";
import { Wordmark } from "./Wordmark";

export const AuthFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
    <main id="main" className="mx-auto flex w-full max-w-sm flex-col px-4 py-4">
      <Link href="/" className="inline-flex min-h-11 items-center self-start rounded-ui">
        <Wordmark />
      </Link>
      <div className="py-6 lg:my-auto">{children}</div>
    </main>
    <div className="bg-rail p-4 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:items-center lg:p-12">
      <PlateWall className="w-full grid-cols-4 max-lg:[&>:nth-child(n+5)]:hidden lg:grid-cols-3" />
    </div>
  </div>
);
