// Entry listing for the 25 December 2026 Boost X round on make.fun.
// Reads POSTS.json beside this file and prints each quote post link.
// Node 22, standard library only, nothing fetched from the network.

import { readFileSync } from "node:fs";

const manifest = new URL("./POSTS.json", import.meta.url);
const parsed = JSON.parse(readFileSync(manifest, "utf8")) as {
  posts?: unknown;
};

const candidates = Array.isArray(parsed.posts) ? parsed.posts : [];
const links = candidates.filter(
  (candidate): candidate is string =>
    typeof candidate === "string" && candidate.includes("x.com"),
);

if (links.length === 0) {
  console.error("No quote links in POSTS.json yet.");
  process.exit(1);
}

console.log(`Boost X round of 25 Dec 2026, make.fun: ${links.length} post(s)`);
for (const [offset, link] of links.entries()) {
  console.log(`quote ${offset + 1}: ${link}`);
}
