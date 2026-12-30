# AGENTS.md — 2bytesgoat.github.io

This repo is Giani's public blog (Quartz v5, deployed to 2bytesgoat.com by GitHub Actions on push
to `v5`). Agents (opencode, Cline, anything that reads this file): follow these rules before
touching anything.

## Repo map

| Path | What it is | Built into the site? |
|---|---|---|
| `content/` | The actual site: course lessons, entries, projects, CV series | ✅ |
| `content/Assets/` | Images and gifs. **Never move or delete**; `![[file]]` embeds resolve against it | ✅ |
| `content/Experiments/ai/` | Short AI idea entries (`meta/ENTRIES.md`) | ✅ |
| `content/Experiments/dragon-jump/` | Short Dragon Jump experiment entries | ✅ |
| `content/Experiments/dragon-jump/attempts/` | Everything tried for the Dragon Jump AI: `index.md` is the main page, one sub-page per topic (`meta/ENTRIES.md` § Attempts pages) | ✅ |
| `content/Computer Tricks/` | Short tech notes (fixes, setups) | ✅ |
| `meta/` | Writing standards and plans for agents + Giani | ❌ never published, **public on GitHub** |
| `thoughts/` | Brain dump (`INBOX.md`). Not built, but **public on GitHub** | ❌ |
| `docs/`, `quartz/` | Upstream Quartz docs and engine | ❌ don't touch unless asked |
| `quartz.ts`, `quartz/styles/custom.scss`, `quartz/components/scripts/picker.inline.ts` | Our own code. The last one draws the journey on `ML Algorithm Picker.md` from the lists in that page | ✅ |

## Read before writing

1. `meta/VOICE.md` — how Giani writes (long posts and the contract).
2. `meta/PERSONA.md` — who is writing, for whom, boundaries.
3. `meta/ENTRIES.md` — the short-entry format, who-wrote-it tags, status values and diary rules.
   Read this for any page under `Experiments/**` or `Computer Tricks/**`.
4. `meta/LESSON-TEMPLATE.md` — only for course lessons under `Machine Learning/**`.
   The course map and lesson order live in `content/Machine Learning/Guides.md`, all the other methods
   in `content/Machine Learning/ML Algorithm Picker.md` (the note at the top of that page says how).

## Labels: who wrote what

Every page says who wrote it with a second tag, after its topic. It is one of exactly three:

- `written-by-me` — Giani wrote it. May say "I", uses the voice in `VOICE.md`.
- `written-with-ai` — made together: his ideas, questions and decisions, written up by AI. This is
  the one for nearly everything an agent writes here.
- `written-by-ai` — AI made it on its own, without him taking part. No page is, so far.

Pages with one of the two AI tags use plain, short sentences: no "I", no guessed feelings, no voice
tics. An agent that rewrites a good part of a `written-by-me` page changes its tag to
`written-with-ai`. If you don't know who wrote an old post, ask him. Do not guess.

## Short entries (the default for new pages)

One idea, fix or experiment per page, in `meta/ENTRIES.md`'s shape. They have to stand on their
own: explain every term, give the setup, the numbers and why, and end with the next step.

- AI ideas: `content/Experiments/ai/` with `status: not tried | trying | stopped`.
- Experiments: `content/Experiments/dragon-jump/` with `status: worked | didn't work | mixed | stopped`
  and a `checked:` date.
- Tech notes: `content/Computer Tricks/` with `status: worked` (or `stopped`) and `checked:`.

Every number comes from a run log, experiment folder, diary note or linked paper, and the page
says which. Unknown means "we don't know", never a guess.

## Content conventions

- Filenames: **Title Case** (`Linear Regression.md`). A platform prefix is fine for tricks
  (`Linux - Firefox Crashes on Launch.md`).
- One canonical wikilink target per concept, Title Case; full paths only where two pages share a
  name. Check every wikilink you add resolves to a file (or page) in `content/`.
- Frontmatter on **every** page: `tags` (one canonical tag, then who wrote it), `draft` (true/false),
  `date: YYYY-MM-DD`.
  `draft: true` hides the page from every build. To read drafts locally, run
  `SHOW_DRAFTS=1 npx quartz build --serve`. Never set `draft: false` just to look at a page.
- The canonical tags (one per page): `ml-foundations`, `ml-atoms`, `classical-ml`, `deep-learning`,
  `llms`, `computer-vision`, `computer-tricks`, `dragon-jump`, `dragon-jump-experiments`,
  `ai-ideas`, `pixelize3d`, `projects`, `profile`. New pages use one of these; don't invent a new one.
- **New pages always start as `draft: true`.** Only Giani flips it to `false`.
- Posts grow through the pipeline: `thoughts/INBOX.md` → `meta/IDEAS.md` → `draft: true` →
  definition-of-done → he publishes.

## Personal content: routing rule

This repo is **public on GitHub**.

- **No personal posts.** The site does not carry feelings pieces, vents, diary excerpts or mock
  interviews. If something is too personal for a public page, it does not belong in this repo at
  all, not even in `thoughts/` or as a draft.
- The diary lives in a separate private vault on Giani's other PC (SSH host `cachyos`,
  `~/Documents/other/diary`). Agents read it only when he asks in that session, never write to
  it, and follow its own `AGENTS.md` while reading.
- From the diary only what he picked comes over, rewritten in our own words as a plain entry.
  Nothing is copied. No people, employers, addresses, LAN IPs, tokens, health or family material.
  Work-folder ideas only after he confirms they are his to share.
- `thoughts/` is public on GitHub. Never put private material there.

## Build, verify and publish

- `npx quartz build` — must end clean: no broken wikilink or image warnings, right file count.
  Needs `node_modules` (`npm install`); if dependencies are not installed, say so and list every
  wikilink you added or changed instead.
- `npm run check` — tsc + prettier (pre-existing `ExplorerBurger.tsx` TS errors are not yours).
- `npm run format` — prettier sweep; **only stage files you meant to touch**.
- **Pushing to `v5` publishes the live site.** Commit locally and leave the push for Giani, or ask
  him first. Never push someone's diary material or an unreviewed `draft: false`.
- One commit per change, clear message. Don't squash unrelated edits into it.
