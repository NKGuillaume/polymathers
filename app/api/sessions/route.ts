import { type NextRequest } from "next/server";
import { learner, send } from "@/lib/study/http";
import { listLessons, startSession } from "@/lib/study/engine";

export async function GET(req: NextRequest) {
  const who = await learner(req);
  if ("error" in who) return who.error;
  return send(who.withCookies, { lessons: listLessons() });
}

export async function POST(req: NextRequest) {
  const who = await learner(req);
  if ("error" in who) return who.error;
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return send(who.withCookies, { error: "invalid JSON" }, 400);
  }
  const body = raw as { kind?: string; lessonId?: string; studyDate?: string };
  if (body.kind !== "lesson" && body.kind !== "review" && body.kind !== "checkpoint") {
    return send(who.withCookies, { error: "invalid body" }, 400);
  }
  if (typeof body.lessonId !== "string" || body.lessonId.length === 0 || body.lessonId.length > 80) {
    return send(who.withCookies, { error: "invalid body" }, 400);
  }
  const result = startSession({ learnerId: who.id, kind: body.kind, lessonId: body.lessonId, studyDate: body.studyDate });
  if ("error" in result) return send(who.withCookies, result, 400);
  return send(who.withCookies, result, 201);
}
