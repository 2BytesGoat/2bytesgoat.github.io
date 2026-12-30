---
title: 2. Adding randomness
tags:
  - dragon-jump-experiments
  - written-with-ai
status: mixed
date: 2026-12-29
checked: 2026-12-30
draft: false
---

**In short:** an AI that always starts from the same spot learns one run by heart. If it lands one tile off, it's lost. So we mix things up: where it starts, which buttons it presses, and - what helped the most - the levels themselves.

## ✅ Starting from the middle of a level

**Worked, we use it.** The good runs we found while [[Dragon Jump AI Exploration|exploring]] pass through a lot of spots, so we save those and let the AI start there. The first version only put the dragon on the tile and set the clock back to zero, so starting next to the exit looked like a record run and earned extra points. Now we save the whole moment: where it is, the clock, the power-ups it holds, and which blocks have already vanished.

The newest AI doesn't need this. It always starts where the room starts, and it gets its variety from [[Dragon Jump AI Randomness#✅ Random rooms|a different room every time]]. If long levels stay hard for it, we can bring this back.

_Details: the clean-start reset, and [the problem with the clock](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/audit/2026-10-28-start-pool-clock-bias.md)._

## ✅ Taking the spots from real runs

**Worked, we use it.** Every place where a clean run touches the ground becomes a starting spot, and we keep a few aside as a test. There's a catch: many of the test spots also lie on runs the AI did practise. So passing the test means "it can recover from an odd spot". It doesn't mean "it can play a level it has never seen".

_Details: start pools, experiments [0000](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0000_neat_clean_450), [0014](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0014_neat_transfer_1_2) and [0097](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0097_ddqn_1_6_feasible_starts)._

## ✅ Half normal start, half other spots

**Worked, we use it.** In the first mix, 70% of the tries began at the normal start. For the [[Dragon Jump AI Training#🟡 A specialist for every level|specialists]], the AIs that practise a single level, we went to half and half. On level 1-6 that took the AI from finishing 11 of 32 spots to all 32 (with one small repair at the end), and it only got a little slower, from 4.57 to 4.60 seconds.

_Details: experiments [0001](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0001_ppo_clean_start_1_1), [0097](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0097_ddqn_1_6_feasible_starts) and [0099](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0099_ddqn_1_6_start_repair)._

## 🟡 Only the normal start

**Half worked.** This teaches the AI one run and nothing else. The level 1-6 AI was fine from the normal start, and died from 20 of the 32 other spots. We only use it for level 1-9, where there's just one way through.

_Details: experiments [0091](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0091_ddqn_expert_replay_1_6_lean_stick) and [0122](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0122_ddqn_1_9_single_route)._

## ❌ Practising the hard spots a bit more

**Didn't work.** On level 1-1 there were four spots the AI always failed from. We gave them 5% of the practice, and it kept failing from all of them. The next one explains why.

_Details: focus starts, October 2026._

## 🔁 Pressing jump for it at the start

**Worked, then replaced.** A run only began when the AI pressed jump for the first time, and from those four spots it never did. It just stood there until the time ran out. When we pressed jump once for it, it finished from all of them. Now the game starts the run by itself, so we don't need this anymore.

_Details: the start-jump reset, October 2026._

## ✅ Random button presses

**Worked, we use it.** In the beginning every press is random, and that goes down to 2 in 100 by the middle of the training. It's how the AI stumbles on moves it would never pick by itself.

_Details: epsilon-greedy exploration, experiments [0012](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0012_dqn_clean_start_1_1_8x1_1m) and [0058](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0058_ddqn_fresh_1_1_lean_stick)._

## 🟡 Same training, different luck

**Half worked.** Training has luck in it: the same recipe with different random numbers gives you a different AI. When level 1-11 got stuck, we started over three times, and it stayed at 8.25 seconds. But the AI that's in the game is there because of this. We made it three times the same way, and only the third one finished all 16 levels.

_Details: random seeds, experiment [0130](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0130_distill_campaign_student)._

## ✅ Flipping the levels

**Worked, we use it.** Mirror a level left to right and you get a second one for free. We do it in two ways: half of the random rooms are mirrored, and the AI [[Dragon Jump AI Inputs#✅ Always running the same way|sees everything as if the dragon always ran to the right]]. We only measured the second one. Without it, the AI clears 75% of new rooms instead of 86%.

## ✅ Random rooms

**Worked, and better than we hoped.** We used to train an AI on our 16 levels, and it [[Hiding the Level From the AI|learned them by heart]]. So we turned it around. A program builds small rooms out of the same pieces our levels are made of, and the AI gets a new one for every single try. There's nothing to remember, so it has to learn to look. It starts from zero, with no recorded runs and no specialists to copy.

Then it plays levels and rooms it has never practised on, one try each:

|                                        | The AI in the game | Practised in random rooms |
| -------------------------------------- | -----------------: | ------------------------: |
| 200 easy rooms                         |                137 |                       196 |
| 100 rooms where luck doesn't help      |                  2 |                        95 |
| Our 16 levels                          |                  5 |                        14 |
| Our 16 levels, one minute with retries |                  7 |                        15 |

The last two rows are our favourite. The AI in the game practised on exactly those 16 levels (before we [[Dragon Jump AI Rules#Changing how the dragon moves|changed how the dragon moves]]), and the new one had never seen them.

It takes an hour to train. After the first 12 minutes it already gets through most of the hard rooms.

One thing we learned on the way: when the AI fails at something, first check if it has ever practised it. The first ones almost never finished our last two levels, and those need bounce pads. It turned out that only 1 in 9 of our random rooms had a pad, and you hardly ever needed it. So we added hills and caves where a normal jump is too short. The first ones cleared about 65% of rooms like that, this one clears 84%.

It isn't perfect. In winding caves it sometimes runs in the same circle until the time is up, and level 1-16, which is full of bounce pads, still beats it.

For the game itself, we let another one practise on our 16 levels as well, a fifth of the time. It finishes all 16 on the first try, 14 of them in gold time, and it still clears 95 of the 100 hard rooms.

_Details: PPO from scratch, 30 million decisions, an hour on a desktop with seven other trainings next to it. Two more AIs trained the same way, with other luck, finish 13 and 12 levels on the first try. The one that also knows the levels had twice the practice. The rooms are the four kinds from the test, winding caves, caves with bounce pads, and hills. Practice rooms and test rooms never mix, not even as mirror images. December 30, 2026._

## 💡 Rolling different dice inside the game

**Not tried yet.** Every practice game has its own random numbers, and we don't know if they change anything. The first step is to run the same AI with different ones and see if its times move. If they don't, there's nothing to gain here.

_Details: environment seeds._

---

[[Dragon Jump AI Inputs|1. What the AI sees]] · [[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Exploration|3. Exploration]]
