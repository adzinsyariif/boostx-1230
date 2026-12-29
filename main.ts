// Boost-X entry program: hand the house our list of X posts.
//
// The entry itself is the four quote posts named in POSTS.json; this
// program only has to deliver that file to the grader output folder.
// It reads POSTS.json from beside itself (never from the caller's
// working directory) and writes the same bytes to /output/POSTS.json.
// MAKEFUN_OUTPUT_DIR exists purely so a local test can redirect the
// output; the shipped default stays /output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "POSTS.json");

// Fail loudly before copying if the list is not valid JSON with a
// non-empty posts array, so a broken entry never ships silently.
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must name at least one post");
}
if (parsed.posts.length > 4) {
  throw new Error("POSTS.json may name at most 4 posts");
}
for (const url of parsed.posts) {
  if (typeof url !== "string" || !url.startsWith("https://x.com/")) {
    throw new Error(`not an X post address: ${String(url)}`);
  }
}

if (new Set(parsed.posts).size !== parsed.posts.length) {
  throw new Error("POSTS.json names the same post twice");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} with ${parsed.posts.length} posts`);
