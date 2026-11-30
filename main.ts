import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The new name for Monday: the first light of the week, brisk and beginning-like.
const WORD = "Daybreak";

// Resolve paths from this file's own location, never from process.cwd().
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

function isValidWord(word: string): boolean {
  if (typeof word !== "string") return false;
  if (word.length < 1 || word.length > 20) return false;
  if (word.trim() !== word || word.trim().length === 0) return false;
  if (/\s/.test(word)) return false;
  // A day-name should be plain letters only: no digits, punctuation, or symbols.
  if (!/^[A-Za-z]+$/.test(word)) return false;
  return true;
}

function writeEntry(word: string): void {
  if (!isValidWord(word)) {
    throw new Error(`Invalid Monday replacement word: ${JSON.stringify(word)}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // SCRIPT_DIR is resolved from import.meta.url so this program never
  // depends on the working directory it happens to be run from.
  void SCRIPT_DIR;
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, word + "\n", "utf8");
  try {
    chmodSync(outFile, 0o644);
  } catch {
    // The output file's permissions are best-effort only; the word is already written.
  }
}

writeEntry(WORD);
