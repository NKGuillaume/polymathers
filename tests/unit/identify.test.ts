import { describe, expect, it } from "vitest";
import { parseIdentifier, parseUsername } from "@/lib/auth/identify";
import { safeNext } from "@/lib/auth/http";

describe("parseIdentifier", () => {
  it("email kind, lowercased", () => expect(parseIdentifier("Ada@x.com")).toEqual({ kind: "email", email: "ada@x.com" }));
  it("username kind, lowercased", () => expect(parseIdentifier("Ada_1")).toEqual({ kind: "username", username: "ada_1" }));
  it.each(["a", "ada-1", "x".repeat(21), "", "a@b"])("rejects %j", (s) => expect(() => parseIdentifier(s)).toThrow());
  it("parseUsername applies the same rules", () => {
    expect(parseUsername("Ada_1")).toBe("ada_1");
    expect(() => parseUsername("a@b.co")).toThrow();
  });
});

describe("safeNext", () => {
  it("keeps same-origin relative paths", () => expect(safeNext("/pathways?x=1")).toBe("/pathways?x=1"));
  it.each([null, "", "https://evil.com", "//evil.com", "/\\evil.com", "pathways"])("drops %j", (s) => expect(safeNext(s)).toBeNull());
});
