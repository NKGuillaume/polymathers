import { describe, expect, it } from "vitest";
import { pathAfterSignIn } from "@/lib/auth/http";
import { signInPath } from "@/lib/auth/sign-in-path";

const askedFor = (address: string) => new URL(address, "http://localhost").searchParams.get("next")!;

describe("where sign-in leads", () => {
  it("goes back to the page the learner asked for, query included", () => {
    for (const page of ["/lesson/loops", "/lesson/loops/recall?test-out=", "/concepts?view=mine&at=recursion"]) expect(pathAfterSignIn(askedFor(signInPath(page)))).toBe(page);
  });
  it("goes to Today when no page was asked for", () => {
    for (const asked of [undefined, "", ["/lesson/a", "/lesson/b"]]) expect(pathAfterSignIn(asked)).toBe("/today");
  });
  it("never leaves the app", () => {
    for (const asked of ["https://evil.example", "//evil.example", "/\\evil.example", "/.//evil.example", "javascript:alert(1)", "http://localhost@evil.example/", "http://localhost.evil.example/"]) expect(pathAfterSignIn(asked), asked).toBe("/today");
  });
});
