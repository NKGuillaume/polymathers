import "server-only";
import { currentUser } from "@/lib/auth/current-user";
import { serverClient } from "@/lib/supabase/server";

const SITE = "Polymathers";
const SLUG_MAX_LENGTH = 200;

export const tabTitle = (name: string, screen?: string) => `${screen ? `${name}, ${screen}` : name} · ${SITE}`;

async function signedInLearner() {
  const supabase = await serverClient();
  const user = await currentUser(supabase).catch(() => null);
  return user && supabase.schema("learn");
}

async function publishedLessonTitle(slug: string): Promise<string | null> {
  const learn = await signedInLearner();
  if (!learn) return null;
  const { data, error } = await learn.from("lessons").select("title, pathways!inner(id)").eq("slug", slug).eq("status", "published").maybeSingle();
  if (error) console.error("lesson tab title:", error.message);
  return data?.title ?? null;
}

async function pathwayTitle(slug: string): Promise<string | null> {
  const learn = await signedInLearner();
  if (!learn) return null;
  const { data, error } = await learn.from("pathways").select("title").eq("slug", slug).maybeSingle();
  if (error) console.error("pathway tab title:", error.message);
  return data?.title ?? null;
}

const isUsable = (slug: string) => slug.length <= SLUG_MAX_LENGTH;

export async function lessonTabTitle(slug: string, screen?: string): Promise<string> {
  return tabTitle((isUsable(slug) && (await publishedLessonTitle(slug))) || "Lesson", screen);
}

export async function pathwayTabTitle(slug: string): Promise<string> {
  return tabTitle((isUsable(slug) && (await pathwayTitle(slug))) || "Pathway");
}
