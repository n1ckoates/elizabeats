import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { screenshots, screenshotUrl } from "../lib/screenshots.ts";

test("each gallery entry has a unique anchor and both full-size screenshots", () => {
  const ids = new Set(screenshots.map((shot) => shot.id));
  assert.equal(ids.size, screenshots.length);
  for (const id of ids) {
    for (const theme of ["light", "dark"] as const) {
      const path = screenshotUrl(id, theme);
      assert.ok(existsSync(new URL("../public" + path, import.meta.url)), path);
    }
  }
});
