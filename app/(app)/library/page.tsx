import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Plate } from "@/components/Plate";
import { SourceFooter, type Source } from "@/components/lesson/SourceFooter";
import { RowLink } from "@/components/ui/Pending";
import { currentUser } from "@/lib/auth/current-user";
import { serverClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Library · Polymathers" };

export default async function LibraryPage() {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const { data, error } = await supabase.schema("learn").from("sources").select("id, title, authors, license, url, attribution, pathways!inner(slug, title, subjects(slug), lessons!inner(id))").eq("pathways.lessons.status", "published").limit(1, { referencedTable: "pathways.lessons" }).order("title");
  if (error) throw new Error(`library lookup failed: ${error.message}`);

  return (
    <div className="max-w-(--measure) px-4 py-8 md:px-12 md:py-12">
      <h1 className="text-display-sm md:text-display">Library</h1>
      <p className="mt-3 text-text-2">Where the lessons come from, and the pathways built on each source.</p>
      <ul className="mt-8">
        {data.map((s) => (
          <li key={s.id} className="mb-12">
            <h2 className="text-heading">{s.title}</h2>
            <ul className="-mx-2 mt-2">
              {s.pathways.map((p) => (
                <li key={p.slug}>
                  <RowLink href={`/pathways/${p.slug}`} className="flex items-center gap-4 py-2">
                    <Plate slug={p.slug} subject={(p.subjects as unknown as { slug: string } | null)?.slug} className="aspect-[4/3] w-24 shrink-0" />
                    <span className="min-w-0 text-title">{p.title}</span>
                  </RowLink>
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
