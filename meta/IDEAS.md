# Ideas dump

> The inbox. One line per idea while studying — no formatting required.
> Move an idea to a real `draft: true` post when it earns a file; mark it `seeded → path`.
> Statuses: `seed` (just an idea) · `seeded` (has a draft file) · `live` (published) · `dead` (don't want it).

## Picked from the diary for short entries (2026-12-29)

Format and rules: [ENTRIES.md](ENTRIES.md). Rewrite only; nothing is copied from the diary. The entries were written on 2026-12-29. Giani had the Dragon Jump pages published on 2026-12-30; the 13 below stay drafts until he has read them (`SHOW_DRAFTS=1 npx quartz build --serve`). When one goes live, put its links back: [[Loss Landscape Population]] under "Explore on your own" in `Guides.md` and at the end of `Loss Functions.md`, and [[PC for Training Dragon Jump AI]] in two places of `Dragon Jump AI Speed.md` (the commit of 2026-12-30 that hides them shows where). Unpicked diary notes (local 3D modelling, the local Skydive tutor, the Bazzite to CachyOS migration, the pipeline-never-artifact rule) stay out until Giani implements or asks for them.

### AI ideas (`content/Experiments/ai/`)

- seeded → [[Loss Landscape Population]] — map the loss landscape with a crowd of networks, then let the map pick what to train next
- seeded → [[NEAT for Architecture]] — let NEAT pick the network's shape, then train the weights normally
- seeded → [[Smallest Dragon Jump Brain]] — the smallest Dragon Jump brain (like the 154-byte digit classifier)
- seeded → [[Trolley Judge Tiny Model]] — follow-up to [[TrolleyProblem-Jev]]: a fine-tuned 1B model as the trolley judge
- seeded → [[AI That Plays Like You]] — an AI that plays like you, and a blind test to tell it apart (reveals a planned game feature; Giani OK'd the draft 2026-12-29)
- seeded → [[Learn Where Models Disagree]] — Giani's idea: line up how several AIs see the world, and learn where they contradict each other; for distilling models and for driving (2026-12-30)
- dead — robot pet (skipped by Giani 2026-12-29)
- seeded → [[Mario Kart Live Self Driving]] — Mario Kart Live cars for teaching self-driving

### Tech notes (`content/Computer Tricks/`)

- seeded → [[PC for Training Dragon Jump AI]] — what PC you need to train Dragon Jump's AI (CPU cores, not a big graphics card)
- seeded → [[Local Coding Model on Two GPUs]] — a local coding model on two ordinary graphics cards
- seeded → [[Talk to Your Coding Agent by Voice]] — talking to your coding agent by voice, with the voice stack on your own PC
- seeded → [[Trimming a Coding Agent's Memory]] — trimming a coding agent's memory (tool output was 51-89% of the tokens)
- seeded → [[Arcade Kiosk]] — the arcade: Joy-Con input, the Docker contract simulator, the fixes
- seeded → [[Linux - Firefox Crashes on Launch]] — Flatpak Firefox + NVIDIA EGL crash
- seeded → [[Linux - Discord Screenshare Freeze]] — Discord screen share freezing the PC (Bazzite-era Linux fix)

## Dragon Jump AI attempts (2026-12-29)

- seeded → `content/Experiments/dragon-jump/attempts/` — everything tried for the Dragon Jump AI: a main page (what we did, what worked, what didn't, what's left) and seven sub-pages in plain words. Built from PLaiGROUND experiments 0000-0134 and the game's training notes. Read it before re-running a dead end; how to add to it is in [ENTRIES.md](ENTRIES.md) § Attempts pages.
- seeded → [[Hiding the Level From the AI]] — the AI does as well on a new level without seeing it, so it learned the levels by heart (AI's test, 2026-12-30). What it means for the inputs is on the attempts pages.

## Course posts (Machine Learning)

- live → [[Transfer Learning]] — a general page other posts can link to (2026-12-30)
- seeded → [[JEPA]] — the general page. It links to [[Learn Where Models Disagree]], and [[ML Algorithm Picker]] links to it: publish the three together (2026-12-30)
- seeded → [[ML Algorithm Picker]] — a journey (Giani's idea, 2026-12-30): pick a task, then your data, and get a tree of methods from simple to hard, or "Explore everything myself" for all of it at once. [[Guides]] turns into a recipe of six lessons that links to it. Both wait on the local branch `guides-recipe`, merge it when the picker goes live.
- live → [[LoRA]] — the general page next to [[Transfer Learning]] (2026-12-30)
- seed — What are activation functions (Session 4 gap: "nonlinearity to describe complex functions")
- seed — Running a single-layer network in PyTorch (Session 4 gap: hands-on first DL training loop)
- seed — Adding hidden layers / MLP (Session 5: why activations matter, multilayer perceptron)
- seed — The problem of single-frame states (Session 5: why temporal data helps)
- seed — Stacking states / giving the AI memory of the last N frames (Session 5)
- seed — Optimizers (SGD → Adam) — Session 4 mentions optimisers, no dedicated post
- seed — [[Using Machine Learning Models]] is a TODO stub: needs "difference between ML recipe and ML model"
- seeded → [[Loss Landscape Population]] (AI idea entry) — gradient descent intuition: "sliding weights downhill on the loss" (Loss Functions promises this)

## LLM track (resurrected from archive/LLMs)

- seeded → [[Jev]] — JEV-style picking (structured outputs + confidence from logprobs); backbone at `content/Machine Learning/05-llms/Jev.md`, notes at `meta/jev-posts-notes.md`
- seeded → [[TrolleyProblem-Jev]] — companion experiment post: the game judge, serving ladder, measured results; backbone at `content/Experiments/TrolleyProblem-Jev.md`
- seed — Language Models Overview (from archive: Large Language Models.md)
- seed — Generative Language Models
- seed — Prompting Fundamentals (from archive: Prompting.md — stub, worth expanding)
- seed — Prompt Injection / reliability (hallucinations, guardrails)
- seed — Knowledge Graphs and RAG

## Testing & verification series (starters — 2026-12-21)

Plan: [TESTING-SERIES.md](TESTING-SERIES.md). Framing: hand-coded + vibecoded devs, "slow down", no pointing fingers. Review our own process before each post ships.

- seed — When does something deserve a test? (rule tests — unit tests that earn their keep)
- seed — Test the screens, not just the functions (graph tests — screen/flow transitions + clean-profile smoke)
- seed — Let the AI play and try to break your game (adversarial AI playtests)
- dead — Billy & Goat dialogue format (dropped 2026-12-21: too niche, hard to follow)

## Computer Vision

- seed — Episode 4 candidate: obstacle detection / tracking from stereo depth map

## Site / meta

- live — meta/ standards folder (VOICE, PERSONA, LESSON-TEMPLATE, ENTRIES, IDEAS, RESTRUCTURE, TESTING-SERIES)
- live — who wrote it, as a tag on every page (`written-by-me`, `written-with-ai`, `written-by-ai`), see [ENTRIES.md](ENTRIES.md)
- live — course restructure (2026-12-29): LESSON-TEMPLATE.md is the lesson format; Decision Tree split into lesson + lab. Since 2026-12-30 Guides is a recipe of six lessons, and the rest is on [[ML Algorithm Picker]]
- seed — retrofit the existing lessons (Train vs Test, Overfitting, Random Forest, Linear Regression, Loss Functions) to the lesson template (outcome box, try it, check yourself, where next)
- seed — two lessons are not written yet: rules you write by hand, and a first small neural network; lesson 3 lab needs a fresh 58-value practice dataset
- seed — Prev/next footers across all course posts (path integrity sweep)
- live — Tag consolidation: one canonical tag per page from the list in `AGENTS.md` (2026-12-29: all pages retagged)
- seed — Custom 404 copy (Quartz generates one; make it a goat-themed one)
