import Link from "next/link";
import { BUTTON, PRIMARY } from "@/components/ui/styles";

export default function NotFound() {
  return (
    <div className="px-4 py-12 md:px-12">
      <h1 className="text-display-sm md:text-display text-balance">Page not found</h1>
      <p className="mt-3 max-w-(--measure) text-text-2">The link may be old, or the lesson may have moved.</p>
      <Link href="/today" className={`${BUTTON} ${PRIMARY} mt-6`}>
        Go to Today
      </Link>
    </div>
  );
}
