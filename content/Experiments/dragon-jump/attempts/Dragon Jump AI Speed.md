---
title: 7. Training speed
tags:
  - dragon-jump-experiments
author: Giani & AI
status: mixed
date: 2026-12-29
checked: 2026-12-30
draft: false
---

**In short:** the faster we can train, the more ideas we can try in an evening. The practice itself is already quick. Most of the time goes into everything around it.

## Where the time goes

In October, getting from nothing to a finished specialist took between half an hour and two hours per level (levels 1-6 to 1-10). [[Dragon Jump AI Exploration|Exploring]] was 7 to 26 minutes of that, and 100,000 steps of practice took 2 to 5 minutes. The rest was testing every saved version, picking one, and repairing it. Level 1-8 alone needed 16 experiments.

Inside the practice, about a third of the time is the game and two thirds is the AI adjusting itself (we measured this with [[Dragon Jump AI Training#PPO|PPO]]).

So making the game faster wasn't going to help much anymore. Doing less exploring, testing and repairing would, and [[Dragon Jump AI Randomness#✅ Random rooms|one AI on random rooms]] needs none of it: from nothing to an AI that plays levels it has never seen takes an hour.

The fastest the old training got was about 4,160 steps a second, on level 1-1. The [[Dragon Jump AI Speed#✅ A gym just for rooms|new one]] makes about 80,000, for eight AIs at once.

## What made it faster

### ✅ A gym just for rooms

**Worked, we use it.** In the old training the game itself worked out everything the AI sees, for one level at a time. The new one only asks the game where the dragon is and what the crumbling blocks are doing. Everything else is worked out on the graphics card, for hundreds of rooms at once. That also means we can change [[Dragon Jump AI Inputs|what the AI sees]] without touching the game, and that's how we could try 28 lists in one night.

On our desktop eight AIs train next to each other and make about 80,000 decisions a second between them. One AI gets through 8 million decisions in about 12 minutes. That's six days of play.

It's only useful if it plays exactly like the game, so we checked. The AI from the game now ends all 300 test rooms the same way in both. The first time it was only 281. When a room was over the dragon went straight into the next one, and for one moment it still counted as standing on the old floor.

_Details: the PC has 16 cores and two graphics cards, an RTX 4060 Ti and an RTX 2060 Super. December 30, 2026._

### ✅ Many dragons in one game

**Worked, we use it.** We run eight games next to each other with eight dragons in each. Going from two to eight dragons per game cut a training run from 106 to 65 seconds, with the same result. More isn't better: a game with 100 dragons gets about half as much done as one with eight.

_Details: 8 processes x 8 agents, October and November 2026._

### ✅ One helper per game

**Worked, we use it.** Every game brings its own team of helpers (worker threads), and with eight games open they were standing in each other's way. With one helper per game, the same training took 25 seconds instead of 31.

_Details: Godot's `worker_pool/max_threads=1`, only while training._

### ✅ Keeping the game open

**Worked, we use it.** We used to start the game again for every round of exploring, and that costs about 20 seconds each time. Now the games stay open, and a round on level 1-1 takes about 6 seconds.

_Details: the persistent evaluator, October 2026._

### ✅ Not doing the same maths twice

**Worked, we use it.** For every batch, the [[Dragon Jump AI Training#🔁 A box of old memories|box of old memories]] calculated from scratch how likely each memory was to be picked, even though that never changes. Doing it only once made the training more than four times faster, from about 160 to 720 steps a second.

_Details: experiment [0031](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0031_ddqn_protected_1_1_1_2_1_3)._

### ✅ Trying inputs out on recordings

**Worked, we use it.** To find out if the AI needs something on [[Dragon Jump AI Inputs|its list]], you'd normally train a new AI in the game. But we have recordings that say what the AI saw at every moment and which button was pressed. So we take something off the list, train a small AI on the recordings, and check if it still presses the right button. We tried ten lists this way in ten minutes, without opening the game.

It only tells you what you can remove. The recordings don't have the new things we'd like to add, so they can't say if those would help. And it counts button presses, not finished levels, so the best list still has to prove itself in the game.

_Details: 29,081 recorded moments from experiment [0130](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0130_distill_campaign_student), small networks (128 x 128), December 30, 2026. What came out of it: [[Hiding the Level From the AI|we hid the level from our AI]]._

### 🔁 Smaller packages

**Worked, for a list we don't use anymore.** We packed the [[Dragon Jump AI Inputs#🔁 754 numbers fifteen questions about every square|754-number list]] more tightly before sending it to the AI. That made the game's part 7 to 14% faster.

_Details: packed multi-hot payloads, November 2026._

### 🟡 Physics on its own track

**Helped a little, and it's not switched on.** Letting the physics run next to everything else made training 6 to 7% faster.

_Details: Godot's `2d/run_on_separate_thread`, November 2026._

### ✅ Finding the right number of games

**Worked, and every computer is different.** A MacBook Air M5 is fastest with eight games at once: 29 seconds per round of exploring, against 41 with twelve. An older desktop (Ryzen 5 3600) liked twelve, with 15 seconds per round. On battery the laptop needs 42 seconds, so plug it in. More about this in [[PC for Training Dragon Jump AI]].

_Details: `tools/benchmark_neat.py` in PLaiGROUND measures it for you._

## What didn't

### ❌ Sending less information back

**No difference.** The same training took 67 seconds before and 68 after.

_Details: info wire format v2, October 2026._

### ❌ Switching off the effects

**No difference.** Without particles, sounds and animations the game alone got up to 29% faster. The whole training took 39.7 seconds either way.

_Details: `--training_no_cosmetics`, October 2026._

### ❌ Another physics engine

**Didn't work.** We tried two. Rapier was 4 to 5% slower and failed two of our tests. Box2D was about as fast as what we have, and crashed whenever a level closed.

_Details: Rapier 2D 0.36 and Box2D v3, November 2026._

### ❌ Writing our own physics

**Didn't work.** The levels are made of squares, so we wrote a simple version just for that. It was cheaper on the ground, more expensive in the air, and about the same overall. It also ignored things like vanishing blocks and pickups, and the AI finished 12 levels with it instead of 16.

_Details: a grid physics prototype, November 2026._

## ✅ Speeding up the learning part

**Worked, we use it.** Two thirds of a training run was the AI adjusting itself, and all of that ran on the processor. A graphics card does those adjustments [[PC for Training Dragon Jump AI|about four times faster]], so in the [[Dragon Jump AI Speed#✅ A gym just for rooms|new gym]] it does all of them.

---

[[Dragon Jump AI Rules|6. Rules and points]] · [[Experiments/dragon-jump/attempts/index|All attempts]]
