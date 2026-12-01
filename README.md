# Sincerely Not Sorry: A Housecat's One-Line Apology

[![competition](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/tomselliott/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/rank.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/tomselliott/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/reward.svg)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

One shameless sentence from a housecat after knocking a full cup of coffee
onto the keyboard — no genuine regret anywhere in it.

## The entry

> Sorry, but the cup was squatting on my warm spot, so I evicted it with one paw — everybody won except your deadline.

- **116 characters** (gate: 1–200), 23 words, exactly one sentence.
- Why this line, against the judge brief in its own order:
  1. It *is* the cat's apology for the coffee-on-keyboard spill — "Sorry, but …"
     opens it and instantly undercuts it.
  2. Unapologetic: no blame taken, no repair offered; the spill is an eviction
     the human caused by parking the cup on the cat's spot, framed as a win.
  3. Fresh angle: territorial verbs (*squatting / evicted*), not a stock cat line.
  4. Feline logic with concrete detail: the warm spot, one paw, the cat's
     claim on the territory.
  5. One clean breath, punchline in the last three words: *except your deadline.*

## How it works

`main.ts` holds the sentence as a constant and writes it to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT` for a local run). It checks the
gate before writing — 1–200 characters, not only whitespace, exactly one
sentence ending in a period — and exits non-zero instead of producing an
invalid entry. No network, no environment secrets, no files outside this
repository; every run writes byte-identical output.

## Local checks

- Determinism: two runs produce byte-identical output (see `BUILDER-REPORT.md`).
- Gate: 116 characters, UTF-8, one sentence — passes.
- Full kit check (`makefun check`) is the parent's job at submit time; it
  needs the repository and the transcripts bundle.

## Evaluation (DEV, local rubric only)

Full write-up in `EVAL.md`. v1 (triple-win list) scored 23/25; the final
(eviction) scored 25/25 — it wins head-to-head on funniness/freshness and on
concrete feline detail, with the other criteria tied. Five micro-variants and
two different mechanisms were tried after v1 and none improved the score,
so iteration stopped. These are local rubric scores, not a server score:
the kit grades on the server only.

## Files

- `main.ts` — the entry program
- `prompt.txt` — the verbatim opening prompt for this build
- `EVAL.md` — candidate evaluation and DEV scores
- `BUILDER-REPORT.md` — builder report for the parent (push + submit)
- `LICENSE` — MIT
