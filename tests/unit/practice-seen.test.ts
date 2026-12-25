import { expect, it, vi } from "vitest";

const COLD_IMPORT_TIMEOUT_MS = 20_000;
const slugs = Array.from({ length: 1005 }, (_, i) => `q${i}`);
vi.mock("next/server", () => ({ after: () => {} }));
vi.mock("@/lib/supabase/admin", () => ({ adminClient: () => ({}) }));
vi.mock("@/lib/supabase/server", () => ({ serverClient: async () => ({ auth: { getUser: async () => ({ data: { user: { id: "u" } } }) } }) }));
vi.mock("@/lib/practice", () => ({ MIX: ["any"], drawPractice: async () => ({ questions: [], seen: slugs }) }));

it("practice goes on after a thousand questions, forgetting the oldest", async () => {
  const { morePractice } = await import("@/app/(app)/assess-actions");
  const { seen } = await morePractice([]);
  expect(seen).toEqual(slugs.slice(-1000));
  await expect(morePractice(seen)).resolves.toBeDefined();
}, COLD_IMPORT_TIMEOUT_MS);
