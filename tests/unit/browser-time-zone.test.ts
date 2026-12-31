import { afterEach, expect, it, vi } from "vitest";
import { browserTimeZone } from "@/lib/time";

const browserSays = (timeZone: string | undefined) => {
  const options = { ...Intl.DateTimeFormat().resolvedOptions(), timeZone } as Intl.ResolvedDateTimeFormatOptions;
  vi.spyOn(Intl.DateTimeFormat.prototype, "resolvedOptions").mockReturnValue(options);
};
afterEach(() => void vi.restoreAllMocks());

it("sends the browser's time zone", () => {
  browserSays("Europe/Paris");
  expect(browserTimeZone()).toBe("Europe/Paris");
});

it.each(["Etc/Unknown", "", undefined])("sends one the database accepts when the browser can't tell (%j)", (unknown) => {
  browserSays(unknown);
  expect(browserTimeZone()).toBe("UTC");
});
