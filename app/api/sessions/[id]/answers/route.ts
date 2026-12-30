import { type NextRequest } from "next/server";
import { learner, send } from "@/lib/study/http";
import { submitAnswer } from "@/lib/study/engine";

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const who = await learner(req);
  if ("error" in who) return who.error;
  const { id } = await ctx.params;
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return send(who.withCookies, { error: "invalid JSON" }, 400);
  }
  const body = raw as { answer?: unknown; elapsedMs?: number; confidence?: "low" | "medium" | "high" };
  const answer = body.answer;
  const ok =
    (typeof answer === "number" && Number.isInteger(answer) && answer >= 0 && answer <= 20) ||
    (typeof answer === "string" && answer.length <= 200);
  if (!ok) return send(who.withCookies, { error: "invalid body" }, 400);
  const elapsedMs = body.elapsedMs;
  if (elapsedMs !== undefined && (typeof elapsedMs !== "number" || elapsedMs < 0 || elapsedMs > 3_600_000)) {
    return send(who.withCookies, { error: "invalid body" }, 400);
  }
  const confidence = body.confidence;
  if (confidence !== undefined && confidence !== "low" && confidence !== "medium" && confidence !== "high") {
    return send(who.withCookies, { error: "invalid body" }, 400);
  }
  const result = submitAnswer({ learnerId: who.id, sessionId: id, answer, elapsedMs, confidence });
  if ("error" in result) return send(who.withCookies, result, result.error === "not found" ? 404 : 400);
  return send(who.withCookies, result);
}
