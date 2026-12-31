import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BooksIcon } from "@phosphor-icons/react/dist/ssr/Books";
import { ListChecksIcon } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { ShuffleIcon } from "@phosphor-icons/react/dist/ssr/Shuffle";
import { SignOutButton } from "@/components/nav/SignOutButton";
import { RowLink } from "@/components/ui/Pending";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { currentUser } from "@/lib/auth/current-user";
import { rank, type MindStatus } from "@/lib/mind";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";
import { setAwakenLink } from "./actions";

export const metadata: Metadata = { title: "You · Polymathers" };

const LINKS = [
  { label: "Practice", href: "/practice", Icon: ShuffleIcon, note: "Lessons you have started, with the ideas you miss more often" },
  { label: "Assessments", href: "/assessments", Icon: ListChecksIcon, note: "What your recalls and reviews showed" },
  { label: "Library", href: "/library", Icon: BooksIcon, note: "Where the lessons come from" },
];

export default async function YouPage() {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const { data: profile, error } = await supabase.schema("learn").from("profiles").select("username").eq("user_id", user.id).maybeSingle();
  if (error) throw new Error(`profile lookup failed: ${error.message}`);
  const { data, error: merr } = await adminClient().schema("learn").rpc("mind_status", { p_user: user.id });
  if (merr) console.error("mind_status:", merr.message);
  const mind = data as MindStatus | null;

  return (
    <div className="max-w-(--measure) px-4 py-8 md:px-12 md:py-12">
      <h1 className="text-display-sm md:text-display">You</h1>
      <p className="mt-3 text-text-2">
        Signed in as <span className="font-semibold text-text">{profile?.username ?? user.email}</span>
      </p>
      <ul className="mt-6 grid gap-1 rounded-[20px] bg-surface p-2">
        {LINKS.map(({ label, href, note, Icon }) => (
          <li key={href}>
            <RowLink href={href} className="flex min-h-16 items-center gap-4 px-3 py-3">
              <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-surface-2">
                <Icon size={22} />
              </span>
              <span className="min-w-0">
                <span className="block text-title">{label}</span>
                <span className="block text-small text-text-2">{note}</span>
              </span>
            </RowLink>
          </li>
        ))}
      </ul>
      <section aria-labelledby="awaken" className="mt-6 rounded-[20px] bg-surface p-5 md:p-6">
        <h2 id="awaken" className="text-heading">Awaken</h2>
        {!mind ? (
          <p className="mt-2">Your Mind numbers could not be loaded. Try again later.</p>
        ) : mind.linked ? (
          <>
            <p className="mt-2">
              Mind <span className="font-semibold">{Math.floor(mind.mind)}</span>, rank <span className="font-semibold">{rank(mind.mind)}</span>.{" "}
              {mind.studied_today ? "Today counts." : "Today does not count yet: finish a lesson checkpoint or a review."}
            </p>
            <table className="mt-4 w-full border-t border-line text-left">
              <caption className="pb-2 text-left text-small text-text-2">This is all that Awaken can see. Levels go from 0 to 30.</caption>
              <thead className="text-small text-text-2">
                <tr className="border-b border-line">
                  <th scope="col" className="py-2 font-normal">Subject</th>
                  <th scope="col" className="py-2 text-right font-normal">Level</th>
                  <th scope="col" className="py-2 text-right font-normal">Rank</th>
                </tr>
              </thead>
              <tbody>
                {mind.subjects.map((s) => (
                  <tr key={s.slug} className="border-b border-line">
                    <th scope="row" className="py-2 font-normal">
                      {s.name}
                      {s.fading > 0 && <span className="text-small text-text-2"> · {s.fading} fading</span>}
                    </th>
                    <td className="py-2 text-right">{Math.floor(s.level)}</td>
                    <td className="py-2 text-right font-semibold">{rank(s.level)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <form action={setAwakenLink.bind(null, false)} className="mt-4">
              <SubmitButton primary={false}>Stop showing my learning in Awaken</SubmitButton>
            </form>
          </>
        ) : (
          <>
            <p className="mt-2">
              Let what you remember here grow the Mind of your Awaken character. Awaken gets your levels and the days you studied, never your answers.
            </p>
            <p className="mt-2 text-small text-text-2">
              While this is on, a day without a lesson checkpoint or a review costs a little Mind and Constitution. You can turn it off at any time. Awaken itself will show Mind after its next update.
            </p>
            <form action={setAwakenLink.bind(null, true)} className="mt-4">
              <SubmitButton primary={false}>Show my learning in Awaken</SubmitButton>
            </form>
          </>
        )}
      </section>
      <SignOutButton className={`${BUTTON} ${GHOST} mt-10`} />
    </div>
  );
}
