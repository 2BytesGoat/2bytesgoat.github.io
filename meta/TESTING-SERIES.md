# Testing series — starter plan

> Created 2026-12-21. Status: `seed` — a planning note, not published.
> Companion files: `VOICE.md`, `PERSONA.md`, `FINGERPRINT.md`, `POST-TEMPLATE.md`, `IDEAS.md`.
> This folder is not built into the site, but the repo is public — keep everything here public-safe.

## What this is

A short-post series about testing and verification in gamedev/software, written to bridge three readers:

- the **regular dev** who knows the theory and cuts corners when the volume is high;
- the **noob** who doesn't know where to start;
- **our process** — what we actually do in Dragon Jump and the tooling around it.

Framing rules:

- **No pointing fingers.** "AI writes all your code" is out — it sounds like an accusation and loses half the audience. The audience is both hand-coded devs and fully vibecoded devs; the invitation is to slow down, not to confess.
- Each post is a practice, the thing that broke (or almost did), and a short "do this" checklist.
- Practitioner, not guru: "may not be the best, but it should get you started". Follow `VOICE.md` and `POST-TEMPLATE.md`.
- No dialogue/gimmick formats — Billy & Goat is dropped (2026-12-21: too niche, hard to follow).

## The three starter layers

Each layer catches what the one before misses.

1. **Rule tests (unit tests)** — test the rule, not the lines; when does something deserve a test?
   - Pick by blast radius × irreversibility: save/data loss, level round-trip, core loop first.
   - Written as you go; a bug gets a regression test; no test without a named failure mode.
   - Anti-patterns to cover: tests that reach into private members, opaque `run() -> bool` failures, flaky real-time tests, tests that stay green when you break the behavior, tests that keep dead code alive, test-count vanity.
2. **Graph tests (screens / flows)** — walk the screen and state transitions, not just functions; finish with a clean-profile smoke test.
   - Catches what green units miss: run-complete still showing `GAME OVER` (D8), save-flush and unlock bugs invisible in the editor (L11/L12).
3. **AI playtests (adversarial)** — let an AI play the game and exploit it to find bugs.
   - Finds what nobody thought to assert. The cautionary story is as useful as the method: a physics retune left the old model clearing 6/16 levels and all 16 shortcut-hint caches stale (A43).

## Post backlog (seed)

| Working title | Layer | Status |
| --- | --- | --- |
| When does something deserve a test? | Rule tests | seed |
| Test the screens, not just the functions | Graph tests | seed |
| Let the AI play and try to break your game | AI playtests | seed |

Later (supporting, not starters): green exit code isn't green tests; clean-profile smoke test; the paper trail (decision log + capture); parallel AI reviewers with human stop gates.

## Gate — review our own process first

Before teaching a practice, check that we actually use the tools and do the thing. Each post gets a "does this match the repo today?" pass before flipping `draft: false`.

- [ ] Audit Dragon Jump's test suite by area vs risk: what is covered, what is missing (save migration had no tests at 179 cases), which quality issues remain (opaque bool suites, private-member access, flaky/skipped tests, tests reading only dead code).
- [ ] Confirm the graph/screen test method and document the real command/flow; name its doc path (not read on the machine where this plan was written).
- [ ] Run the AI playtest path end to end; record how many levels the current model clears, whether model/hint caches are stale, and how it reports bugs/exploits.
- [ ] Check the gates we plan to preach: CI on every push, parsed test counts instead of exit code, releases gated on tests, clean-profile smoke.
- [ ] Fix the gaps or name them honestly in the post; update this note with the live state.

## Known receipts to verify in the review

- 2026-11-10 review, at 179 tests: 80 covered AI/training vs save 8, player 10, level 11, arcade 3, leaderboard 4. Save migration had zero tests while one test file claimed to cover it. 13 suites used `run() -> bool`; ~257 private-member accesses; one flaky real-time frame test; some counters were read only by tests.
- 2026-12-19: 466 tests, 0 failures, 2 skipped (gdUnit4 6.2.2, Godot 4.7.2); 190 decisions; stale AI model 6/16 and stale hint caches after the physics retune.

These are the receipts the posts can cite once the review confirms what is still true.
