// boost-x-daily-20261204-0800 — main.ts
//
// The entry is four posts on X, each quoting or directly replying to a
// different fresh @makefunai post, each carrying "make.fun" (or @makefunai)
// and the play code. This program does none of that posting: it only takes
// the POSTS.json list at the repository root and hands an unchanged copy of
// it to the grader's output directory, so the run has something to score.
// The house reads POSTS.json from the repo and the posts themselves from X,
// then scores each post's likes, reposts and quotes.
//
// Node 22, standard library only. No network, no clock, no files outside
// the repository. Exits 0 once the copy lands, 1 with a message when it
// cannot be done.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function handOverPosts(): void {
  mkdirSync(outputDir, { recursive: true });
  const list = readFileSync(join(botDir, 'POSTS.json'));
  // Parse only to fail loudly on a malformed list instead of handing the
  // grader bytes it cannot read. The parse result is thrown away; the
  // original bytes are copied through unchanged.
  JSON.parse(list.toString('utf8'));
  writeFileSync(join(outputDir, 'POSTS.json'), list);
}

try {
  handOverPosts();
} catch (error) {
  console.error(`Could not hand over POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
