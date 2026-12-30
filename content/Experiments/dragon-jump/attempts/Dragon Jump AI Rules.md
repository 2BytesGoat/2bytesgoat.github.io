---
title: 6. Rules and points
tags:
  - dragon-jump-experiments
  - written-with-ai
status: mixed
date: 2026-12-29
checked: 2026-12-30
draft: false
---

**In short:** when a try starts and ends, what earns points, how often the AI may press the button, and how we decide which version is the best. More than once we blamed the AI for something that was really a rule we got wrong.

## ✅ Letting it hold the button

**Worked, we use it.** The game only passed the AI's press on when it changed, so a held jump was dropped as soon as the dragon touched something. On level 1-4 you hang from the ceiling by holding jump, so that made it a lot harder than it is. Now the button is sent again with every decision. In the first round after the fix, 173 of the 384 [[Dragon Jump AI Exploration|explorers]] (the tiny AIs that look for a way through a level) finished, instead of 40.

Level 1-14 is the exception. The only good run we had there was made under the old rule, so it still uses that one.

_Details: `reassert_held_jump`, experiments [0037](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0037_neat_seeded_1_4_from_0035) and [0038](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0038_neat_seeded_1_4_stick)._

## ✅ Starting and ending a try

**We use it.** The game starts the run by itself, and hitting a spike ends the try. Running out of time costs as much as dying, so standing still is never the better choice.

## ✅ The same prize for every finish

**We use it.** Finishing is worth 500 points, plus up to 50 for beating the gold medal time. Dying or running out of time costs 100, and every second costs a few points once you're slower than gold. Before this, every run was compared with the AI's own best time, so the target kept moving.

_Details: [all the points, written out](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/reference/reward-contract.md)._

## ✅ No points for running in circles

**Fixed in the new training.** Every step towards the exit used to earn a few points. Over a long run with detours they added up to more than a clean run gets. On level 1-4, 17.6 seconds of going back and forth scored 629 points, and a clean run of 4.98 seconds scored 601.

In the [[Dragon Jump AI Randomness#✅ Random rooms|random rooms]] a step away from the exit costs exactly what a step towards it earns, so a circle is worth nothing.

_Details: [why the slow run won](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/audit/2026-10-29-reward-fitness-audit.md)._

## ❌ Deciding twice as often

**Didn't work.** The AI decides 15 times a second. On level 1-5 we tried 30, to get tighter jumps. The explorers did find faster runs, but the AI had learned everything at 15. Level 1-1 went from 1.57 to 2.93 seconds, 1-4 ran out of time, and on 1-5 it died. It could still work for an AI that decides 30 times a second from its very first day, nobody has tried that.

_Details: `action_repeat=2`, experiments [0081](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0081_neat_speed_1_5_from_0080), [0082](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0082_ddqn_expert_replay_1_5_lean_stick) and [0083](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0083_ddqn_anchor_1555_2frame)._

## ✅ Testing every saved version

**Worked, we use it.** Training saves a version every few thousand steps, and the last one is rarely the best. On level 1-6 the last one took 7.25 seconds and an earlier one 4.57. At first we missed it, because we had only tested a few of them.

_Details: experiment [0091](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0091_ddqn_expert_replay_1_6_lean_stick), and [the check that found it](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/docs/audit/2026-10-29-run-reliability.md)._

## ✅ Testing in 200 rooms instead of ten

**Worked, we use it.** A room is a tiny level we made only for testing. It fits on one screen, the dragon always starts on the left, the exit is on the right, and one to three things stand in the way:

```
#..............#.....#.........#
#..D..#........#.....#......E..#
################################
```

(D is the dragon and E is the exit. This one has a block and two taller walls.)

With ten rooms, our first AI looked better than the one that replaced it, 9 to 6. With 200 it wasn't that simple: [[Dragon Jump AI Fine-Tuning#🟡 Swapping the first copy for the second|better with one thing in the way, not with two or three]]. When there are only ten rooms, two or three lucky ones decide who wins.

The 200 rooms never change, no AI ever practises on them, and we checked that each one can be finished. This is how many they clear on the first try:

|                                  | Rooms cleared |
| -------------------------------- | ------------: |
| Pressing the button at random    |           118 |
| The AI in the game               |           137 |
| Our first AI                     |           140 |
| A simple script with fixed rules |           158 |

So on levels it doesn't know, our AI is only a bit better than luck. It also means these rooms are too easy, so we [[Dragon Jump AI Rules#✅ 100 harder rooms, where luck doesn't help|made harder ones]].

_Details: 100 rooms with one obstacle and 100 with two or three. Counted on December 30, 2026, on the way the dragon moves today._

## ✅ 100 harder rooms, where luck doesn't help

**Worked, we use it.** In those 200 rooms luck gets through more than half. So a program built 1,000 new ones out of the pieces our levels are made of: long runs over spikes and pits, floors stacked on top of each other, platforms over spikes, and shafts to climb. Then it pressed the button at random in every room, for up to six minutes each. We kept 100 rooms where that worked in fewer than 1 of 30 tries. This is one of them:

```
######################################
#............#######....####.........#
#............^^^^^^^....####.........#
#.......................^^^^.........#
#....................................#
#....................................#
#..................................E.#
#...##################################
#....................................#
#....................................#
#....................................#
#....................................#
#....................................#
#..................................D.#
############oo..ooo###.....###########
############^^^^^^^###^^^^^###########
######################################
```

(D is the dragon, E is the exit, ^ is a spike, and o is a block that crumbles when you stand on it.)

|                                                                                     | Cleared on the first try |
| ----------------------------------------------------------------------------------- | -----------------------: |
| Our first AI                                                                        |                 0 of 100 |
| The AI in the game                                                                  |                 2 of 100 |
| Pressing the button at random                                                       |                 4 of 100 |
| A simple script with fixed rules                                                    |                14 of 100 |
| [[Dragon Jump AI Randomness#✅ Random rooms\|An AI that practised in random rooms]] |            **95 of 100** |

How do we know a room can be finished? We built a player with a memory. When it dies, it goes back to a spot it reached before and tries something else from there. It finished all 100. Of the 1,000 rooms, only six are left that nobody got through: not luck, not the player with the memory, not our best AI. They're all shafts with spikes close together on one wall. We keep them too, because a program that makes levels has to learn what an impossible one looks like.

_Details: 25 rooms of each of the four kinds, half of them mirrored. The numbers for random presses are the average of three rounds. December 30, 2026._

## ✅ When it's stuck, let it gamble

**Worked, we use it.** The AI used to press the button it liked best, every time. That goes wrong when it's stuck. Nothing it sees changes, so it runs in the same circle until the time is up, or it dies in the same spot again and again. Now, after a death or after five seconds without getting any closer to the exit, it gambles. If it's 70% sure about jumping, it still does the other thing 3 times out of 10.

With that, one AI finished 195 of the 200 easy rooms within the time limit instead of 181, and 96 of the 100 hard ones instead of 89.

_Details: it samples from the policy instead of taking the most likely action._

## ✅ Counting properly

**Worked, we use it.** Three mistakes that made our results look better or worse than they were:

- we tested with 100 dragons from the same start, but the AI always does the same thing from the same place, so "100 out of 100" was one run counted a hundred times. Now it runs once from the normal start, and once from every other spot
- dying was also counted as running out of time, so we couldn't tell a crash from a slow run
- two starting spots were in places where the dragon can't stand, and the game quietly moved it somewhere else. Now the training stops with an error

## Changing how the dragon moves

**A warning more than an attempt.** On December 19 we changed the dragon's movement. The AI itself didn't change, and it went from finishing all 16 levels to 6, one of them only after dying once. (In the ten small rooms it had never seen, it went up from six to eight.) Every recorded run and every specialist belongs to the old movement. So the movement has to be final before we train again, or we'll do it all twice.

---

[[Dragon Jump AI Fine-Tuning|5. Fine-tuning]] · [[Experiments/dragon-jump/attempts/index|All attempts]] · Next: [[Dragon Jump AI Speed|7. Training speed]]
