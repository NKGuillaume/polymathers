import { type NextRequest } from "next/server";
import { learner, send } from "@/lib/study/http";
import { getSession } from "@/lib/study/engine";

export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const who = await learner(req);
  if ("error" in who) return who.error;
  const { id } = await ctx.params;
  const result = getSession(id, who.id);
  if ("error" in result) return send(who.withCookies, result, 404);
  return send(who.withCookies, result);
}
