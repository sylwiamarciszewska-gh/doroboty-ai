import { afterEach, describe, expect, it, vi } from "vitest";
import { holdEditingLock } from "./editing-lock";

afterEach(() => vi.unstubAllGlobals());
describe("single writer lifecycle", () => {
  it("does not acquire from an effect cancelled by StrictMode", async () => {
    const request = vi.fn(async (_name, _options, callback) => callback(null));
    vi.stubGlobal("navigator", { locks: { request } });
    const disposed = vi.fn();
    holdEditingLock(disposed)();
    const active = vi.fn();
    holdEditingLock(active);
    await Promise.resolve();
    expect(request).toHaveBeenCalledTimes(1);
    expect(disposed).not.toHaveBeenCalled();
    expect(active).toHaveBeenCalledWith(false);
  });
  it("keeps the lock until its owning effect releases it", async () => {
    let task: Promise<void> | undefined;
    const request = vi.fn((_name, _options, callback) => (task = callback({ name: "writer" })));
    vi.stubGlobal("navigator", { locks: { request } });
    const ready = vi.fn();
    const release = holdEditingLock(ready);
    await Promise.resolve();
    expect(ready).toHaveBeenCalledWith(true);
    let finished = false;
    void task!.then(() => (finished = true));
    await Promise.resolve();
    expect(finished).toBe(false);
    release();
    await task;
    expect(finished).toBe(true);
  });
  it("does not allow writes when locking is unavailable or rejected", async () => {
    vi.stubGlobal("navigator", {});
    const unsupported = vi.fn();
    holdEditingLock(unsupported);
    expect(unsupported).toHaveBeenCalledWith(false);
    vi.stubGlobal("navigator", { locks: { request: () => Promise.reject(new Error("Denied")) } });
    const denied = vi.fn();
    holdEditingLock(denied);
    await Promise.resolve();
    await Promise.resolve();
    expect(denied).toHaveBeenCalledWith(false);
  });
});
