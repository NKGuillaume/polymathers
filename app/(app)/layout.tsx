import { redirect } from "next/navigation";
import { BottomTabs } from "@/components/nav/BottomTabs";
import { Sidebar } from "@/components/nav/Sidebar";
import { currentUser } from "@/lib/auth/current-user";
import { serverClient } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const { data: profile, error } = await supabase.schema("learn").from("profiles").select("username").eq("user_id", user.id).maybeSingle();
  if (error) throw new Error(`profile lookup failed: ${error.message}`);
  if (!profile?.username) redirect("/welcome");

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-10 focus:rounded-ui focus:border-[1.5px] focus:border-accent-edge focus:bg-accent focus:px-3 focus:py-2 focus:text-label focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      <Sidebar />
      <main id="main" tabIndex={-1} className="peer min-w-0 flex-1 outline-none">
        {children}
      </main>
      <BottomTabs />
    </div>
  );
}
