---
tags:
  - dragon-jump
  - written-with-ai
draft: false
date: 2024-10-14
---

![img ><](env-dj-demo.gif)

**Dragon Jump** is a 2D one-button precision platformer, inspired by games like _Super Meat Boy_ and _Geometry Dash_. But this isn't just a game - it's an educational playground where you can learn how to build an AI from scratch.
<br>

<center>Download Dragon Jump for Free on <a href="https://store.steampowered.com/app/2471710/Dragon_Jump/"> Steam</a> OR <a href="https://2bytesgoat.itch.io/dragon-jump"> Itch.io</a> </center>
<br>

In this blog post, I'll show you how to connect a basic AI "brain" that takes random actions to the game, and begin to explore how the AI looks at the game world. Later on, we'll move from simple techniques like if-else logic and [[Decision Tree|decision trees]] to more advanced approaches like genetic algorithms, neural networks, and reinforcement learning.

> [!info] Updated for the current build
> This page was rewritten at the end of 2026 to match the current game and PLaiGROUND. If you trained on the old 57-value observations from 2024, those models no longer fit: the vector changed and you'll need to retrain.

## The game today

The latest build is **v0.2.0** (December 2026), free on [itch.io](https://2bytesgoat.itch.io/dragon-jump) for the browser, Windows and Linux, and on Steam's prerelease branch. It includes:

- **16 campaign levels** with the remastered movement: the dragon runs by itself and one button does the rest - jump, double-jump, dash, stomp or grapple, depending on the power-ups you picked up.
- **Arcade mode:** three lives and a run through the campaign for a score, with a global leaderboard.
- **Practice mode:** race your best time against a ghost of your best run; earning a level's bronze medal unlocks the ghost, silver unlocks shortcut hints, and each run is scored on speed, timing, route and economy.
- **Level editor:** build rooms from the same tiles as the campaign, test them with the bundled AI, and share them with a code.
- **AI:** a small neural network plays inside the game (the editor's Test with AI button), and the CLI training mode this guide covers talks to PLaiGROUND.

The full game is still in development. You can wishlist it on [Steam](https://store.steampowered.com/app/2471710/Dragon_Jump/).

## Before You Start

This page focuses on Dragon Jump specific setup and explains what data the game sends to your AI.

For full environment setup (Python/Poetry or Docker), please use the official [PLaiGROUND setup guide](https://github.com/2BytesGoat/PLaiGROUND/tree/neat) - that's the branch with the current training code.

> [!info] Scope of this guide
> This guide covers Dragon Jump integration only. It does not repeat dependency installation, virtual environment setup, Docker setup, or general troubleshooting from PLaiGROUND docs.

## Enabling the AI Mode in the Game

> [!warning] Disclaimer
> Local setup currently supports Windows and Linux. If you're on macOS, use the Docker setup from the PLaiGROUND documentation (a source shim lets you run the game straight from the Godot source too).

### Itch.io version

Head over to the [Itch.io](https://2bytesgoat.itch.io/dragon-jump) page and get yourself a desktop executable that runs on your OS. Make sure to remember where you saved your executable, cuz you'll need it later. The browser version can't be driven by Python; use the desktop build for training.

### Steam version

The training mode is built into the desktop game. There is no separate playtest to join anymore; if you have the game on Steam or itch.io, you already have the build you need.

Once installed, feel free to explore - hover over the levels, try a few runs, and get a feel for the gameplay. When you're ready to start experimenting with AI, it's time to turn the game into a training **environment** for your AI **brain**.

To do this, you'll need to locate the **path to your executable**. Use this path to overwrite the default location for the **environment** executable inside the **[src/.config](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/src/.config)** file (`ENV_PATH` and `ENV_NAME`), or pass it explicitly with `--env_path`.

> [!tip] Disclaimer
> If you find anything in this setup confusing, drop on by our [Discord Channel](https://discord.gg/FsKQPupcVs) and give us your feedback on how we can make things better.

## Setting Up the AI Brain

I've put together a short guide [on GitHub](https://github.com/2BytesGoat/PLaiGROUND/tree/neat) that walks you through setting up the Python project where your AI logic will live. You can either set it up to run directly on your PC (`.venv` + the package installed in editable mode) or use a Docker container for a more consistent environment (I recommend Docker, especially if you want to avoid hardware-related issues).

The guide might look a bit daunting, but once you've gone through it, you should find it pretty straightforward. This blog post won't duplicate setup details from that guide, so we can keep both docs easier to maintain.

A quick smoke test once you're set up: run the random agent from PLaiGROUND (`.venv/bin/python scripts/baselines/00_random.py`). If the game launches and the dragon starts jumping at random, your socket and config are working.

## How the Game Communicates with Your AI

The game and your AI brain talk to each other using [TCP sockets](https://en.wikipedia.org/wiki/Network_socket). Here's how it works:

- PLaiGROUND starts the game as a separate process and tells it which port to connect to (the game sees `--port` and switches into training mode)
- each **decision step** (every few physics frames, see [About Actions](#about-actions)), the game (the **client**) sends the current state of the Dragon (we'll call him the **agent**) to the AI brain (the **server**)
- the AI brain then decides what the agent should do (jump or don't jump) and sends that action back to the game
- this back-and-forth keeps going until the agent reaches the exit gate or dies

Think of it like a walkie-talkie: the game says, "Here's what's happening!" and the AI brain replies, "Here's what to do!"

## What the AI "Sees" Each Decision

When building your AI, you'll be making decisions based on what the game sends it every step. That data is split into three main parts: **State**, **Info**, and **Reward**.

### The State

This is the core data your AI will use to decide what to do next.

The game sends over a chunk of data called `"obs"` (short for _observation_). The default encoding is called `legacy` and has **58 values**:

| Index | Count | Feature |
|-------|------:|---------|
| 0-48 | 49 | The 7x7 grid of tiles around the dragon (a tile id per cell) |
| 49-50 | 2 | Direction to the exit (normalized x, y) |
| 51 | 1 | Distance to the exit along the flow field, scaled to roughly 0-1 |
| 52-53 | 2 | Direction of the dragon's velocity (normalized x, y; speed itself is not included) |
| 54 | 1 | On the floor (0/1) |
| 55 | 1 | On a wall (0/1) |
| 56 | 1 | How far through the jump you are (0-1, 1 is the apex) |
| 57 | 1 | Has a powerup (0/1) |

![drawing](game_info_1.png)

_The screenshot above is from the original 57-value version; the vector now has one more value (the flow-field distance at index 51)._

In practice, you can think of `"obs"` as one feature vector per decision:

- 49 grid values + 9 extra features = **58 total input features**
- this 58-value vector is exactly what you usually feed as **X** when training a model ([[Decision Tree]], NN, etc.)
- your label (**y**) depends on what you're learning (for example: jump / don't jump)

Two practical notes:

- most values are already normalized or boolean, which makes them easy to use directly as model inputs
- keep your model inputs limited to `"obs"` for fair training; `info` is mostly for debugging and may not always be available

> [!info] The game ships seven observation encodings
> `legacy` (58, the default and what this guide uses), `legacy_stick` (61), `multi_hot` (754), `multi_hot_sensor` (794), `raw` (342), `lean` (188) and `lean_stick` (191). You pick one with `--obs_encoding`. The AI bundled in the game uses `lean_stick`: 191 values expanded to 957 inputs, a 512x512 network, deciding every 4 physics frames. You can see the full layouts in PLaiGROUND's [observations spec](https://github.com/2BytesGoat/PLaiGROUND/blob/neat/src/plaiground/observations/spec.py).

### The Info

This is extra data mainly for **debugging** and testing your AI. Don't rely on this for actual training or competition - it might not always be available.

Here's what you'll find:

- `global_position` - the Dragon's location in the game world
- `facing_direction` - whether the Dragon is looking left or right
- `state` - tells you what the Dragon is doing: Idle, Running, Jumping, Falling, Walled, etc.
- `tile_names` - a lookup table for the grid data values
- `run_time`, `best_run_time`, `finished`, `deaths`, `efficiency`, `flow` - run telemetry

### The Reward

This is only used when training AIs that learn over time (like ones using **genetic algorithms** or **reinforcement learning**). The reward helps the AI figure out whether it made a good move or not.

The current reward is a sum of five terms:

| Term | Formula | When |
|------|---------|------|
| Progress | `+1.0 * (flow(s) - 0.99 * flow(s'))` | every step |
| Efficiency | `-0.02 * new wasted air frames` | every step |
| Time pressure | `-5.00 * delta_run_time * (1 - gold_ratio)` | every step |
| Finish | `+500 + min(50, 25 * max(0, gold_time - run_time))` | on reaching the exit |
| Survival | `-100` | on death |

A few details that matter when you read those terms:

- **Progress** uses the flow field distance to the exit (`flow`, in cells): getting closer pays, moving away costs. The `0.99` is a discount factor and should match your RL algorithm's gamma (PPO uses 0.99).
- **Efficiency** counts airtime in jumps that didn't bring you closer to the exit and charges `-0.02` per wasted frame.
- **Time pressure**: `gold_ratio` is the level's gold time divided by the run time, clamped to 0-3. At gold pace it is 1 and the term is zero; slower runs pay `-5` per second scaled by how far behind gold they are; faster runs earn a little per second. (On a level with no gold time, like a custom map, the game falls back to 10 seconds.)
- **Finish** is a fixed `+500` plus up to `+50` for finishing under gold time.
- **Death** is `-100`, and the episode ends at the hazard.
- If you cut episodes short from Python (a timeout), the wrapper applies `-100` too, so a timeout is never better than dying.

> [!tip] Fun fact
> We're calculating the progress of the character towards the goal by using [Flow Fields](https://www.redblobgames.com/blog/2024-04-27-flow-field-pathfinding/). That way we take into account walls and we're able to support all states the character may be in.

Keep in mind: **rewards are only available during training** - they won't be there when your AI is competing against others.

## About Actions

In Dragon Jump you control the Dragon by pressing the **SPACE BAR**. That means that the action space is a Discrete Action Space where the action is either **Jump** (1) or **Don't Jump** (0).

The dragon runs on its own. Each decision is held for `action_repeat` physics frames; our training runs use `4` frames, which makes 15 decisions per second at 60 Hz. (The game's default is 8.) The wrapper passes `--action_repeat` for you; don't leave it at 0 in `src/.config`.

When an episode resets, the run starts immediately, so the first decision is already a normal jump decision. Deaths and finishes end the episode; there is no built-in step limit, so cap episodes from Python if you need a shorter horizon.

You can decide whether to jump or not based on a lot of factors, such as:

- if there's an object that the dragon can jump over based on the grid data
- whether the dragon is currently on a wall or on the floor
- if it's close to the exit and it's facing the right direction

## Deeper Dive into the Python Code

### The wrapper

First a wrapper over the game is created. This is done to ensure everything is streamlined.

```python
env = StableBaselinesGodotEnv()
```

### Reset the environment

To make sure the environment and the code is synchronized, you'll need to reset it before doing anything else.

```python
obs = env.reset()
```

The reset will also return the first set of observations that you'll use to take your first action.

### Take action

Once you decided on what action you want to take, your agent needs to take a step in the environment.

```python
obs, reward, done, info = env.step(actions)
```

The step will return some valuable information regarding what happened after your agent acted, that will be useful when deciding on what's the next action it may take.

> [!info] What do those values mean?
>
> - **obs**: _dict_ - the observation of the current state of the game (index `"obs"` holds one feature vector per agent; `"obs_2d"` is the grid form where the encoder provides it)
> - **reward**: _float_ - the thing your agent will optimise towards maximising
> - **done**: _bool_ - whether the game ended this step (exit reached or death)
> - **info**: _dict_ - additional information regarding the game

### Repeat

The **done** flag becomes true when the agent either reaches the exit or dies. For most learners you'll loop until every agent is done, then reset and start the next episode; for longer runs you'd use one of PLaiGROUND's ready-made drivers instead of writing the loop yourself.

## Where to go next

PLaiGROUND is where the real training code lives: random smoke test, NEAT, PPO, Double DQN, and the supervised distillation scripts that produced the AI bundled in the game. Start from the [README](https://github.com/2BytesGoat/PLaiGROUND/tree/neat) and the `experiments/` folder, where each experiment has a config and a written result.

Want to see how far this can go - and where it broke? Read [[One Specialist Per Level]]: the story of how one AI was trained on all 16 levels and still finished only 6 of 10 simple new rooms. For everything we tried and what to skip, read [[Experiments/dragon-jump/attempts/index|Dragon Jump AI attempts]].
