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
  - written-with-ai     # who wrote it, see below
status: not tried
date: 2025-12-30      # the day it was written
checked: 2026-12-02   # experiments and tech notes only: when the numbers were last verified
draft: true
---
```

The second tag says who wrote it. It is one of three, and it shows under the title:

- `written-by-me` — Giani wrote it. May say "I" and use the voice in `VOICE.md`.
- `written-with-ai` — made together: his ideas, questions and decisions, written up by AI. This is
  the one for nearly every entry.
- `written-by-ai` — AI made it on its own, without him taking part.

Entries with one of the two AI tags use plain, short sentences. They never say "I", never guess at
his feelings and never use his tics.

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
- **Plain words first, the technical name after.** Someone who has never written code should be able
  to follow what we tried, what happened and what it means. Say it the way you'd tell a friend, in
  full sentences. Code names, sizes and experiment numbers go in a _Details:_ line at the end, not
  in the story, and a number only stays in the story if it shows how much something changed.
- **Link only to what a reader can open.** PLaiGROUND is public. The game's repo is private, so a
  fact from there goes on the page itself, without a link and without its backlog numbers.
- **Experiments are the honest record.** A failed attempt is as useful as a win. Say what we
  tried, what we expected and what actually happened.
- **Every page says who wrote it,** with its second tag. If that is not known for an old post, ask him
  instead of guessing.

## Attempts pages

`content/Experiments/dragon-jump/attempts/` keeps everything tried for the Dragon Jump AI in one
place, so nobody pays for the same dead end twice. `index.md` is the main page: what we did, what
worked, what didn't, what nobody has tried. Each topic has a sub-page (`Dragon Jump AI <Topic>.md`)
with one heading per attempt:

- the heading says the idea in plain words, after its mark: ✅ worked and we use it · 🔁 worked, then
  replaced · 🟡 half worked · ❌ didn't work · 💡 not tried yet
- the first words are the verdict in bold (**Didn't work.**), then two to six sentences: what we
  tried and why, what happened, what we do now
- a _Details:_ line closes it, with the technical name and links to the experiments

A new attempt goes on its sub-page first. It gets a line on the main page only if a newcomer has to
know about it. When a 💡 gets tried, change its mark and rewrite the text, don't add a second heading.

## Workflow

1. Pick from `meta/IDEAS.md` or the diary list he picked.
2. Draft the entry with `draft: true`, in the shape above.
3. Check every number and link. Fix broken wikilinks.
4. If the change touches existing pages, run `npx quartz build` when dependencies are installed,
   otherwise list every wikilink you added or changed so he can check them.
5. He reads it, edits it and sets `draft: false`. Only then is it pushed to `v5`.
