// Sincerely Not Sorry: A Housecat's One-Line Apology
//
// The entry is a single fixed sentence: the housecat's shameless apology
// for knocking a full cup of coffee onto the keyboard. Nothing is read
// from the network, the environment, or any file outside this repository;
// the sentence is a constant below, so every run writes identical bytes.
//
// Design (from the judge brief, in its own priority order):
//   1. One single sentence, the cat apologising for the coffee-on-keyboard
//      spill ("Sorry, but ..." opens the apology and instantly undercuts it).
//   2. Unapologetic: no blame taken, no repair offered; the spill is framed
//      as an eviction the human caused by parking the cup on the cat's spot.
//   3. Fresh angle: territorial verbs (squatting / evicted) instead of a
//      stock cat line.
//   4. Feline logic with concrete detail: the warm spot, one paw, the cat's
//      claim on the territory.
//   5. One clean breath, punchline in the last three words:
//      "except your deadline."
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 200
// characters, not only whitespace. This sentence is 116 characters.
// The program refuses to write anything outside that range: a size check
// exits non-zero instead of producing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Sorry, but the cup was squatting on my warm spot, so I evicted it with one paw \u2014 everybody won except your deadline.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

function main(): void {
  const chars = [...SENTENCE].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the gate of ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`,
    );
  }
  if (SENTENCE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if ((SENTENCE.match(/\./g) ?? []).length !== 1 || !SENTENCE.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }

  // The grader runs this program in a sandbox where /output exists for it;
  // MAKEFUN_OUTPUT only lets a local run point at a scratch file instead.
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, SENTENCE, "utf8");
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
