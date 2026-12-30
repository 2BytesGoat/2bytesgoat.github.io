---
title: 1. What the AI sees
tags:
  - dragon-jump-experiments
  - written-with-ai
status: mixed
date: 2026-12-29
checked: 2026-12-30
draft: false
---

**In short:** the AI doesn't look at the screen. 15 times a second the game sends it a list of numbers about what's around the dragon, and it answers "hold jump" or "don't". This page is about what goes on that list. The AI in the game today gets 191 numbers. In December we tried 28 other lists, and the best ones do a lot better.

## What that looks like

The AI gets no picture, only numbers, and that's hard to imagine. So we took one moment on level 1-4 and drew it three times: the way you see it, and twice using only the numbers an AI gets. The dragon is about to jump over a pit of spikes.

![[what-the-ai-sees.png|The same moment three times: the game, what the AI in the game sees, and what the new AI sees|1480x2188]]

- **Squares:** what's in each of the 49 squares around the dragon. The light ones are solid, the red ones are spikes.
- **Blue:** the feelers. Each line says how far away the first thing is in that direction. A white dot is something solid, a red one is something that hurts.
- **Pink:** the way to the exit. The AI in the game only knows the next step. The new one also knows where the path is 4 and 8 steps later.
- **Green:** how high the ground and the ceiling are in the next 14 columns, and red where the ground hurts. Only the new AI gets this.
- **Dark:** it knows nothing about that part.

The AI in the game sees where the spikes start, but not where they end. The new one sees the other side, so it can tell how far to jump. Both also get a few numbers about the dragon itself, like how fast it's going, what it's touching and how far into a jump it is.

When the dragon runs left, the new AI gets everything flipped, so ahead is always on the right. This is level 1-7, just before a pit on the left. To the AI it looks almost like the pit above, so what it learned there works here too.

![[what-the-ai-sees-flipped.png|The dragon runs left towards a pit, and the AI sees the same pit on its right|1480x1462]]

And this is a whole run on level 1-4, at half speed. The AI gets a new look 15 times a second, and all it ever answers is whether to hold jump.

![[what-the-ai-sees-run.webp|A whole run on level 1-4: the game above, what the new AI sees below|804x736]]

## What it should see

We trained the same AI with different lists, three times each, always from zero and always in [[Dragon Jump AI Randomness#✅ Random rooms|random rooms]]. Then each one got one try at about 1,400 rooms it had never seen. This is how many it cleared:

| What it sees                                                                               | New rooms cleared |
| ------------------------------------------------------------------------------------------ | ----------------: |
| Only the dragon and the way to the exit                                                    |               39% |
| The list the AI in the game uses                                                           |               72% |
| [[Dragon Jump AI Inputs#✅ A shorter list\|A cleaned-up list]], 3 tiles in every direction |               77% |
| [[Dragon Jump AI Inputs#✅ Seeing further\|The same, but it sees further ahead]]           |     **83 to 86%** |

So the short answer: **let it see further, and always show it the level in the direction it's running.** You need both. The dragon runs left almost as often as right, so we flip what the AI sees and "ahead" is always on the same side. This is the cleaned-up list with and without those two:

|                              | 3 tiles in every direction | 12 tiles ahead |
| ---------------------------- | -------------------------: | -------------: |
| Left is left, right is right |                        74% |            75% |
| "Ahead" is always one side   |                        77% |        **86%** |

Each one alone does almost nothing. Together they're worth 12 points. Our guess is that without the flip, a bigger window mostly means more to learn twice.

Everything else we took away made a small difference or none:

| We took away                                                                                | New rooms cleared | Winding caves only |
| ------------------------------------------------------------------------------------------- | ----------------: | -----------------: |
| nothing                                                                                     |               86% |                62% |
| which way the exit is                                                                       |               82% |                48% |
| the power-ups it holds                                                                      |               82% |                58% |
| its speed                                                                                   |               85% |                60% |
| touching the floor, a wall, the ceiling                                                     |               85% |                61% |
| how far into a jump it is                                                                   |               85% |                61% |
| [[Dragon Jump AI Inputs#🟡 Whether it can still jump in the air\|the free jump in the air]] |               85% |                61% |
| [[Dragon Jump AI Inputs#🟡 Where in the square the dragon is\|where in the square it is]]   |               85% |                64% |

Training has luck in it, so don't read too much into small gaps. The three AIs with the list from the game cleared 68%, 70% and 80%, although everything but the luck was the same. A gap of less than about 3.6 points could be nothing.

_Details: PPO, 8 million decisions per AI, 78 AIs. The caves nobody could finish don't count. December 30, 2026._

## What it really uses

The AI can get a number and still ignore it. So we checked which parts of its list the new AI leans on. While it plays 1,500 rooms, we swap one part of what it sees with what another dragon sees at that moment, somewhere else. The numbers look real, but they tell it nothing. The more rooms it loses, the more it was using that part.

| We swapped                              | Rooms lost of every 100 |
| --------------------------------------- | ----------------------: |
| how high the ground and the ceiling are |                      35 |
| the squares around the dragon           |                      33 |
| all 16 feelers                          |                      17 |
| the next step to the exit               |                       8 |
| where the path is 4 and 8 steps later   |                       2 |

We expected the feelers that point down to be useless, because the squares already show what's below. So we tried all 16, one at a time:

![[which-feelers-it-uses.png|The dragon with its 16 feelers. Only two are thick, the ones that point ahead and down, and each of them costs about 6 rooms in a hundred|440x496]]

Two of them do most of the work: the ones that point ahead and down, to where the dragon is going to land. They only matter while it's still going up. That's when it usually lets go of jump, and that decides how far it flies. And they matter because they're long. What they see beyond the squares is worth three times as much as what they see inside them.

The other 14 look useless in the drawing, but they aren't. When we swap one, its neighbours still tell the AI enough. When we swap all 14, it loses 5 rooms of every 100, and 17 in the rooms where it has to climb.

**Using something isn't the same as needing it.** So we also trained three AIs that never had any feelers. They clear 89% of new rooms, just like the ones that have them. They just lean harder on the rest: swapping the ground costs them 50 rooms of every 100 instead of 35, and swapping the squares 45 instead of 33. Only rooms with bounce pads got clearly harder, 79% instead of 84%.

So the AI can live without feelers, the way you can live with one kidney. We're keeping them anyway. With all its senses it learns faster at first: after a third of the training it's as good as the ones without feelers are after almost two thirds. And an AI that already knows how to play [[Dragon Jump AI Inputs#❌ Feelers for an AI that already knew the level|doesn't get much out of a sense it's given later]], so it has to grow up with them.

**So how little is enough?** We guessed that the squares and a few feelers in front would do, and trained three AIs with only that:

| What it sees                       | Numbers | New rooms cleared | Platforms over spikes |
| ---------------------------------- | ------: | ----------------: | --------------------: |
| the squares                        |     313 |               81% |                   64% |
| the squares and 5 feelers in front |     328 |           **88%** |                   94% |
| the squares and all 16 feelers     |     361 |               88% |                   96% |
| the whole list                     |     440 |               89% |                   98% |

It's nearly enough. The squares end 3 tiles away, and most jumps land further than that. Five feelers fix it with just 15 numbers, and that's worth 7 rooms of every 100. We still want the whole list in the game. It does better with bounce pads, and it finished 12 of our 16 levels without having seen them. With the short list it was 10 or 11.

_Details: permutation importance on three AIs with the 440-number list, and 30 million decisions for each new training, two AIs for the squares alone and three for the others. The tool, and [how to read its answers](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/runbooks/which-inputs-matter.md), are in PLaiGROUND. December 30, 2026._

## 🔁 58 numbers: the tiles and a few facts

**Worked, then replaced.** The first list had the tile in each of the 49 squares around the dragon (3 in every direction), plus nine numbers about the dragon: which way the exit is and how far, which way it's moving, whether it touches the floor or a wall, how far into its jump it is, and whether it holds a power-up. The first AI that finished all 16 levels had only this. What it couldn't tell was how fast it was going, which power-up it was holding, that it was touching a ceiling, or which way the path to the exit goes.

We replaced it because that AI got stuck when something new was in its way. A longer list [[Dragon Jump AI Fine-Tuning#🟡 Swapping the first copy for the second|only half fixed that]].

_Details: the `legacy` list, used by [the first AI that finished every level](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/reference/deployed-model-58.md)._

## 🔁 754 numbers: fifteen questions about every square

**Worked, then replaced.** Instead of one number per tile, we asked fifteen small questions about each square: is it solid, does it hurt, is it the exit, is it about to vanish, and so on. The best time on level 1-1 went from 2.40 to 1.63 seconds, although this AI also had a head start from an older, faster one. In the end most of the answers were zero most of the time, and every new idea meant changing the game first, so we went looking for something shorter.

_Details: the `multi_hot` list, October 2026._

## ❌ Feelers for an AI that already knew the level

**Didn't work.** We added 20 feelers around the dragon's head. A feeler is a straight line (a raycast) that measures how far away the nearest thing is, up to 8 tiles. It's like waking up with an extra hand: you already know how to do everything without it, so you probably won't use it. That's a known risk of [[Transfer Learning#When it goes wrong|transfer learning]]. The AI got slower, and on level 1-3 it failed from 13 starting spots it used to handle.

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

There's a second problem, and we only noticed it when we made the [[Dragon Jump AI Inputs#What that looks like|drawing at the top of this page]]. Three of the eight feelers point down, and on the ground they stop at the dragon's own body. The one that points straight down always does, the other two about nine times out of ten. That probably matters less, because the squares already show what's below it.

The first problem fits what we see in new rooms. The AI gets past every two-tile wall, and trips over single blocks and spikes. The old 20 feelers started just as high, but they fanned out, so a few of them pointed down at the block.

In the [[Dragon Jump AI Inputs#✅ Seeing further|new lists]] they start at the dragon's middle. The AI in the game learned with them at this height, so moving them there would only show it things it doesn't know. And it wouldn't be enough: when we made the feelers see a block right in front, the AI still jumped only 27% of the time.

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

## ❌ Squeezing the level into 32 numbers

**Didn't beat what we have, so the AI keeps its 440 numbers.** Of those, 429 describe the level. We wanted to squeeze them into a summary of 32 and freeze the part that makes it. New AIs could then build on it, instead of learning to see again.

We made the summary in three ways. An autoencoder rebuilds the level from it. A [[JEPA]] guesses what the next summary will be. The third one simply learns which button our best AI would press. On top of each frozen summary, a small network learned to copy that AI:

| The summary learned to    | New rooms | Our 16 levels |
| ------------------------- | --------: | ------------: |
| pick the button           |       94% |            16 |
| rebuild the level         |       90% |            11 |
| guess what comes next     |       57% |            10 |
| _no summary, our best AI_ |     _95%_ |          _16_ |

**The JEPA forgot the spikes.** It learns by guessing what comes next, and after a spike nothing comes next, because the dragon is dead. What helped was letting it learn from play that goes wrong too. With AIs that press at random in the mix, it went from 56% of new rooms to 84%.

Then came the real test: freeze the summary, and let a new network learn to play on top of it from zero. The best frozen summary cleared 93% of new rooms, and a new AI with all 440 numbers cleared 92% after just as much practice. Our best AI clears 95%, and that was the one to beat. So 32 numbers are enough, but they don't make it better.

**A frozen part can still save time.** With the one that learned to pick the button, a new AI needs 1 to 3 million decisions to clear 90% of new rooms, and 5 million without it. But it had to learn from an AI that can already play, and [[Dragon Jump AI Fine-Tuning#✅ Getting used to a new button|going on from that AI]] is faster still.

**Can a JEPA save time too? Yes, but not enough.** We took the best one we had and put a new, small network on top. The goal was to clear 90% of new rooms within 2.5 million decisions, half of what a normal AI needs from zero:

| A new AI that starts with         | New rooms after 5 million decisions | After 10 million |   Reaches 90% after |
| --------------------------------- | ----------------------------------: | ---------------: | ------------------: |
| nothing, the small network        |                                 75% |              87% |               never |
| the JEPA, frozen                  |                                 83% |              86% |               never |
| the JEPA, which goes on learning  |                                 87% |              91% | 8 million decisions |
| nothing, but with all 440 numbers |                                 92% |              92% | 5 million decisions |

So the JEPA did teach it something: the small network got to 87% in half the time. But our 440 numbers do that job better, because they already say what every square does. And frozen, the JEPA stops at what it can see. Only 38% of the spikes can still be found in its summary.

**So no JEPA for this game.** We'd try it again if an AI had to learn from something we can't describe by hand, like raw pictures.

_Details: experiments [0135](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0135_room_summary_three_jobs) and [0136](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0136_jepa_backbone), December 30, 2026, one training of each kind. The first table is from the first tries, with 10 hours of our best AI's play. The later tests used 28 hours: a third good, a third sloppy, a third random. 900 new rooms, one try each._

## 🟡 A bit of memory

**Hardly helped.** The AI only sees this moment. When it runs in circles it has no way of knowing, and in the winding caves that's how half of the failures we looked at end. So we gave it one number to remember: how long ago it last got closer to the exit. The two AIs with that number clear 90% of new rooms, and the three without it 89%. That's too close to call. For now it's enough to [[Dragon Jump AI Rules#✅ When it's stuck, let it gamble|let it gamble when it's stuck]].

There are other things it could remember, and we haven't tried those: how long it has been holding jump, how long it has been falling, and what it pressed just before.

## ✅ Seeing further

**Worked, and it's one of the biggest steps we've made.** The AI in the game sees 3 tiles in every direction, and most jumps land further away than that. In 326 recorded jumps, 77% of the landing spots were outside what it could see when the dragon took off.

So we let it see further, in three ways:

- **A bigger window:** 12 tiles ahead, 4 behind, and 6 up and down.
- **Feelers:** the small window, plus 16 straight lines that say how far away things are, up to 12 tiles.
- **Ground heights:** the small window, plus how high the ground and the ceiling are in each of the next 14 columns, and whether they hurt.

All three clear 83 to 86% of new rooms, against 77% with the small window alone. The big window was the best and the steadiest. The feelers had one bad training out of three. Using two of them at once didn't help, and an even bigger window (16 ahead, 9 up and down) did a little worse, 83%.

It only works together with [[Dragon Jump AI Inputs#✅ Always running the same way|always running the same way]].

Then we gave the best ones four times as much practice, and one more list: the small window with the feelers, the ground heights and the next eight steps of the way to the exit. That's 440 numbers, and it did best in the winding caves and with bounce pads. Over all rooms the good lists are within a point of each other now, at 88 to 89%. The list from the game got to 82%, so more practice alone doesn't fix it.

_Details: 1,345 inputs for the window, 361 with the feelers, 388 with the ground heights. In the game, all of them need about half as long to think as today's AI. The longer trainings had 30 million decisions, and rooms with bounce pads in the practice._

## ✅ Hiding the medal clock

**Worked, it's gone.** One of the numbers compares the run with the level's gold medal time. Levels that people build have no gold time, so there the AI gets a made-up 10 seconds. It also learned to jump by the clock instead of by what's in front of it: with a block right ahead, it jumps 10% of the time when the run has just started, and 29% when the run is old.

An AI without the clock does just as well, 86% of new rooms against 85% with it. There was one catch. The clock was also what made its second try different from the first, so without it, it needs [[Dragon Jump AI Rules#✅ When it's stuck, let it gamble|a bit of luck when it's stuck]].

_Details: the input is called `gold_ratio`._

## ✅ A shorter list

**Worked.** Of the 957 numbers the AI in the game gets, 376 never changed once while it was learning. So we cleaned up: no clock, no rotations and timers for every square, and one question for all the tiles that do the same thing. For each square the AI now gets six answers: is it solid, does it hurt, is it crumbling and how soon, is it a power-up, a bounce pad, or the exit.

With the same small window, that took it from 72% of new rooms to 77%, with a third of the numbers. That's a small step, and part of it may be luck. But it makes room for the big one, [[Dragon Jump AI Inputs#✅ Seeing further|seeing further]].

We had tried a list like this [[Dragon Jump AI Speed#✅ Trying inputs out on recordings|on recordings]] first, and there it was a little better too.

## ✅ Always running the same way

**Worked, and it costs nothing.** The dragon runs left 40% of the time, so the AI had to learn everything twice. Now we flip what it sees whenever the dragon runs left. To the AI, "ahead" is always on the same side, and everything it learns counts for both directions.

Without this, an AI with the big window clears 75% of new rooms instead of 86%. With the small window it hardly matters, 74% against 77%.

## 🟡 Where in the square the dragon is

**Made no difference we could measure.** The AI in the game knows which square the dragon is in, but not where in that square. At full speed the dragon crosses almost a whole square between two decisions, so at the edge of a pit "there's still room" and "jump now" can look exactly the same. It sounded important. But without it the AI clears 85% of new rooms, and with it 86%. We keep it anyway, it's only two numbers.

## 🟡 Whether it can still jump in the air

**Made no difference we could measure.** When the dragon runs off a ledge it gets one free jump in the air, and nothing on the old list says whether it still has it. With that one extra number the AI clears 86% of new rooms, and without it 85%.

---

[[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Randomness|2. Adding randomness]]
