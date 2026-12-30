---
title: 4. Training
tags:
  - dragon-jump-experiments
  - written-with-ai
status: mixed
date: 2026-12-29
checked: 2026-12-30
draft: false
---

**In short:** the [[Dragon Jump AI Exploration|explorers]] show that a level can be finished. Now a bigger AI practises it thousands of times. It gets points for finishing and for being fast, loses points for dying, and adjusts itself a little after every batch of tries.

We used two ways of doing that. **PPO** plays for a while, learns from what just happened and throws it away. **DQN** keeps a memory of the last few hundred thousand moments and keeps learning from them. On level 1-1, the only one where we compared them properly, DQN was faster.

A "step" on this page is one decision. The AI makes 15 of them a second, so a million steps is about 18 hours of play. The computer gets through that a lot faster.

## PPO

### ✅ PPO on random rooms

**Worked, and it's how we want to train the next AI.** One AI starts from zero and practises in [[Dragon Jump AI Randomness#✅ Random rooms|random rooms]] instead of levels. While it learns, a second AI judges how well it's doing. The judge may see everything, even things the player can't, like how far the exit still is. It's only there for the training, the game never needs it.

There's no exploring first, no specialists, and no repairs afterwards. After an hour it clears 95 of the 100 hard test rooms. If the dragon's movement changes again, we start the training again and wait an hour. The last AI took 134 experiments.

_Details: a privileged critic, 30 million decisions, two layers of 512 neurons. One with layers half that size, and a quarter of the weights of the AI in the game, did just as well._

### 🟡 PPO on level 1-1

**Worked, but DQN was faster.** It ran level 1-1 in 2.15 seconds and finished from every starting spot. It was shaky, though. One AI that was fine after 400,000 steps kept jumping into a wall after 575,000, until the time ran out. Letting it play longer before each adjustment made it steady, but no faster.

It wasn't a dead end. The same method works a lot better [[Dragon Jump AI Training#✅ PPO on random rooms|on random rooms]].

_Details: experiments [0001](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0001_ppo_clean_start_1_1), [0002](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0002_ppo_clean_start_1_1_horizon_1m), [0004](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0004_ppo_clean_start_1_1_fresh), [0006](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0006_ppo_clean_start_1_1_stability_sweep) and [0007](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0007_ppo_clean_start_1_1_stability_100k), and [why it kept hitting the wall](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/audit/2026-10-28-ppo-timeout-root-cause.md)._

### 🟡 Paying more for speed

**Half worked.** On some of the slow levels it helped a lot. When we paid for the time and not only for finishing, level 1-8 went from 5.43 to 3.22 seconds and 1-11 from 9.53 to 8.25.

On level 1-1 it didn't. While practising, the AI sometimes ran it in 1.63 seconds, but it always went back to its usual 2.15. We tried a bonus for beating the gold medal, then a bonus that grows the faster you are, then the same with 64 dragons instead of 8. The fast run came up about once in 3,000 tries, and that's too rare to become a habit.

_Details: the time reward (October 2026), experiments [0008](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0008_ppo_time_trial_1_1_225k_100k), [0009](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0009_ppo_time_trial_continuous_1_1_225k_100k) and [0010](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0010_ppo_time_trial_continuous_8x8_225k_100k)._

### ❌ Chasing the fastest run from zero

**Didn't work.** We wanted an AI that starts knowing nothing and gets level 1-1 under 1.75 seconds. After 2.4 million steps the best version took 2.13, and the last one couldn't finish anymore. So it learned to finish the level, but it never found the fast way through.

It can be done from zero, though. DQN got there later, in 1.57 seconds, with [[Dragon Jump AI Randomness#✅ Starting from the middle of a level|starting spots from the explorers]] to help it.

_Details: PPO with 64 dragons and the 754-number list (October 2026), and DQN in experiment [0058](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0058_ddqn_fresh_1_1_lean_stick)._

## DQN

### ❌ DQN, first try

**Didn't work.** 64 dragons filled its memory quickly, but the AI only adjusted itself about 3,900 times in a million steps. It never learned to finish level 1-1 from the normal start.

_Details: experiment [0003](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0003_dqn_clean_start_1_1)._

### ✅ DQN, learning more often

**Worked, we use it.** The same million steps, but with about 123,000 adjustments. It also had a bigger memory, learned from three steps at a time instead of one, and kept pressing random buttons for longer. It ran level 1-1 in 1.87 seconds, and in 1.62 after we let it go on to 1.85 million steps.

The improvement came late. For the first 100,000 extra steps nothing changed at all, so it's easy to stop too early.

_Details: update-to-data ratio and 3-step returns, experiments [0012](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0012_dqn_clean_start_1_1_8x1_1m) and [0013](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0013_dqn_clean_start_1_1_8x1_buffer_finetune)._

### ✅ A second opinion on every guess

**Worked, we use it.** DQN tends to be too sure of its own guesses, so we let a second copy of the AI check them. Level 1-2 went from 3.78 to 2.97 seconds, and the AI stopped fidgeting with the button: it switched 10 times in a run instead of 17.

_Details: Double DQN, experiment [0018](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0018_dqn_multilevel_1_1_1_2_ddqn_300k)._

### 💡 DQN on random rooms

**Not tried yet.** DQN beat PPO on level 1-1, so it deserves another chance now that we train in [[Dragon Jump AI Randomness#✅ Random rooms|random rooms]]. We don't know if it would win there. On 1-1 it was about being fast on a level it knew, and now it's about finishing rooms it has never seen. DQN is also at its best when tries are expensive, because it learns more from each one, and in our gym they're cheap.

A fair test: the same inputs, three AIs each, and the same time on the same PC.

### 🟡 One AI, level after level

**Half worked.** The AI that knew level 1-1 could finish 1-2 right away, just slowly, in 9.12 seconds. Practising both brought that down to 2.97. Then every new level took something from the old ones. Learning 1-3 slowed 1-2 down to 3.87 seconds. Learning 1-4 took four failed tries before [[Dragon Jump AI Training#✅ Showing it good runs while it practises|good runs]] fixed it. Learning 1-5 cost it 1-4 completely.

So one AI holds the first four levels, and from there on every level got its own.

_Details: experiments [0015](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0015_dqn_zero_shot_1_2), [0016](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0016_dqn_multilevel_1_1_1_2_transfer), [0025](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0025_dqn_multilevel_1_1_1_2_1_3_ddqn_300k), [0063](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0063_ddqn_fresh_1_1_1_2_1_3_lean_stick), [0068](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0068_ddqn_fresh_1_4_lean_stick), [0085](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0085_ddqn_expert_replay_1_5_4frame) and [0088](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0088_ddqn_retention_1_5_4frame)._

### 🔁 A box of old memories

**Worked, then we didn't need it.** To stop the forgetting, we kept 200,000 moments from the old levels that never get thrown away: mostly rare spots, and moments that went better than expected. A quarter of every practice batch came from that box. It brought level 1-2 back from 3.87 to 2.97 seconds while the AI learned 1-3.

We stopped using it when every level got its own AI. For one AI on many levels it could be useful again.

_Details: protected replay, experiments [0030](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0030_ddqn_anchor_1_1_1_2) and [0031](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0031_ddqn_protected_1_1_1_2_1_3)._

### ✅ Showing it good runs while it practises

**Worked, we use it.** On level 1-4 the AI hadn't finished once in 310 tries from the normal start, so it had nothing good to learn from. We put 21 of the explorers' runs into its memory, and marked it down whenever it liked another button better than the one they pressed. After 25,000 steps it finished 1-4 from every spot we had. (The versions saved after that were worse again, so [[Dragon Jump AI Rules#✅ Testing every saved version|test them all]].)

On level 1-5 it even got faster than the runs it was shown, 3.17 seconds against 4.68.

_Details: expert replay with a margin loss, experiments [0068](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0068_ddqn_fresh_1_4_lean_stick), [0073](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0073_ddqn_expert_replay_1_4_lean_stick) and [0085](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0085_ddqn_expert_replay_1_5_4frame)._

### 🟡 A specialist for every level

**Worked, but it's a lot of work.** From level 1-5 on, every level got its own AI. It starts from the AI of the level before and is free to forget everything else. The results are good, they're in the table below.

The price is that every level waits for the one before it, and needs its own exploring, testing and repairs. And all of it is tied to how the dragon moved in October, so after the [[Dragon Jump AI Rules#Changing how the dragon moves|December change]] we'd have to do it all again. Levels 1-11 to 1-16 never got one of these, they have older PPO players.

_Details: experiments [0085](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0085_ddqn_expert_replay_1_5_4frame), [0099](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0099_ddqn_1_6_start_repair), [0103](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0103_ddqn_1_7_feasible_starts), [0118](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0118_ddqn_1_8_canonical_nudge), [0122](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0122_ddqn_1_9_single_route) and [0126](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0126_ddqn_1_10_feasible_starts)._

### 🟡 Learning one single run

**Worked for one level.** Level 1-9 has one way through, so we showed the AI one run, the fastest we had, 2.95 seconds. It learned it exactly. Of the other eight levels it can only finish two.

_Details: experiment [0122](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0122_ddqn_1_9_single_route)._

## How the specialists did

Times are from the normal start, and the gold medals are the ones from October. Every specialist beat gold except the last one.

| Level | Gold medal | First AI | Specialist | Finishes from    |
| ----- | ---------: | -------: | ---------: | ---------------- |
| 1-1   |     2.87 s |   2.33 s |     1.57 s | every spot       |
| 1-2   |     3.67 s |   3.02 s |     3.15 s | every spot       |
| 1-3   |     3.85 s |   3.23 s |     3.27 s | every spot       |
| 1-4   |     5.23 s |   4.25 s |     4.47 s | every spot       |
| 1-5   |     3.64 s |   2.97 s |     3.17 s | the normal start |
| 1-6   |     4.63 s |   5.05 s |     4.60 s | all 32 spots     |
| 1-7   |     6.22 s |   7.62 s |     5.23 s | all 10 spots     |
| 1-8   |     5.27 s |   3.22 s |     4.47 s | all 40 spots     |
| 1-9   |     3.46 s |   2.90 s |     2.95 s | the normal start |
| 1-10  |     3.79 s |   4.47 s |     5.37 s | 22 of 25 spots   |

Levels 1-1 to 1-4 are one specialist, the rest have one each.

The _first AI_ is the older one, [[Dragon Jump AI Fine-Tuning#🔁 The first copy, from PPO players|copied from PPO players]]. From the normal start it's faster on seven of these ten levels. On these levels we only ever tested it from there, so we don't know how it does from other spots. We did compare the two AIs [[Dragon Jump AI Fine-Tuning#🟡 Swapping the first copy for the second|in rooms they had never seen]].

---

[[Dragon Jump AI Exploration|3. Exploration]] · [[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Fine-Tuning|5. Fine-tuning]]
