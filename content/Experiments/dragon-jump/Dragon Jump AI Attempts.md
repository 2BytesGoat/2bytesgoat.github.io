---
tags:
  - dragon-jump-experiments
author: Giani & AI
status: mixed
date: 2026-12-30
checked: 2026-12-30
draft: false
---

# Dragon Jump AI attempts

**In short:** every way we have tried to train the Dragon Jump AI so far, with a verdict on each. Read this before trying an idea again: the dead ends are here so we don't pay for them twice.

## Contents

1. **Inputs and input processing** - what the AI sees.
2. **Adding randomness to training** - what changes between runs: starts, mixes, noise.
3. **Exploration** (NEAT) - find clean routes and the start cells they pass through.
4. **Training** (PPO, DQN, DDQN) - teach a policy to finish the level from those starts.
5. **Fine-tuning** (distillation, DAgger, DDQN) - copy the experts into one student, repair a bad level, keep the old ones.
6. **Contract and timing** - reset, action and reward rules.
7. **Speed of training** - throughput work.

Sections 3-5 are the three steps, split by algorithm. The rest cut across all of them.

## Verdicts

- **Keep** - it worked; the AI uses it now.
- **Mixed** - worked in part, or only after a fix.
- **Skip** - tried and did not work. Don't retry without a new reason.
- **Superseded** - was replaced by a later attempt; kept for history.
- **Open** - not tried yet.

## At a glance

- **Keep:** NEAT route search, DDQN with a fixed update ratio, expert replay, one expert per level copied into one student, DAgger repair, mid-run starts from NEAT checkpoints, the clean-start and held-jump contracts, `lean_stick` 191 with one-hot 957, 8x8 topology, worker pool cap, threaded physics, packed payloads.
- **Skip:** PPO for 1-1, time-trial reward tweaks, plain lean DQN, single-model retention, lean 188, 794 inputs, grid encoders, `action_repeat=2`, focus cells at 5% start weight, warm-start DDQN from a student, Rapier, Box2D v3, info v2, no-cosmetics.
- **Mixed:** NEAT transfer after the first levels, high-mutation cleanup, feasible-start experts, single-route experts, multi-seed restarts.
- **Open:** temporal inputs, a wider view, dropping `gold_ratio`, mirroring, random rooms, env-seed variation, dropping the specialists, test rooms first.

## Terms

- **Canonical**: the level's normal start.
- **Coverage**: how many different starting cells the AI finishes from (the starts come from NEAT routes).
- **Clean route**: a NEAT finish with few revisits and backtracks. Strict-clean is the normal gate; near-clean is the fallback.
- **NEAT**: evolution of small networks, used here to find routes and start points.
- **PPO, DQN, DDQN**: three ways to train a network by playing. PPO is policy gradient; DQN learns the value of jumping or not from past runs; DDQN is the double-estimator fix.
- **Distillation**: train one network to copy the actions of several teachers.
- **DAgger**: let the student play, ask the teacher what it would have done, retrain on those spots.

## 1. Inputs and input processing

| Attempt | What happened | Verdict |
|---|---|---|
| 58-value legacy inputs | 49 tile IDs plus 9 values. The old `student_obs58_256` model still loads and is the committed fallback (16/16, 78.583 s sum). | **Superseded** |
| 754 multi-hot inputs | 7x7x15 grid plus a 19-value tail. PPO at 200k reached 1.6667 / 2.9667 / 5.2333 s on 1-1/1-2/1-3. | **Superseded** |
| 794 sensor inputs | The 754 input plus 20 head-ray distances and 20 hit flags. 1-1 2.1333 s, 1-2 3.0667 s; 1-3 not solved (0/1 canonical, 25/46 medium, 5/27 hard). A distilled 1-3 reached 3.9 s. A 15% grid-dropout canary made the rays matter, but the route was slower (2.40 vs 1.633 s). | **Skip** |
| Lean 188 | Raw state without the hold signals. 1-4 failed in two runs, e.g. 0/1 canonical, 1/11 train, 0/2 holdout (0048). | **Superseded** |
| `lean_stick` 191 | 188 plus ceiling, jump-held and stick-active flags. Unlocked 1-4 and the whole expert chain. | **Keep** |
| One-hot preprocessing | The raw 188/191 values go through a fitted one-hot step (188 to 954, 191 to 957) stored in the model metadata; the game applies it at inference. The shipped student uses 191 to 957. | **Keep** |
| Joint CNN on the 7x7 grid | Stopped at 200k after four 0/100 deterministic evals on 1-11. | **Skip** |
| Frozen autoencoder / semantic MAE inputs | A 64-d encoder plus a 64x64 head cleared 100/100 at step 0 (3.8667 s autoencoder, 3.75 s semantic MAE); a 50k PPO fine-tune tied 3.8667 and the 100k eval regressed to 0/100. Teacher-only, never loaded by the game. | **Skip** for now |
| 7x7 grid encoder diagnostic | Holdout 96.79% vs 96.89% flat, with 1-9/1-10/1-11 failures. | **Skip** |
| Temporal inputs (hold age, fall age, last action) | Not tried. The audit found the student holds jump too long and powerups are under-taught (1-2 deliberate cast examples per late level). | **Open** |
| A wider view | Not tried. The grid shows 3 tiles each way; a full jump covers about 8. | **Open** |
| Drop `gold_ratio` from the inputs | Not tried. Only campaign levels have a gold time; a custom level gets a stand-in. The reward can keep using it while the AI stops seeing it. | **Open** |

## 2. Adding randomness to training

Ways to show the AI more than the same canonical run: different starts, start mixes, noise and replay weighting.

| Attempt | What happened | Verdict |
|---|---|---|
| Mid-run starts (clean-start reset) | Reset from a grounded NEAT checkpoint: position, velocity, run clock, held powerups and dynamic world state. Replaced cell-only resets that zeroed the clock and inflated the time reward. | **Keep** |
| Start pools from NEAT routes | Every grounded cell a clean NEAT route passes through becomes a start. Routes are clustered (Jaccard 0.5) and whole clusters split train/holdout; state cells can still overlap between the splits (1-6 had 15 shared state keys). 1-1 had 12 train / 8 holdout states; 1-8 had 37 / 14 states from 26 strict routes. | **Keep** |
| Start mix (canonical vs states) | The 1-1 PPO pool sampled canonical 70% / train states 30% (0001); an earlier 754/794 pool used canonical 15 / medium 30 / hard 30 / NEAT prefix 25. Per-level experts used 50/50 (0097), and 1-6 learned all 32 starts at 4.60 s (0099). | **Keep** |
| Canonical-only starts | Used for the 1-9 single-route expert (2.9500 s, accepted, 0122) and the PPO time-trial runs (no gain, 0008-0010). The 1-6 canonical-only expert covered only 11/32 starts. | **Mixed** |
| Focus cells at 5% start weight | Added one random facing from each failed 1-1 cell at 5% weight, mirror held out. Canonical stayed 1.633 s; all four mirror starts still timed out and the four trained focus starts finished 0/4 deterministically. 5% was too weak and sparse. | **Skip** |
| Start-jump reset convention | Pressing jump once on the first reset decision fixed 8/8 failed 1-1 starts and took the 48-start suite to 48/48. Retired on 2026-10-28 when the reset itself force-starts the run. | **Superseded** |
| Exploration noise (epsilon-greedy) | DQN/DDQN starts at epsilon 1.0 and decays to 0.02 over the first 50% of steps (0012, 0058); expert-replay runs used a final epsilon of 0.1 (0073). DAgger collection used epsilon 0.1. | **Keep** |
| Rare replay sampling | `RareReplayBuffer` weights transitions by state rarity and by positive Q-gap (above the 0.90 quantile). `ProtectedReplayBuffer` mixes a fixed 200k anchor 25% with online 75% (0031): 1-2 canonical went from 3.8667 to 2.9667 s while 1-1 and 1-3 held. | **Keep** |
| Multi-seed restarts | Rerun from the champion with 3 seeds after a plateau. Tried in the early teacher pass: the 1-11 restart plateaued at 8.25 s. Not run as a general pass. | **Mixed** |
| Mirroring the levels | Not tried. A cheap check: mirror the 16 levels left to right and run the current AI on them. If it fails many, it memorised the levels. Facing-mirror and neighbouring-cell holdouts are not built yet. | **Open** |
| Random rooms | Not tried. A46 adds random practice rooms from the `trying-proc-gen` branch; A45 adds test rooms the AI never trains on; then A43 trains on random rooms plus the 16 levels and picks on the test rooms. | **Open** |
| Env-seed variation and randomized starts | Not implemented. Proposed: separate the policy seed from the env seed, evaluate one frozen policy across env seeds; if times move, add env-seed variation as a robustness pass, if not, use randomized starts or takeover/DAgger states. | **Open** |

## 3. Exploration

**Algorithm: NEAT** (evolution of small networks).

| Attempt | What happened | Verdict |
|---|---|---|
| Route search | A few hundred networks played 1-1; the best were copied with small mutations. 452 clean routes by generation 25, best 1.6667 s (0000); the earlier 8x24 archive reached 2.15 s. It gave every level its start points. | **Keep** |
| Transfer from the previous level | 1-2 got its first 25 clean routes from the 1-1 population. 1-3 and 1-4 stalled at zero clean routes after 20 generations (1-4 broke only after the held-jump contract, below). 1-6 and 1-8 transferred almost immediately. | **Mixed** |
| High-mutation cleanup after a stall | Found the first 1-3 finishers, 1-4 routes and 1-6/1-10 routes; on 1-7 it found routes but zero strict-clean ones. | **Mixed** |
| Speed search with a time penalty | 1-5 stopped at generation 95, best clean 4.40 s against a 3.11 s target (0081). 1-6 moved from 4.55 to 4.50 s in 30 generations, short of the 4.28 s gate (0093). | **Skip** for now |
| Rebalance every 2 generations | One-shot rebalancing left 0 fast finishers in the live population. Rebalancing every 2 generations kept the speed tail and roughly doubled the clean archive (230 s for 8 generations, 0024). | **Keep** |

## 4. Training

The design that shipped: one DDQN expert per level from that level's NEAT starts, then copied into one student.

### PPO

| Attempt | What happened | Verdict |
|---|---|---|
| PPO clean-start (lean 188) | Learned 1-1 from NEAT starts: 225k steps gave 2.3167 s (0001), then the 1M run collapsed around 296k. The 400k and 500k checkpoints gave 2.15 s with 12/12 train and 8/8 holdout (0002, 0004) and held at 600k (0007). | **Skip** for 1-1: slower than DDQN and fragile |
| Time-trial reward tweaks | Three reward variants tried to prefer a 1.6-1.75 s route over the stable 2.15 s one. No speed gain in any (0008-0010). | **Skip** |

### DQN and DDQN

**Algorithm: DQN, then DDQN** (learn the value of jump or not from replay).

| Attempt | What happened | Verdict |
|---|---|---|
| DQN clean-start, lean 8x8 | 1M steps: canonical timeout, 8/12 train, 7/8 holdout (0003). | **Skip** |
| DDQN with a fixed update-to-data ratio and multi-step returns | Learned 1-1 at 1.8667 s; a 200k replay-buffer fine-tune brought it to 1.6167 s with 12/12 train and 8/8 holdout (0012, 0013). | **Keep** |
| Multi-level DDQN (1-1 to 1-2 to 1-3) | Zero-shot 1-2 was 9.1167 s. Fine-tuning learned 1-2 and 1-3, but old levels regressed and canonical times jittered. Protected replay held the old levels better (0031). | **Mixed**; replaced by one expert per level |
| Expert replay for a new level | One-step replay from the NEAT routes plus a margin learned 1-4 in one DDQN run (4.4667 s at 1.555M, 0073) and 1-5 (3.1667 s at 1.655M, 0085). The plain 1-4 probe got 0/1 canonical and 1/11 train (0068). | **Keep** |
| Feasible-start experts | 1-6 learned all 32 NEAT starts (4.60 s canonical, 32/32, 0099). 1-8 and 1-10 needed repair runs afterwards (see 5. Fine-tuning). | **Mixed** |
| Single-route expert (1-9) | 2.9500 s at 2.060360M, trained on one route with canonical-only starts (0122). Retention is partial: 3/9 levels finish, 2/9 pass their gate. | **Mixed**; accepted for 1-9 |

## 5. Fine-tuning

### Distillation and DAgger

**Algorithm: supervised distillation and DAgger** (copy the experts into one student).

| Attempt | What happened | Verdict |
|---|---|---|
| Distillation into one shared student | 216 routes, 29,081 decisions; one-hot 957 inputs, 512x512. Finishes 16/16 levels, 12/16 at the strict teacher time, 82.4833 s sum (0130). | **Keep** |
| DAgger repair of a student | One round on 1-3 (698 transitions, 15 epochs) fixed 5.2333 to 3.2667 s: 13/16 strict, 80.2833 s sum (0134). Remaining misses: 1-8, 1-12, 1-14. | **Keep** for one bad level |
| Student repair follow-ups | Stronger 1-8 weighting and a frozen-trunk head-only fine-tune did not recover 1-8. A combined 1-3/1-12/1-14 anchored fine-tune fixed 1-3 but timed out on 1-14 and broke 1-16. A one-frame 1-12 nudge did not move 1-12. | **Skip** |

### DDQN fine-tunes

**Algorithm: DDQN** (more training from an existing checkpoint).

| Attempt | What happened | Verdict |
|---|---|---|
| Warm-start DDQN from the student (1-14) | Every checkpoint timed out or died: the student's outputs are not calibrated Q-values (0133). | **Skip** |
| Retention runs (1-1, 1-5) | A short 1-1-heavy run kept 1-1 (0067). The single-model 1-5 retention run restored 1-2 and 1-3, but 1-4 stayed failed and 1-5 slipped to 3.50 s (0088), so 1-5 stayed a two-model chain. | **Mixed**; single-model retention **Skip** |
| 1-6-only retrain | Did not make the 4.07 s route deterministic; the final save ran 6.3833 s (0095). | **Skip** |
| Targeted repairs (1-8, 1-10) | 1-8 took five repair runs after the base expert: canonical repair, canonical route, two start repairs and a 500-step nudge, ending at 40/40 clean states and 4.4667 s (0109-0118). On 1-10 a start repair reached 4.70 s but covered only 20/25 states, so the slower 5.3667 s coverage expert stayed selected (0129). | **Mixed** |

## 6. Contract and timing

| Attempt | What happened | Verdict |
|---|---|---|
| Held-jump action contract | 1-4 was stuck at zero clean routes until the action could hold a jump and the observation showed ceiling and hold state (`legacy_stick` 61). The seeded search then hit its target in generation 1 (0038). | **Keep** |
| Force-start, terminal death, fixed finish reward | The reset starts the run itself, a death ends the episode, and the finish reward is a fixed +500 with a clamped `gold_ratio` time term. | **Keep** |
| `action_repeat=2` (2-frame control) | The 1-5 2-frame route collection stopped, and changing action repeat breaks the old-level anchor (0082, 0083). Stay at 4. | **Skip** |
| Movement physics change (2026-12-19) | The unified fall curve dropped the bundled model from 16/16 to 6/16 levels. Every route and expert is tied to the physics it trained on. | A constraint: expect a full retrain after a movement change |

## 7. Speed of training

| Attempt | What happened | Verdict |
|---|---|---|
| 8 agents per process | 8 was the throughput knee (792 decisions/s, vs 754 at 16 and 627 at 32). 16x2 won early short PPO runs; later 8x8 became the 754 PPO default: 2.30x faster in the loop, 1.63x end to end. | **Keep** |
| Worker pool cap (`max_threads=1`) | Environment only, 8x8: 10,176 to 12,815 decisions/s (+25.9%). 105,600 PPO steps: 30.71 to 25.37 s (-17.4%). Training-only override, never in the game. | **Keep** |
| Threaded 2D physics | +6-7% PPO end to end; training-only override. | **Keep** (training only) |
| Packed multi-hot payloads | Pack time 1.33 to 0.27 s (-79%); 1,569 to 1,742-1,788 decisions/s at 16 agents. | **Keep** |
| Info wire format v2 | 30k PPO smoke about 66.8 s vs 68.3 s: no measurable win. | **Skip** |
| No-cosmetics training flag | +29% environment throughput at 16 agents, but neutral in the PPO A/B (median 39.71 vs 39.65 s). Off by default. | **Skip** |
| Rapier 2D physics backend | -3.6% at 8x2, -4.9% at 8x8, 118/120 tests, plus a 159 MB extension. | **Skip** |
| Box2D v3 backend | Parity at best (+6.4% at 8x8 with the worker cap, -1.3% at 8x2) and a crash on level teardown. | **Skip** |
| Grid physics prototype | A prototype only, not the player backend. | **Open** |
| NEAT parallelism benchmark | Ryzen 5 3600: 12 processes x speedup 12 is 15.1-15.6 s per generation. MacBook Air M5 on AC: 8 x 12 is 28.81 s per generation. Re-run on new hardware. | **Keep** |
| Best measured training speed | About 4,160 steps/s on 1-1 (105,600 in 25.37 s), so 2.4M steps is about 10 minutes on a fixed level. New rooms are slower by an unknown amount. | A fact, not a verdict |

## Per-level result

| Level | Selected expert | Canonical | Coverage |
|---|---|---:|---|
| 1-1 | 0073 1.555M chain | 1.5667 s | 12/12 train, 8/8 holdout |
| 1-2 | 0073 1.555M chain | 3.1500 s | 31/31 train, 20/20 holdout |
| 1-3 | 0073 1.555M chain | 3.2667 s | 45/45 train, 23/23 holdout |
| 1-4 | 0073 1.555M chain | 4.4667 s | 11/11 train, 2/2 holdout |
| 1-5 | 0085 1.655M | 3.1667 s | canonical only; kept by a two-model chain |
| 1-6 | 0099 1.815M | 4.6000 s | 32/32 feasible starts; speed gate 4.28 s open |
| 1-7 | 0103 1.877432M | 5.2333 s | near-clean 10/10; all-success 18/20 |
| 1-8 | 0118 1.960392M | 4.4667 s | strict-clean 40/40; all-success 106/107 |
| 1-9 | 0122 2.060360M | 2.9500 s | single route; retention partial |
| 1-10 | 0126 2.122840M | 5.3667 s | 22/25 eval states; speed gate 3.3336 s open |
| 1-11 to 1-16 | early PPO teachers | - | never got a per-level DDQN expert |

## Still open

- **Drop the specialists.** Train one PPO network from scratch on random rooms plus the 16 levels, and pick the winner on rooms it has never seen. After a movement change that is one rerun instead of a rebuild of every expert. 2.4M steps is about 10 minutes on a fixed level. See the [game repo's research ideas](https://github.com/2BytesGoat/dragon-jump-remaster/blob/main/docs/future/research-ideas.md).
- **Build the test rooms first** and never train on them.
- **Score every saved model**, not only the last: on 1-6 the last save ran 7.25 s and an earlier one 4.57 s.
- **Take `gold_ratio` out of the inputs**; only campaign levels have a gold time.
- **Let the AI see further**, and give it the temporal inputs and powerup demonstrations.
- **A cheap check first:** mirror the 16 levels left to right and run the current AI on them. Not run yet.
- The AI idea drafts: [[Smallest Dragon Jump Brain]], [[NEAT for Architecture]], [[AI That Plays Like You]], [[Loss Landscape Population]].

## Full notes

- [PLaiGROUND experiments](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments) - 135 numbered experiments (0000-0134), October 2026. Each folder has a config and a written result.
- [Game repo: training experiments archive](https://github.com/2BytesGoat/dragon-jump-remaster/blob/main/docs/archive/training-experiments-2026.md) - throughput, physics backends and the earlier teacher runs.
- [[One Specialist Per Level]] - the story of the AI that shipped, and why it fails on new rooms.
- [[PC for Training Dragon Jump AI]] - what hardware the training actually uses.
- [[How to DragonJump]] - how to connect and train your own AI on the game.
