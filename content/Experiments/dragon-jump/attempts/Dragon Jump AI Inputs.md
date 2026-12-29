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

**Didn't work.** We added 20 feelers around the dragon's head. A feeler is a straight line (a raycast) that measures how far away the nearest thing is, up to 8 tiles. It's like waking up with an extra hand: you already know how to do everything without it, so you probably won't use it. The AI got slower, and on level 1-3 it failed from 13 starting spots it used to handle.

When we hid parts of the tiles to force it to use the feelers, it did use them, and took a slower route: 2.40 seconds instead of 1.63.

_Details: the `multi_hot_sensor` list, 794 numbers, October 2026._

## 🟡 Feelers from the first day

**Half worked.** An AI that learned with the feelers from the beginning does depend on them. Switch them off and it finishes from 22 of 60 starting spots instead of all 60. But it was still slower than the one without (2.13 seconds on level 1-1 against 1.63), and on level 1-3 it never finished from the normal start.

_Details: the same `multi_hot_sensor` list, trained from zero._

## 🔁 188 numbers: only what changes a decision

**Worked for the first three levels, then replaced.** A shorter list. For every square: what's there, which way it points, and whether it's about to appear or vanish. Then the dragon's speed and power-ups, a clock, eight feelers, and which of the squares next to it is closer to the exit.

On level 1-4 it got stuck, and finished from 1 of 11 starting spots. That's the level where you hang from the ceiling by holding jump, and nothing on the list said "you're holding jump" or "you're on the ceiling".

_Details: the `lean` list, experiments [0031](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0031_ddqn_protected_1_1_1_2_1_3) and [0048](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0048_ddqn_protected_1_4_full_pool)._

## ✅ 191 numbers: ceiling, holding, sticking

**Worked, we use it.** Three more numbers: are you touching the ceiling, are you holding jump, are you stuck to something. They weren't enough on their own, the AI still finished from only 2 of 11 spots. Together with [[Dragon Jump AI Training#✅ Showing it good runs while it practises|good runs to learn from]], it finished from all of them. This is the list the AI in the game uses.

_Details: `lean_stick`, experiments [0053](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0053_ddqn_protected_1_4_lean_stick), [0068](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0068_ddqn_fresh_1_4_lean_stick) and [0073](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0073_ddqn_expert_replay_1_4_lean_stick). Every list is written out [here](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/reference/observation-contracts.md)._

## 🟡 Eight feelers that start too high

**Half worked.** Today's list has eight feelers instead of 20, and they also say what they're touching. But when the dragon is on the ground, they start exactly as high as the top of a one-tile block. So the one that looks straight ahead passes right over it. In the recordings there are 74 moments where the dragon runs towards a single block, and it didn't see the block in any of them. It did see walls that are two tiles tall, 87% of the time.

That fits what we see in new rooms. The AI gets past every two-tile wall, and trips over single blocks and spikes. The old 20 feelers started just as high, but they fanned out, so a few of them pointed down at the block.

We'll move them in the next round of training. The AI in the game learned with them at this height, so moving them now would only show it things it doesn't know. And it wouldn't be enough: when we made the feelers see a block right in front, the AI still jumped only 27% of the time.

_Details: the rays start 16 pixels above the ground, and a tile is 16 pixels. Counted in the recordings of experiment [0130](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0130_distill_campaign_student), December 30, 2026._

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

**Not tried yet.** The AI only sees this moment. It doesn't know how long it has been holding jump, how long it has been falling, or what it pressed just before. When we watched it play, it held jump for too long and almost never used a power-up on purpose. Most of that it copied from the AIs it learned from, but three extra numbers would at least let it tell those moments apart. We'd try the other ideas on this page first, because the list already says how far into a jump it is and whether jump is held.

_Details: [what we saw when we watched it play](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/audit/2026-10-31-student-hold-and-powerups.md)._

## 💡 Seeing further

**Not tried yet.** It sees 3 tiles in every direction, and most jumps land further away than that. We measured 326 jumps in the recordings. When the dragon took off, 77% of the landing spots were outside what the AI could see, and a quarter were more than 8 tiles away. The feelers do reach 8 tiles, but only along eight straight lines.

## 💡 Hiding the medal clock

**Not tried yet.** One of the numbers compares the run with the level's gold medal time. Levels that people build have no gold time, so there the AI gets a made-up 10 seconds. It can also learn "jump when the clock says so" instead of "jump when there's a spike".

We've seen signs of that. With a block right in front of it, the AI jumps 10% of the time when the run has just started, and 29% when the run is old. In new rooms with a single block it either got past it right away, or got stuck and only made it after 9 to 20 seconds.

There's a catch. The clock is also what makes the AI's second try different from its first. When we set it back to zero at every try, the AI got through 2 rooms after dying, instead of 36. Our first AI had no clock at all, and after dying it did exactly the same thing again, every time. So without the clock, the AI needs a bit of luck after a death: sometimes it should press the button it finds second best.

_Details: the input is called `gold_ratio`. The points can keep using it, only the AI would stop seeing it._

## 💡 A shorter list

**Only tried on recordings.** Of the 957 numbers the AI gets, 376 never changed once while it was learning, so it learned nothing from them. Another 98 are a rotation and a timer for every square, and only bounce pads and vanishing blocks need those. When we swapped them for random ones, fewer than 1% of its decisions changed.

So we [[Dragon Jump AI Speed#✅ Trying inputs out on recordings|tried a cleaned-up list on the recordings]]: no clock, no feelers, no rotations and timers, and tiles that do the same thing grouped together. With 310 numbers it did slightly better than the full list on levels it knew, 86% of the right buttons against 82%. On a new level it was [[Hiding the Level From the AI|no better and no worse]].

_Details: this list also leaves out the power-ups the dragon holds, because the recordings barely have any. A list for the game needs them back._

## 💡 Always running the same way

**Only tried on recordings.** The dragon runs left 40% of the time, so the AI has to learn everything twice. If we flip what it sees whenever the dragon runs left, everything it learns counts for both directions. That would also do the job of [[Dragon Jump AI Randomness#💡 Flipping the levels|flipping the levels]].

## 💡 Where in the square the dragon is

**Not tried yet.** The AI knows which square the dragon is in, but not where in that square. At full speed the dragon crosses almost a whole square between two decisions. So at the edge of a pit, "there's still room" and "jump now" can look exactly the same.

## 💡 Whether it can still jump in the air

**Not tried yet.** When the dragon runs off a ledge it gets one free jump in the air. Nothing on the list says whether it still has it.

---

[[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Randomness|2. Adding randomness]]
