"use server";

import { currentUser } from "@/lib/auth/current-user";
import { serverClient } from "@/lib/supabase/server";
import { evaluateRepair, type Request } from "@/lib/repair/grade";

export async function checkRepair(input: Request) {
  if (!await currentUser(await serverClient())) throw new Error("Sign in again");
  return evaluateRepair(input);
}
