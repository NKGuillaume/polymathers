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

const O = "http://localhost:3100";
describe("safeNext", () => {
  it("keeps same-origin relative paths as absolute hrefs", () => {
    expect(safeNext("/pathways?x=1", O)).toBe(O + "/pathways?x=1");
    expect(safeNext("/lesson/x", O)).toBe(O + "/lesson/x");
  });
  // dot-segment normalisation turns these into "//evil.com"
  it.each(["blob:http://localhost:3100/x", "//evil.com@localhost:3100", "//evil.com\\@localhost:3100"])("drops %j", (s) => expect(safeNext(s, O)).toBeNull());
  it.each(["/.//evil.com", "/..//evil.com", "/./\\evil.com", "/.\\/evil.com", "/.\\\\/evil.com"])( // encoded forms are covered at callback level, where searchParams decodes them
    "drops dot-segment payload %j",
    (s) => expect(safeNext(s, O)).toBeNull(),
  );
  // the tab/CR/LF payloads are what searchParams.get() yields for /%09/evil.com etc.; the URL parser strips them
  it.each([null, "", "https://evil.com", "//evil.com", "/\\evil.com", "/\t/evil.com", "/\n/evil.com", "/\r\n/evil.com", "/\t\\evil.com"])(
    "drops %j",
    (s) => expect(safeNext(s, O)).toBeNull(),
  );
});
