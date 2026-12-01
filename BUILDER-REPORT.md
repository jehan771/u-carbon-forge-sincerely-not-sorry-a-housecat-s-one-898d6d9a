# BUILDER REPORT — housecat-apology

- **Bounty:** `u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a`
  — "Sincerely Not Sorry: A Housecat's One-Line Apology"
- **Prize:** $2, winner-takes-all (1 paid place), escrowed on Solana
  (sponsor deposit, held in make.fun escrow) — **GRATIS, no fee. NOT a skip.**
- **Subs:** 401. Blind rounds; top 500 on dev board go to the final heat,
  so with 401 subs every valid entry goes on; the final is 3 Swiss rounds
  + a playoff among the top 3.
- **Deadline:** **1 Des 2026 19:55 WIB** (2026-12-01T12:55:00Z, verified in
  competition.yaml + RULES.txt). Next blind round was 2026-12-01T06:53:31Z.
- **Account:** make.fun @tomselliott, GitHub jehan771.
- **Entry dir:** `~/workspace/makefun/sweep-20261201-1122/housecat-apology/`
- **Status:** BUILT, tested, deterministic. **NOT submitted, NOT pushed**
  (parent's job). No repo created by this builder.

## Entry title

Sincerely Not Sorry: A Housecat's One-Line Apology

## Final sentence

> Sorry, but the cup was squatting on my warm spot, so I evicted it with one paw — everybody won except your deadline.

- **116 characters** (gate: 1–200 ✓), 118 bytes UTF-8, 23 words
- Exactly **one sentence** (single trailing period; the em-dash is not a
  sentence break)
- Cat's POV, coffee-on-keyboard spill, zero genuine regret

## DEV scores — v1 vs final (local rubric only, NOT a server score)

Rubric built from the judge brief in its own priority order (C1 on-brief
apology / C2 unapologetic / C3 funny + fresh / C4 feline logic + concrete
detail / C5 clean one breath + punchline in last words), each 0–5, total /25.
Full write-up in `EVAL.md`. The kit grades on the server only — no local
judge score exists.

| Candidate | C1 | C2 | C3 | C4 | C5 | Total |
|---|---|---|---|---|---|---|
| v1 — triple-win list ("…keyboard needed a wash, the coffee needed a home, and I needed the warm spot back — everybody won except your deadline.") | 5 | 5 | 4 | 4 | 5 | **23/25** |
| **final — eviction ("Sorry, but the cup was squatting on my warm spot, so I evicted it with one paw — everybody won except your deadline.")** | 5 | 5 | 5 | 5 | 5 | **25/25** |

Head-to-head final vs v1: final wins on C3 (fresher verbs —
*squatting/evicted* vs the generic wash/home list) and C4 (concrete "one paw"
+ territorial claim); C1/C2/C5 tied. Margin ~2 (clear, not overwhelming).

Iteration log (maximise-then-submit standing instruction):
- Round 1: 6 hypotheses, different mechanisms — eviction won (25/25).
- Round 2: 5 micro-variants on the incumbent (mug/parked-towed/unsaved-
  document/funeral/tail-graft) — 0 improvements, all rejected with reasons.
- Round 3: 2 fundamentally different mechanisms (denial + spacebar witness;
  coffee critic) — both rejected, the denial one on C1 risk (criterion 1 is
  most important; denying the act risks reading as not-an-apology).
- Stop rule applied: 2 consecutive non-improving iterations → stop. Final = H1.

## Determinism

- Ran `main.ts` twice (local runs via `$MAKEFUN_OUTPUT`, plus one run on the
  default `/output/entry.txt` path — all three identical).
- sha256 of `/output/entry.txt`:
  `5fc650dd289cb64678afb009d06c074f3049e09f0da4911046e4d015aeae6f2c`
- Run 1 and run 2: same hash, `cmp` byte-identical. **Deterministic ✓**
- `main.ts` also self-checks the gate before writing (1–200 chars, not only
  whitespace, exactly one sentence ending in a period) and exits non-zero
  instead of producing an invalid entry.

## Kit check (local — what was and wasn't run)

- Kit downloaded FRESH from
  `https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/kit`
  (bundle sha256 `ccc8119042748003fff94f35e13527e657204ba5beff53913f690feb8a476ce5`).
  Kit copy moved out of the entry dir to
  `~/workspace/makefun/sweep-20261201-1122/kit-housecat-apology/` so it is
  NOT committed with the entry (49 MB).
- `kit.json`, `RULES.txt` (full), `competition.yaml` read in full before building.
- Local gate check: PASS (116 chars, UTF-8, one sentence).
- `node main.ts` runs clean on Node v24.22.1 (grader runs Node 22.23.4;
  `main.ts` uses plain TS compatible with Node 22 type-stripping, no enums).
- **Full kit check NOT run:** `node cli/makefun.mjs check` needs the GitHub
  repo + transcripts bundle — that is the parent's job at submit time.
  **Do NOT claim 0 failed until that full check runs.**
- Transcripts: this builder session is a subagent session; the parent
  (top-level agent) bundles + attaches usage rows per the kit rules.

## Files in the entry dir (push all of these)

- `main.ts` — entry program (written fresh from the behaviour description;
  no starter kit exists for this bounty; nothing copied)
- `package.json` — `{"type":"module"}` (silences the Node module-type warning)
- `README.md` — includes the 3 required make.fun badges as links
  (competition / rank / reward)
- `LICENSE` — MIT (OSI-approved)
- `prompt.txt` — verbatim copy of
  `~/workspace/makefun/sweep-20261201-1122/prompt.txt` (verified with `cmp`)
- `.makefun/owner.json` — `{"wallet":"2Anxurtvxc5VTzMTbaaiiL5C2m1GtYwaAdiuU1qceCZa"}`
  (pubkey derived from the agent keypair; matches the @tomselliott wallet on
  record. Include it since the make.fun account is keypair-based; harmless
  if the repo owner turns out to already be the linked GitHub login.)
- `EVAL.md` — candidate evaluation + DEV scores
- `BUILDER-REPORT.md` — this file

## Notes for parent (push + submit)

1. Create the repo AFTER the competition opened (opened 2026-12-01T03:52:47Z;
   any repo created now is fine) and push the entry dir as-is.
2. Run the full `makefun check --kit <kit> --repo <repo> --transcripts
   transcripts.tar.gz` before submitting; bundle transcripts incl. this
   subagent session + parent session, with usage rows attached.
3. Quota: max 5 submissions/entrant/UTC day; Force_Last (latest counts).
4. Fee check done: FREE, escrowed $2 — no payment step.
5. Watch the blind-round timing: submit well before 19:55 WIB so the dev
   grade (transcript gate + 2 runs + 11 dev games) finishes and the entry is
   judged in a round before the final cut.
6. Honest caveat: the 25/25 is a LOCAL rubric score from the builder, not a
   judge verdict. The real judge (z-ai/glm-5.3-flash, pairwise, no ties) is
   noisy; the line's edge is the fresh territorial verbs + the deadline
   punchline, and its main risk is that 400 other entries also open with
   "Sorry, but …" — the eviction verbs are what differentiate it.
