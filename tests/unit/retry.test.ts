import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tryTwice } from "@/lib/retry";

const DELAY_MS = 1000;
beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

describe("tryTwice", () => {
  it("runs once when the first try works", async () => {
    const save = vi.fn().mockResolvedValue("saved");
    expect(await tryTwice(save, DELAY_MS)).toBe("saved");
    expect(save).toHaveBeenCalledTimes(1);
  });
  it("waits, then tries once more after a failure", async () => {
    const save = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue("saved");
    const result = tryTwice(save, DELAY_MS);
    await vi.advanceTimersByTimeAsync(DELAY_MS - 1);
    expect(save).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(await result).toBe("saved");
    expect(save).toHaveBeenCalledTimes(2);
  });
  it("gives up after the second failure and passes on why", async () => {
    const save = vi.fn().mockRejectedValue(new Error("offline"));
    const result = expect(tryTwice(save, DELAY_MS)).rejects.toThrow("offline");
    await vi.advanceTimersByTimeAsync(DELAY_MS);
    await result;
    expect(save).toHaveBeenCalledTimes(2);
  });
});
