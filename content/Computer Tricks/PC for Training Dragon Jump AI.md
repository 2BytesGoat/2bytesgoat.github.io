---
tags:
  - computer-tricks
author: Giani & AI
status: worked
date: 2026-12-29
checked: 2026-12-30
draft: false
---

# What PC do you need to train Dragon Jump's AI

**In short:** a CPU with lots of cores to run the game, 32 GB of RAM, and an ordinary graphics card for the learning. We used to say the graphics card barely matters. Then we measured it.

## Why

Training has two halves. First, many copies of the game play at once, without drawing anything. The game's movement only runs on the CPU, so a graphics card can't help there. Then the AI learns from what happened, and that's the kind of maths a graphics card is good at. In our runs, the learning takes about two thirds of the time.

## What the numbers say

- **One core per game copy.** Each copy is its own Godot process and uses about 80% of one CPU core.
- **The laptop.** On a fanless MacBook Air M5 (10 cores: 4 performance + 6 efficiency, 32 GB), 8 game copies is the practical limit, and a run of our old training takes 40 to 60 minutes.
- **The desktop.** A 16-core desktop (Ryzen 9 5900XT) plays our 200 test rooms in 37 seconds, and the MacBook needs 160. 16 copies at once is enough: 24 or 32 are barely faster.
- **32 GB of RAM** covers 16 to 24 Godot processes plus Python and the AI's memory of past moves. 16 GB starts to choke.
- **The graphics card.** This is how many learning steps a second each part of that desktop does, with our network (two layers of 512 neurons):

|                      | Steps a second |
| -------------------- | -------------: |
| CPU (Ryzen 9 5900XT) |            162 |
| RTX 2060 Super       |            507 |
| RTX 4060 Ti          |            705 |

With a network four times as wide, the 4060 Ti is 13 times faster than the CPU. And with two cards you can train two AIs at once, one on each.

## A whole training run

In December we built [[Dragon Jump AI Speed#✅ A gym just for rooms|a new training]] that does all the learning on the graphics card. Then we timed it with 8 million decisions, which is six days of play:

|                                          | Time for one AI | AIs at the same time |
| ---------------------------------------- | --------------: | -------------------: |
| Desktop, CPU for the game, GPUs to learn |    11 to 14 min |                    8 |
| MacBook Air M5, everything on the CPU    |    12 to 17 min |                    1 |

So the laptop isn't slow. The desktop's real advantage is that it does eight of these next to each other, and that's what you want when you're trying out ideas. What stops us from running more is the memory: every training takes about 3 GB, so 32 GB is full with eight.

## More copies is not automatically a better model

More sessions buy speed, not quality by themselves. In one sweep, 16 copies per process gave the best throughput (about 820 steps per second) but worse deterministic times than 8 copies. Use the extra cores to run more experiments and sweeps, not blindly for the final training run.

## How to check your own machine

PLaiGROUND has two benchmark scripts: `tools/benchmark_env_throughput.py` measures pure environment speed, and `tools/benchmark_ppo_ab.py` compares full training runs. Run them on your box before buying anything.

## Where this comes from

Measured on the MacBook Air in October and November 2026, and on the desktop (5900XT, 32 GB DDR4-3200) on December 30, 2026. The learning steps use 256 moments at a time, and eight games were running next to them, so the CPU would do a bit better on its own.
