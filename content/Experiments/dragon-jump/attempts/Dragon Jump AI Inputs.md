---
title: 1. What the AI sees
tags:
  - dragon-jump-experiments
author: Giani & AI
status: mixed
date: 2026-12-29
checked: 2026-12-29
draft: false
---

**In short:** the AI doesn't look at the screen. 15 times a second the game sends it a list of numbers about what's around the dragon, and it answers "hold jump" or "don't". This page is about what goes on that list. The one we use today has 191 numbers.

## 🔁 58 numbers: the tiles and a few facts

**Worked, then replaced.** The first list had the tile in each of the 49 squares around the dragon (3 in every direction), plus nine numbers about the dragon: which way the exit is and how far, which way it's moving, whether it touches the floor or a wall, how far into its jump it is, and whether it holds a power-up. The first AI that finished all 16 levels had only this. What it couldn't tell was how fast it was going, which power-up it was holding, that it was touching a ceiling, or which way the path to the exit goes.

We replaced it because that AI got stuck when something new was in its way. A longer list [[Dragon Jump AI Fine-Tuning#🟡 Swapping the first copy for the second|only half fixed that]].

_Details: the `legacy` list, used by [the first AI that finished every level](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/reference/deployed-model-58.md)._

## 🔁 754 numbers: fifteen questions about every square

**Worked, then replaced.** Instead of one number per tile, we asked fifteen small questions about each square: is it solid, does it hurt, is it the exit, is it about to vanish, and so on. The best time on level 1-1 went from 2.40 to 1.63 seconds, although this AI also had a head start from an older, faster one. In the end most of the answers were zero most of the time, and every new idea meant changing the game first, so we went looking for something shorter.

_Details: the `multi_hot` list, October 2026._

## ❌ Feelers for an AI that already knew the level

**Didn't work.** We added 20 feelers around the dragon's head that measure how far away the nearest thing is, up to 8 tiles. It's like waking up with an extra hand: you already know how to do everything without it, so you probably won't use it. The AI got slower, and on level 1-3 it failed from 13 starting spots it used to handle.

When we hid parts of the tiles to force it to use the feelers, it did use them, and took a slower route: 2.40 seconds instead of 1.63.

_Details: the `multi_hot_sensor` list, 794 numbers, October 2026._

## 🟡 Feelers from the first day

**Half worked.** An AI that learned with the feelers from the beginning does depend on them. Switch them off and it finishes from 22 of 60 starting spots instead of all 60. But it was still slower than the one without (2.13 seconds on level 1-1 against 1.63), and on level 1-3 it never finished from the normal start.

Today's list has eight feelers instead of 20, and they also say what they're touching.

_Details: the same `multi_hot_sensor` list, trained from zero._

## 🔁 188 numbers: only what changes a decision

**Worked for the first three levels, then replaced.** A shorter list. For every square: what's there, which way it points, and whether it's about to appear or vanish. Then the dragon's speed and power-ups, a clock, eight feelers, and which of the squares next to it is closer to the exit.

On level 1-4 it got stuck, and finished from 1 of 11 starting spots. That's the level where you hang from the ceiling by holding jump, and nothing on the list said "you're holding jump" or "you're on the ceiling".

_Details: the `lean` list, experiments [0031](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0031_ddqn_protected_1_1_1_2_1_3) and [0048](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0048_ddqn_protected_1_4_full_pool)._

## ✅ 191 numbers: ceiling, holding, sticking

**Worked, we use it.** Three more numbers: are you touching the ceiling, are you holding jump, are you stuck to something. They weren't enough on their own, the AI still finished from only 2 of 11 spots. Together with [[Dragon Jump AI Training#✅ Showing it good runs while it practises|good runs to learn from]], it finished from all of them. This is the list the AI in the game uses.

_Details: `lean_stick`, experiments [0053](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0053_ddqn_protected_1_4_lean_stick), [0068](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0068_ddqn_fresh_1_4_lean_stick) and [0073](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0073_ddqn_expert_replay_1_4_lean_stick). Every list is written out [here](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/reference/observation-contracts.md)._

## 🟡 Turning names into switches

**We use it, but it isn't clear that it helps.** Tile number 12 isn't "twice as much" as tile number 6. The numbers are just names, like the ones on football shirts. So before the AI reads the list, each name becomes a row of on/off switches, one per possible tile, and 191 numbers turn into 957. When we trained copies of the AI with and without the switches, they came out about even.

_Details: one-hot encoding, experiment [0130](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0130_distill_campaign_student)._

## ❌ Treating the tiles like a picture

**Didn't work.** Some networks are made for photos and are good at spotting shapes, so we gave one of those the 7 by 7 square of tiles. The first time it had to practise level 1-11, and it failed four checks in a row. The second time we tried it on the [[Dragon Jump AI Fine-Tuning|single AI that copies all the others]]. It got level 1-3 right, died on 1-9, and ran out of time on 1-10 and 1-11.

_Details: a joint CNN (October 2026) and the grid encoder in experiment [0130](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0130_distill_campaign_student)._

## 🟡 Learning to see first, then to play

**Half worked.** We trained a network only to describe the tiles, locked it, and taught the playing part on top of it. By copying a good player it matched that player right away, 3.87 seconds on level 1-11. But it never got any faster, and with more practice it got worse, until it couldn't finish at all. The game would also need extra code to run this kind of AI.

_Details: a frozen autoencoder, and a masked one, October 2026._

## 💡 A bit of memory

**Not tried yet.** The AI only sees this moment. It doesn't know how long it has been holding jump, how long it has been falling, or what it pressed just before. When we watched it play, it held jump for too long and almost never used a power-up on purpose. Most of that it copied from the AIs it learned from, but three extra numbers would at least let it tell those moments apart.

_Details: [what we saw when we watched it play](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/audit/2026-10-31-student-hold-and-powerups.md)._

## 💡 Seeing further

**Not tried yet.** It sees 3 tiles in every direction, and a full jump covers about 8. The feelers do reach 8 tiles, but only along eight straight lines, so most of the time it can't see where it will land.

## 💡 Hiding the medal clock

**Not tried yet.** One of the numbers compares the run with the level's gold medal time. Levels that people build have no gold time, so there the AI gets a made-up 10 seconds. It can also learn "jump when the clock says so" instead of "jump when there's a spike".

_Details: the input is called `gold_ratio`. The points can keep using it, only the AI would stop seeing it._

---

[[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Randomness|2. Adding randomness]]
