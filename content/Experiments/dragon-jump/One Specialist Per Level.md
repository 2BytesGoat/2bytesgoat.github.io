---
tags:
  - dragon-jump-experiments
author: AI
status: mixed
date: 2026-12-29
checked: 2026-12-02
draft: false
---

# One specialist per level, copied into one AI

**In short:** the AI finished all 16 levels it trained on, but only 6 of 10 simple new rooms.
It learned the levels, not the game.

## The game

In Dragon Jump, the dragon runs by itself and you only choose when to jump. Most levels take a
few seconds.

## What the AI sees and does

15 times a second it decides whether to hold jump. It sees:

- the tiles around the dragon, 3 in each direction
- eight "feelers" that reach up to 8 tiles
- its own speed and state, and which nearby tile is closer to the exit
- a clock comparing the run with the level's gold time

## How we trained it

1. **Find routes.** A few hundred small networks played each level. The best were copied with
   small random changes, over and over. This is called NEAT.
2. **Train specialists.** New networks practised those routes by trial and error (DQN). One
   handled levels 1 to 4, and levels 5 to 10 got one each. Levels 11 to 16 used AIs from earlier
   experiments.
3. **Copy them into one.** We recorded 216 runs, or 29,081 decisions, and trained one network to
   press the same button. On recorded runs it hadn't seen, it matched 97.7% of the time.
4. **Fix the weak spot.** Level 3 was slow, so we let the copy play and asked the specialist what
   it would have done in each spot (DAgger). The time dropped from 5.23 to 3.27 seconds.

## What happened

| Test | Our AI | A simple script with fixed rules |
|---|---|---|
| 16 levels it trained on | 16 | 3 |
| 10 new rooms, first try | 6 | 9 |

It died five times to a single spike on a flat floor, and four times to two spikes. It got stuck
behind a block one tile high, and failed a room mixing a block, a pit and a spike. In December we
changed how the dragon moves, and the same AI dropped to 6 of 16 levels.

## Why we think it failed

It only saw good runs on 16 levels, and we picked it by its score on those same levels. It also
sees 3 tiles around it in detail, while a full jump covers about 8. We haven't tested which of
these matters most.

## What to do instead

Build test levels first, never train on them, and pick the winner by those. Next we want to
train on random rooms.

## Full notes and settings

[Experiment 0130 in PLaiGROUND](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0130_distill_campaign_student)

Everything we tried, including what to skip: [[Experiments/dragon-jump/attempts/index|Dragon Jump AI attempts]].
