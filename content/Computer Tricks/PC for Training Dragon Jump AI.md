---
tags:
  - computer-tricks
author: Giani & AI
status: worked
date: 2026-12-29
checked: 2026-11-19
draft: false
---

# What PC do you need to train Dragon Jump's AI

**In short:** a CPU with lots of cores and 32 GB of RAM. The graphics card barely matters.

## Why

Training Dragon Jump's AI runs many copies of the game at once. Each copy is its own Godot process stepping the physics, and Python holds the learner and its replay buffer. The network itself is small - two hidden layers of 512 neurons - so this is not a GPU job.

## What the numbers say

- **One core per game copy.** Each Godot process uses roughly one CPU core.
- **The laptop.** On a fanless MacBook Air M5 (10 cores: 4 performance + 6 efficiency, 32 GB), 8 game copies is the practical limit, and a training run takes 40 to 60 minutes.
- **More cores, not more GPU.** A 16-core/32-thread desktop (Ryzen 9 5900XT) fits 16 to 20 game copies. That should make a run roughly twice as fast, an estimate from core count rather than a measurement on that machine.
- **32 GB of RAM** covers 16 to 24 Godot processes plus Python and the replay buffer. 16 GB starts to choke.
- **The GPU is idle.** The DQN configs run with `device = "cpu"`, and a 24 GB card would not change training.

## More copies is not automatically a better model

More sessions buy speed, not quality by themselves. In one sweep, 16 copies per process gave the best throughput (about 820 steps per second) but worse deterministic times than 8 copies. Use the extra cores to run more experiments and sweeps, not blindly for the final training run.

## How to check your own machine

PLaiGROUND has two benchmark scripts: `tools/benchmark_env_throughput.py` measures pure environment speed, and `tools/benchmark_ppo_ab.py` compares full training runs. Run them on your box before buying anything.

## Where this comes from

Measured on the MacBook Air in October and November 2026 and on the upgraded desktop (5900XT, 32 GB DDR4-3200, verified 2026-11-19). The desktop's training speed-up is projected, not yet measured.
