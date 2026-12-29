# Entries — AI ideas, experiments and tech notes

> How the short pages under `content/Experiments/**` and `content/Computer Tricks/**` are written.
> Companion to `VOICE.md` (long posts) and `LESSON-TEMPLATE.md` (course lessons). Never built by Quartz.

## What an entry is

One idea, one fix or one experiment per page. It has to stand on its own: a reader who never
opens another tab still understands the problem, the setup, the numbers and why it matters.
Every term a beginner would not know gets explained on the page.

There are three kinds:

| Kind | Where it lives | `status:` values |
|---|---|---|
| AI idea (not tried yet) | `content/Experiments/ai/` | `not tried`, `trying`, `stopped` |
| Experiment (something we ran) | `content/Experiments/dragon-jump/` | `worked`, `didn't work`, `mixed`, `stopped` |
| Tech note (a fix that worked) | `content/Computer Tricks/` | `worked` (use `stopped` if it did not) |

## Frontmatter

```yaml
---
tags:
  - ai-ideas            # or dragon-jump-experiments, or computer-tricks
author: Giani & AI
status: not tried
date: 2025-12-30      # the day it was written
checked: 2026-12-02   # experiments and tech notes only: when the numbers were last verified
draft: true
---
```

`author` is one of three values and is always shown:

- `Giani` — he wrote it. May say "I" and use the voice in `VOICE.md`.
- `Giani & AI` — his idea or notes, written up by AI.
- `AI` — written by AI from logs, notes or papers, checked by him before it ships.

Entries that are `AI` or `Giani & AI` use plain, short sentences. They never say "I", never guess
at his feelings and never use his tics.

New entries always start with `draft: true`. Only he flips it to `false`; pushing to `v5` publishes
the site, so agents ask before pushing.

## Shape

No headings over three words. One line each, in this order; drop a line only if it truly has
nothing to say.

1. **In short** — one or two sentences: what it is and how it went.
2. **The problem / The game / Background** — what a newcomer needs to follow along.
3. **The idea / What we tried / The fix** — the meat. Numbered steps when it is a method.
4. **What happened / What we know / What didn't help** — numbers in a small table when there are
   more than two. Name the source of every number.
5. **Why it might be / Where it breaks / Undo it** — the honest caveat, or the way back out.
6. **First test / What to do instead / Next** — the concrete next step.
7. **Tested on / Full notes** — versions, links to the experiment, paper or log.

## Rules

- **Numbers come from somewhere.** A run log, an experiment folder, a diary note or a linked
  paper. Say which. If we don't know, write "we don't know" or "not measured"; never round a guess
  into a fact.
- **No private material.** Nothing from the diary is copied. Ideas are rewritten in our own words,
  and only the ones he picked. No people, employers, addresses, LAN IPs, tokens, health or family
  material. Work-folder ideas go in only after he confirms they are his to share.
- **Update, don't rewrite history.** If a number changes, add a new dated line (or a `checked:`
  bump) and fix the number; the old entry stays as history in git.
- **One entry, one idea.** A second idea gets a second page and a link between them.
- **Experiments are the honest record.** A failed attempt is as useful as a win. Say what we
  tried, what we expected and what actually happened.
- **Labels go on every page.** When touching an old post, add `author:` to its frontmatter; if
  the author is not known, ask him instead of guessing.

## Workflow

1. Pick from `meta/IDEAS.md` or the diary list he picked.
2. Draft the entry with `draft: true`, in the shape above.
3. Check every number and link. Fix broken wikilinks.
4. If the change touches existing pages, run `npx quartz build` when dependencies are installed,
   otherwise list every wikilink you added or changed so he can check them.
5. He reads it, edits it and sets `draft: false`. Only then is it pushed to `v5`.
