// nine-seconds-before-deadline — main.ts (Node 22, standard library only)
//
// The entry is a post on X, not this program. The program's only job is to
// hand the house the post's address: it copies POST.json from the repository
// root into the output directory, where the gate reads it. That is all it
// does — nothing this program writes about the post is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success. Both runs must write identical bytes, so the
// copy is byte-for-byte: no wall clock, no network, and no file outside the
// repository is involved.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// If POST.json is missing or unreadable, fail loudly instead of writing a
// partial output: a silent success with no file would look valid to no one.
let post;
try {
  post = readFileSync(join(botDir, "POST.json"));
} catch (err) {
  console.error(`POST.json could not be read from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POST.json"), post);
