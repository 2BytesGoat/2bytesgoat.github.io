---
title: 5. Fine-tuning
tags:
  - dragon-jump-experiments
author: Giani & AI
status: mixed
date: 2026-12-29
checked: 2026-12-29
draft: false
---

**In short:** the game ships with one AI, so all the [[Dragon Jump AI Training|specialists]] have to become one. We record them playing and teach a single AI to press the same button in the same situation. Then we repair what it got wrong. The copying works well. The repairs are the hard part, because fixing one thing tends to break another.

## Making the copy

### 🔁 The first copy, from PPO players

**Worked, then replaced.** In October we had one AI for each of the 16 levels, trained with [[Dragon Jump AI Training#PPO|PPO]]. We recorded 263,519 moments of them playing and trained one small AI to do the same. With extra help on the levels it got wrong, it finished all 16, in 78.6 seconds added up.

But when something new was in its way, it got stuck. It also couldn't see the path: it knew in which direction the exit was and how far, but not which way to go next. So the next copy got a longer list of things to look at.

_Details: distillation, [the first AI that finished every level](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/reference/deployed-model-58.md)._

### ✅ The second copy, from the specialists

**Worked, this is the AI in the game.** 216 runs, 29,081 moments. On runs it had never seen, it pressed the right button 97.7% of the time. It finished all 16 levels, 12 of them as fast as the player it learned from. Compared to the first copy it's a lot faster on levels 1-1 and 1-7, but slower on ten of the others, so all 16 take it 80.3 seconds.

It took a few tries to get there. The first try finished only 8 levels. Making every level count the same, no matter how many recordings it had, took a later one from 10 levels to 13. Better recordings, counting level 1-11 double and some [[Dragon Jump AI Randomness#🟡 Same training, different luck|luck]] did the rest.

_Details: distillation, experiment [0130](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0130_distill_campaign_student)._

### 🟡 Swapping the first copy for the second

**Half worked.** At the end of October the second copy went into the game, because the first one got stuck on new things. The second one sees more, it [[Dragon Jump AI Inputs#🔁 188 numbers: only what changes a decision|knows which way the path goes]], and it did fix what we had noticed. Put a block just after the start of level 1-1 or 1-2, and the first copy gets stuck four times out of ten. The second one never does.

We only compared them properly in December, in 200 [[Dragon Jump AI Rules#✅ Testing in 200 rooms instead of ten|small rooms]]: tiny levels we made for the test, which neither had ever seen. This is how many they cleared on the first try:

|                                     | Pressing at random | First copy | Second copy |
| ----------------------------------- | -----------------: | ---------: | ----------: |
| 100 rooms with one thing in the way |                 67 |         89 |          66 |
| 100 rooms with two or three         |                 43 |         49 |          57 |

So the second copy does a little better when there's more going on, but it trips over simple things. With a single block in the room, the first copy got past it in all 20 spots we tried. The second one managed nine.

Pressing the button at random shows what these numbers are worth. In the simple rooms the second copy is no better than luck, and in the busy ones the first copy is only a little better.

The second copy can also recover from a mistake. When the first copy dies, nothing on its list is different the next time, so it does exactly the same thing and dies again. It never cleared a room after dying. The second copy has a clock on its list, so every try looks a little different to it, and it cleared 42 rooms after dying at least once.

What we take from this: more to look at didn't teach it to play rooms it doesn't know. Both copies only ever practised on the same 16 levels, and that's what [[Dragon Jump AI Randomness#💡 Random rooms|the next round]] changes. They also learned from different teachers, so we can't say how much of the difference comes from the longer list.

_Details: tested on December 29, 2026, on the movement both were trained on. The things in the way are a block, a two-block wall, one spike, two spikes or a spiked pit. On today's movement it's 89 against 70, and 51 against 67. With one block added after the start of 15 levels they both know (101 versions), it's 70 against 80._

### ❌ Mixing two copies

**Didn't work.** When one copy is good at some levels and another one at others, you can average the two and hope to get the best of both. We tried 13 mixes. Each of them failed at least one of the levels we checked.

_Details: weight averaging, also called model soups, October 2026._

## Repairing the copy

### ✅ Asking the specialist on the spot

**Worked, we use it.** On level 1-3 the copy took 5.23 seconds instead of 3.27. It pressed the same button as its teacher 94% of the time, but a few wrong presses took it to places the teacher had never been, and there the recordings were no help. So we let the copy play, asked the teacher at every moment what it would do, and trained on those 698 answers.

Level 1-3 went back to 3.27 seconds and 1-14 got faster too. The one side effect: level 1-8 went from 4.50 to 4.98.

_Details: DAgger, experiment [0134](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0134_dagger_1_3_student_repair)._

### ❌ Repairing several levels at once

**Didn't work.** We tried to fix 1-3, 1-12 and 1-14 together. Level 1-3 got better, but then 1-14 ran out of time and 1-16 broke. Counting 1-8 for more didn't bring it back, and neither did adjusting only the last part of the network. All 16 levels share one brain, so when you pull on one, the others move.

_Details: the follow-ups at the end of experiment [0134](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0134_dagger_1_3_student_repair)._

### ❌ Letting the copy practise on its own

**Didn't work.** We tried it three times on level 1-14. The best one finished in 7.45 seconds at one point, and couldn't finish anymore 10,000 steps later. The last one started from a copy that finished in 8.18 seconds, and lost it right away.

The copy only learned which button to press. The practice reads the same numbers as "how many points will this get me", and that's a different question.

_Details: DDQN started from the student, experiments [0131](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0131_ddqn_1_14_student_warmstart), [0132](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0132_ddqn_1_14_student_warmstart_legacy) and [0133](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0133_ddqn_1_14_student_canonical_nudge)._

## Repairing the specialists

### 🟡 Fixing one starting spot at a time

**Half worked.** The level 1-8 specialist finished from 39 of 40 spots and was a hair too slow. It took five repairs to get to 40 out of 40 at the right speed. One of them went after a single spot and left seven failing. What worked in the end was a very gentle one: 500 steps, with tiny adjustments.

On level 1-10 the same kind of repair made the AI faster, 4.70 seconds instead of 5.37, but it then finished from 20 spots instead of 22. We kept the slower one.

_Details: experiments [0109](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0109_ddqn_1_8_canonical_repair), [0112](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0112_ddqn_1_8_canonical_route), [0114](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0114_ddqn_1_8_start_repair), [0116](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0116_ddqn_1_8_last_start_repair), [0118](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0118_ddqn_1_8_canonical_nudge) and [0129](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0129_ddqn_1_10_start_repair)._

### 🟡 Reminding it of an old level

**Half worked.** A short extra practice on level 1-1 fixed a starting spot that had become slow, from 4.65 to 3.43 seconds. With 20,000 steps more, level 1-2 got worse. Later we tried it with five levels in one AI: 1-2 and 1-3 came back, 1-4 didn't, and 1-5 got slower.

_Details: retention runs, experiments [0067](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0067_ddqn_fresh_1_1_retention_lean_stick) and [0088](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0088_ddqn_retention_1_5_4frame)._

### ❌ Learning from a lucky run

**Didn't work.** For level 1-6 we had a 4.07-second run to learn from, much faster than the 4.50 we were used to. The AI trained on it got worse, 6.38 seconds instead of 4.68. When we played that run again, the dragon died: it had been a fluke. Now a run only counts as an example if it plays back the same way.

_Details: experiments [0095](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0095_ddqn_1_6_retrain_1680) and [0097](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0097_ddqn_1_6_feasible_starts)._

### ❌ Just practising longer

**Didn't work.** 200,000 more steps on level 1-10 made it 0.07 seconds faster, and it lost up to three of its 22 spots. The same happened with PPO on level 1-1: after a million steps it was as fast as after half a million, and a bit slower from the other spots.

_Details: experiments [0128](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0128_ddqn_1_10_feasible_starts_continue) and [0005](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0005_ppo_clean_start_1_1_resume_1m)._

---

[[Dragon Jump AI Training|4. Training]] · [[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Rules|6. Rules and points]]
