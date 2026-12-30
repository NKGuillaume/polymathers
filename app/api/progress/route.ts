import { type NextRequest } from "next/server";
import { learner, send } from "@/lib/study/http";
import { getProgress } from "@/lib/study/engine";

export async function GET(req: NextRequest) {
  const who = await learner(req);
  if ("error" in who) return who.error;
  return send(who.withCookies, getProgress(who.id));
}
