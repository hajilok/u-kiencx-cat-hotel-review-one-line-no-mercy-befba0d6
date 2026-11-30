// main.ts — writes the entry line to the output directory.
//
// The entry is one complaint, in the cat's voice, 95 characters —
// inside the 1–159 gate, no trailing newline:
// "The human left for eight hours, came back smelling of other cats,
// and expected a tip. One star."
// Written byte for byte, so both grader runs produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "The human left for eight hours, came back smelling of other cats, and expected a tip. One star.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
