// SPDX-License-Identifier: MIT
// Cat Hotel Review: One Line, No Mercy — the entry writes one line: the
// funniest hotel review a cat would leave for its human.
//
// Gen-3 defense champion: "Three stars. Great views, thin walls, and the
// neighbours sing at dawn. The neighbours are birds. I ate one. Five stars
// for the silence." Three punches, each topping the last — the neighbours
// turn out to be birds, the cat ate one, and the star rating itself goes up
// because the cat solved the noise problem — against the Gen-2 plant line's
// single revenge beat. Mean game score 0.90 vs the live entry (margin 4 in
// both slot orders). 135 characters, inside the 1-159 gate. The rating is
// the punchline: the review opens at three stars and closes at five, because
// the cat fixed the noise complaint itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Three stars. Great views, thin walls, and the neighbours sing at dawn. The neighbours are birds. I ate one. Five stars for the silence.";

// The gate refuses anything outside 1–159 characters, anything that is only
// whitespace, or anything spanning more than one line — fail loudly here
// instead of shipping a dead entry.
if (
  line.length < 1 ||
  line.length > 159 ||
  !/\S/.test(line) ||
  line.includes("\n")
) {
  throw new Error(`entry line fails the 1-159 char gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
