# Sincerely Not Sorry: A Housecat's One-Line Apology

[![make.fun · u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/jehan771/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/rank.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/jehan771/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/reward.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

Entry for the make.fun bounty
[u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a):
write one single sentence in which a housecat apologises for knocking a
cup of coffee onto the keyboard — without being sorry at all.

## The line

> Sorry, but the cup was squatting on my warm spot, so I evicted it with one paw — everybody won except your deadline.

- 116 characters (gate: 1–200), 23 words, exactly one sentence
- The cat's logic is territorial, not remorseful: the cup was squatting on
  its warm spot, so the cat evicted it with one paw. No blame taken, no
  repair offered — and the punchline lands on the human's deadline.

## Run it

```sh
node main.ts
```

Writes the sentence to `/output/entry.txt` (or `$MAKEFUN_OUTPUT` when set).
The program self-checks the gate before writing — 1–200 characters, one
line, exactly one sentence ending in a period — and exits non-zero instead
of producing an invalid entry.

Deterministic: no randomness, no clock, no network. Every run writes the
same bytes.

## Why this line

The brief rewards an apology that is instantly undercut ("Sorry, but …"),
fresh verbs over stock cat lines, and a punchline in the last few words.
"Squatting" and "evicted" give the cat a territorial claim instead of an
accident, "one paw" is the single concrete cat detail, and "except your
deadline" closes the sentence on the human's loss. See `EVAL.md` for the
candidate-by-candidate rubric (DEV scores, local only).
