import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth/current-user";
import { serverClient } from "@/lib/supabase/server";
import { present } from "@/lib/repair/grade";
import { bank } from "@/lib/repair/bank";
import { Repair } from "@/components/practice/Repair";
import { checkRepair } from "./actions";

export default async function RepairPage({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const user = await currentUser(await serverClient());
  if (!user) redirect("/sign-in");
  const kind = (await searchParams).kind === "algorithm" ? "algorithm" : "expression";
  const id = "repair:v1:" + user.id + ":" + kind;
  return <Repair key={id} storageKey={id} kind={kind} cases={bank[kind].map((_, i) => present(kind, i))} check={checkRepair} />;
}
