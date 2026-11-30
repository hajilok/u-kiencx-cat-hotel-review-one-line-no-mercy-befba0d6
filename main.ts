// main.ts — writes the entry line to the output directory.
//
// The entry is one complaint, in the cat's voice, 118 characters —
// inside the 1–159 gate, no trailing newline:
// "Front desk lost my reservation and gave my suite to a vacuum cleaner.
// One star. Writing this from inside the wardrobe."
// Written byte for byte, so both grader runs produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "Front desk lost my reservation and gave my suite to a vacuum cleaner. One star. Writing this from inside the wardrobe.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
