---
tags:
  - ai-ideas
author: Giani & AI
status: not tried
date: 2026-12-29
draft: false
---

# Map the loss landscape with a crowd of networks

**In short:** train many small networks from different starting points, use them all to map
where training ends up, and let the map choose what to train next.

## Background

The *loss* is a number for how wrong a network is, and training changes the network's weights to
lower it. Picture every possible set of weights as a spot on a map, with the loss as its height.
Training walks downhill from a random spot, and it can get stuck in a shallow valley. People
usually try a few random starts, keep the best and throw the rest away.

## The idea

Keep them all, because each run tells you something about the map.

1. Train about 100 small networks for a short time, each from a random start.
2. Line them up. Two networks can do the same job with their neurons in a different order, so
   [one has to be reordered to match the other](https://arxiv.org/abs/2209.04836) first.
3. Squash the weights down to the two or three directions that vary most (PCA), and colour each
   network by its loss. That's the map.
4. Start the next batch where the map is thin or looks promising, and repeat.

In a game there's a bonus: where the networks disagree, the game can create that exact situation
to train on.

## What others have done

- [Li et al.](https://arxiv.org/abs/1712.09913) draw slices of the landscape around a network.
- [Garipov et al.](https://arxiv.org/abs/1802.10026) found that good solutions are often
  connected by low paths, so two valleys may really be one.
- [Population Based Training](https://arxiv.org/abs/1711.09846) improves a whole group of networks
  together, but without a map.
- [PAIRED](https://arxiv.org/abs/2012.02096) generates new levels that challenge the AI, which is
  close to the game version.

## What we've seen

In one dry run, 32 tiny networks learned made-up data. They all ended up about equally good, in
what looked like one valley. With no bad valleys to find, that doesn't settle the idea.

## Where it could break

100 networks are a few dots in a space with thousands of dimensions. Early results may not
predict final ones, and it only works for networks of the same shape.

## First test

Fully train 30 different settings from 5 random starts each. If the start barely changes the
result, the map has nothing to show and the idea stops there.
