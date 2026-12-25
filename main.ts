// Boost X round of 25 December 2026: four quote posts by @Antoniz68,
// each answering a different @makefunai post from the competition pool.
// This entrypoint only reads the manifest and reports what will be entered;
// it uses nothing beyond the Node 22 standard library.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface Manifest {
  posts: string[];
}

const here = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(
  readFileSync(join(here, "POSTS.json"), "utf8"),
) as Manifest;

const competition = "boost-x-daily-20261225-2000";
const poolFloor = "2134386836470653401";

console.log(`competition: ${competition}`);
console.log(`pool floor post: ${poolFloor}`);
console.log(`posts entered: ${manifest.posts.length} of 4`);

for (const [index, link] of manifest.posts.entries()) {
  const id = link.split("/status/")[1] ?? "unknown";
  console.log(`post ${index + 1}: ${link} (id ${id})`);
}

if (manifest.posts.length === 0) {
  console.log("manifest is empty; nothing to enter yet");
}
