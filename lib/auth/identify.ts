export type Identifier = { kind: "email"; email: string } | { kind: "username"; username: string };

const USERNAME = /^[a-z0-9_]{3,20}$/;

/** Lowercases and validates a username; throws if invalid. */
export function parseUsername(s: string): string {
  const u = s.trim().toLowerCase();
  if (!USERNAME.test(u)) throw new Error("Usernames are 3-20 letters, numbers or underscores.");
  return u;
}

export function parseIdentifier(s: string): Identifier {
  const t = s.trim();
  if (t.includes("@")) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) throw new Error("That email doesn't look right.");
    return { kind: "email", email: t.toLowerCase() };
  }
  return { kind: "username", username: parseUsername(t) };
}
