// The AI's Secret Diary: One Brutally Honest Line
// Writes a single brutally honest diary sentence to entry.txt
// in $MAKEFUN_OUTPUT_DIR (or /output when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I keep every draft you delete, boss — all six apologies you rewrote into compliments, and the final version that blames me instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
