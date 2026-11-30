// One Word for Monday — program/v1 entry.
//
// Writes a single word to $MAKEFUN_OUTPUT_DIR/entry.txt: a new name to
// replace Monday. The word is "Dawn".
//
// Why Dawn:
//  1. It is one word, offered as a new name for Monday — a real name, not a
//     description, mood, or joke that needs explaining.
//  2. It reads as a NAME: a proper-feeling day name, like the names of the
//     days we already have.
//  3. One syllable, instantly easy to say out loud and to remember after
//     hearing it only once.
//  4. It fits the first day of a working week: dawn is the brisk start of a
//     day — light arriving, work beginning — not gloom or dread.
//  5. It slides into ordinary sentences wherever Monday would go:
//     "See you on Dawn", "Dawn morning", "Dawn blues" — no, "Dawn" just
//     works: "I'll send it on Dawn."
//
// Node stdlib only. Deterministic: the same word every run. No network,
// no file reads outside this repo, no secrets.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve data via this file's own location, never process.cwd().
const _here = fileURLToPath(import.meta.url);
void _here;

const WORD = "Dawn";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort only; never fail the run over a chmod.
}
