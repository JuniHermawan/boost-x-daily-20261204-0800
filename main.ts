// Boost X Daily entry — hands the post list over to the grader.
//
// Reads POSTS.json from the bot directory, validates that it is a JSON
// object holding a list of X post addresses, then writes a normalised
// copy of that list into the output directory. Nothing here is scored:
// the house reads POSTS.json from the repository and the posts themselves.

import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const POST_ADDRESS = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\//;

function readPosts(): string[] {
  const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
  const data: unknown = JSON.parse(raw);
  if (typeof data !== "object" || data === null || !("posts" in data)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error("POSTS.json posts must be an array");
  }
  if (posts.length < 1 || posts.length > 4) {
    throw new Error("POSTS.json must name 1 to 4 posts");
  }
  for (const post of posts) {
    if (typeof post !== "string" || !POST_ADDRESS.test(post)) {
      throw new Error(`POSTS.json holds a bad post address: ${String(post)}`);
    }
  }
  return [...new Set(posts)];
}

export function handOverPosts(): void {
  const posts = readPosts();
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const payload = JSON.stringify({ posts }, null, 2) + "\n";
  writeFileSync(join(OUTPUT_DIR, "POSTS.json"), payload, "utf8");
  cpSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json.source"));
}

handOverPosts();
