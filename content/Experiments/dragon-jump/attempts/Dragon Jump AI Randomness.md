---
title: 2. Adding randomness
tags:
  - dragon-jump-experiments
author: Giani & AI
status: mixed
date: 2026-12-29
checked: 2026-12-29
draft: false
---

**In short:** an AI that always starts from the same spot learns one run by heart. If it lands one tile off, it's lost. So we mix things up: where it starts, which buttons it presses, and - not yet - the levels themselves.

## ✅ Starting from the middle of a level

**Worked, we use it.** The good runs we found while [[Dragon Jump AI Exploration|exploring]] pass through a lot of spots, so we save those and let the AI start there. The first version only put the dragon on the tile and set the clock back to zero, so starting next to the exit looked like a record run and earned extra points. Now we save the whole moment: where it is, the clock, the power-ups it holds, and which blocks have already vanished.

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

## 💡 Flipping the levels

**Not tried yet.** Mirror the 16 levels left to right and you have 32. There may be an easier way to get the same thing: [[Dragon Jump AI Inputs#💡 Always running the same way|flip what the AI sees]] whenever the dragon runs left.

## 💡 Random rooms

**Not tried yet, and it's the plan for the next round.** A program builds small rooms that can always be finished, a new one every time, so there's nothing to learn by heart. We also keep a set of test rooms the AI never practises on, and pick the AI that finishes the most of those.

There are two good reasons to think it will help. On a level it has never seen, an AI trained on our 16 levels [[Hiding the Level From the AI|does just as well without seeing the level]]. And its recordings don't have a single moment where the dragon runs along the ground towards a spike, so it never learned what to do there.

There was a first try at a level generator in August. It made big levels for people to look at and it didn't work too well. A practice room is easier: it's small, and it only has to be possible to finish.

## 💡 Rolling different dice inside the game

**Not tried yet.** Every practice game has its own random numbers, and we don't know if they change anything. The first step is to run the same AI with different ones and see if its times move. If they don't, there's nothing to gain here.

_Details: environment seeds._

---

[[Dragon Jump AI Inputs|1. What the AI sees]] · [[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Exploration|3. Exploration]]
