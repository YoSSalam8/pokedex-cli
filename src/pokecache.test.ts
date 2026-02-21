import { Cache } from "./pokecache.js";
import { expect, test } from "vitest";

async function waitUntil(condition: () => boolean, timeoutMs: number) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (condition()) return;
    await new Promise((r) => setTimeout(r, 25));
  }
}

test.concurrent.each([
  { key: "https://example.com", val: "testdata", interval: 200 },
  { key: "https://example.com/path", val: { hello: "world" }, interval: 300 },
])("Cache expires after $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);

  cache.add(key, val);
  expect(cache.get(key)).toEqual(val);

  // Wait up to ~3 intervals to avoid flaky timer drift
  await waitUntil(() => cache.get(key) === undefined, interval * 3);

  expect(cache.get(key)).toBe(undefined);

  cache.stopReapLoop();
});

