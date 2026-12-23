import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import { serverClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Library · Polymathers" };

export default async function LibraryPage() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const { data, error } = await supabase.schema("learn").from("sources").select("id, title, authors, license, url, attribution, pathways(slug, title)").order("title");
  if (error) throw new Error(`library lookup failed: ${error.message}`);

  return (
    <div className="max-w-(--measure) px-4 py-8 md:px-12 md:py-12">
      <h1 className="text-lesson-title-sm md:text-lesson-title">Library</h1>
      <p className="mt-3 text-text-2">Where the lessons come from, and the pathways built on each source.</p>
      <ul className="mt-8">
        {data.filter((s) => s.pathways.length > 0).map((s) => (
          <li key={s.id} className="mb-12">
            <h2 className="text-title">{s.title}</h2>
            <ul className="mt-2">
              {s.pathways.map((p) => (
                <li key={p.slug}>
                  <Link href={`/pathways/${p.slug}`} className="inline-flex min-h-11 items-center font-semibold underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
            <SourceFooter source={s as unknown as Source} className="mt-2" />
          </li>
        ))}
      </ul>
    </div>
  );
}
