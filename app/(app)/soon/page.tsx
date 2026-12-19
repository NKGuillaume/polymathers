import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Coming soon · Polymathers" };

export default function SoonPage() {
  return (
    <div className="max-w-(--measure) px-4 py-12 md:px-12">
      <h1 className="text-lesson-title-sm md:text-lesson-title">Coming in the next update</h1>
      <p className="mt-3 text-text-2">This part of Polymathers isn&apos;t built yet.</p>
      <Link href="/pathways" className="mt-6 inline-flex min-h-11 items-center font-semibold underline">
        Go to Pathways
      </Link>
    </div>
  );
}
