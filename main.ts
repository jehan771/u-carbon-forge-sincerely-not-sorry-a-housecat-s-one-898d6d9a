// Sincerely Not Sorry: A Housecat's One-Line Apology
// Entry for u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a
//
// The housecat apologises for knocking a cup of coffee onto the keyboard.
// It is not sorry at all: the cup was squatting on its warm spot, so the
// cat evicted it with one paw. Everybody won except the human's deadline.
//
// Behaviour: write exactly one sentence (116 characters, 1-200 gate) to the
// output file. Deterministic: same bytes on every run, no randomness, no
// clock, no environment dependence beyond the output path.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The apology, word for word. One sentence, one breath, punchline last.
const APOLOGY =
  "Sorry, but the cup was squatting on my warm spot, so I evicted it with one paw — everybody won except your deadline.";

// Gate from the competition rules: a single line, 1-200 characters.
function isValidEntry(text: string): boolean {
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim().length === 0) return false;
  // One line only: no line breaks hiding inside the sentence.
  if (/[\r\n]/.test(text)) return false;
  // Exactly one sentence: a single trailing period, no other sentence
  // terminator anywhere in the line (the em-dash is not a break).
  if (!text.endsWith(".")) return false;
  const terminators = text.slice(0, -1).match(/[.!?]/g);
  if (terminators !== null && terminators.length > 0) return false;
  return true;
}

// The brief wants one breath: 23 words, plain wording, punchline last.
function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (!isValidEntry(APOLOGY) || wordCount(APOLOGY) !== 23) {
  console.error("entry failed the gate check, refusing to write");
  process.exit(1);
}

mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the file must be exactly the sentence, 118 bytes.
writeFileSync(outPath, APOLOGY, "utf8");
console.log(`wrote ${APOLOGY.length} characters to ${outPath}`);
