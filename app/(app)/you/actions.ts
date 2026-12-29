"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth/current-user";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";

export async function setAwakenLink(on: boolean): Promise<void> {
  if (typeof on !== "boolean") throw new Error("setAwakenLink: bad value");
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const links = adminClient().schema("learn").from("awaken_links");
  const { error } = on ? await links.insert({ user_id: user.id }) : await links.update({ unlinked_at: "now" }).eq("user_id", user.id).is("unlinked_at", null);
  if (error && !(on && error.code === "23505")) throw new Error(`setAwakenLink: ${error.message}`);
  revalidatePath("/you");
}
