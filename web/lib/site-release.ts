import { readFileSync } from "node:fs";
import type { Release } from "./release";

export const release: Release = JSON.parse(
  readFileSync(".generated/release.json", "utf8"),
);
