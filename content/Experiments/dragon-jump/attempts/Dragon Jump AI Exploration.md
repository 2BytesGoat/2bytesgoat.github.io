---
title: 3. Exploration
tags:
  - dragon-jump-experiments
  - written-with-ai
status: mixed
date: 2026-12-29
checked: 2026-12-29
draft: false
---

**In short:** before an AI can practise a level, somebody has to find a way through it. We let evolution do that. A few hundred tiny AIs play the level at once, the ones that do best are copied with small random changes, and the copies go again. One round takes about half a minute on a laptop.

What we keep is the runs they find. The best ones are _clean_: they go to the exit without wandering back and forth, so they're worth learning from.

_The method is called NEAT, short for NeuroEvolution of Augmenting Topologies._

## ✅ Evolving a way through level 1-1

**Worked, we use it.** 192 tiny AIs, 25 rounds, and 452 different clean runs. The best one took 1.67 seconds.

_Details: experiment [0000](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0000_neat_clean_450)._

## 🟡 Reusing the explorers on the next level

**Half worked.** You can take the explorers from one level and drop them into the next. When the new level asks for the same moves, it's very quick: from 1-1 to 1-2 took a minute, and from 1-5 to 1-6 a single round.

When it needs a new move, they're stuck. Level 1-3 is all about jumping off walls, and none of the 192 explorers that came from 1-2 ever got off the ground floor. On 1-4 you have to hang from the ceiling, and only 6 of 384 made it to the exit, all of them clumsily.

_Details: worked in [0014](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0014_neat_transfer_1_2), [0090](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0090_neat_transfer_1_6_from_1_5), [0105](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0105_neat_transfer_1_8_from_1_7) and [0125](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0125_neat_transfer_1_10_from_1_9), got stuck in [0020](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0020_neat_transfer_1_3_from_1_2) and [0035](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0035_neat_transfer_1_4_from_1_3)._

## 🟡 New explorers with wilder changes

**Half worked.** When the old explorers are stuck, you can start fresh and make the random changes bigger. On level 1-3 that found a first way to the exit after 30 rounds, and 53 clean runs after 70. The same recipe found nothing on level 1-4.

On 1-7 it made the best run faster, from 7.97 to 7.03 seconds. But none of its 902 runs was clean by our own rule, so for that level we accepted slightly messier ones.

_Details: high mutation, experiments [0021](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0021_neat_explore_1_3), [0022](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0022_neat_explore_1_3_long), [0036](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0036_neat_explore_1_4_high_mutation) and [0102](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0102_neat_clean_1_7_from_0101)._

## ✅ Breeding from the clumsy ones

**Worked, once we fixed two other things.** On level 1-4 we took the four clumsy runs that did reach the exit, and bred from those. The very first round had a run almost twice as fast, 5.92 seconds instead of 10.53. Then it slowly fell apart again, for two reasons: nobody protected the fast ones (see below), and the explorers [[Dragon Jump AI Rules#✅ Letting it hold the button|couldn't hold the jump button]].

With both fixed, 173 of 384 explorers finished in the first round, and we had our first ten clean runs on that level.

_Details: seeded populations, experiments [0037](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0037_neat_seeded_1_4_from_0035) and [0038](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0038_neat_seeded_1_4_stick)._

## ✅ Protecting the fast ones

**Worked, we use it.** Evolution copies whoever scores best, and slow, safe runs score well. So the fast explorers kept dying out, and after ten rounds there were none left. Now, every second round, we put the best runs of every kind back in: fast, average and slow. With that, all 384 explorers finished level 1-3, against 238 before.

Doing it only once at the start wasn't enough.

_Details: rebalancing, experiments [0023](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0023_neat_rebalanced_1_3_10gen), [0024](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0024_neat_frequent_rebalance_1_3) and [0046](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0046_neat_full_population_1_4)._

## 🟡 Taking points off for slow runs

**Half worked.** On level 1-5 a run of 7.12 seconds was scoring higher than one of 4.68, so the slow one got copied. Taking off 20 points for every second fixed the order. After that the best run went from 4.68 to 4.40 seconds on level 1-5, and from 4.55 to 4.50 on 1-6, and then it stopped improving.

So we keep the penalty, but a long search for speed isn't worth much, because the explorers don't have to find the best run. On level 1-5, [[Dragon Jump AI Training|training]] started from that same 4.68-second run and got down to 3.17. On six of the first ten levels the specialist ended up faster than anything the explorers had found.

_Details: time fitness, experiments [0081](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0081_neat_speed_1_5_from_0080), [0093](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0093_neat_speed_1_6_from_0090) and [0085](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0085_ddqn_expert_replay_1_5_4frame). The search on 1-5 also let the explorers decide twice as often._

---

[[Dragon Jump AI Randomness|2. Adding randomness]] · [[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Training|4. Training]]
