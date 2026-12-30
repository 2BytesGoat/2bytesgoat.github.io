---
tags:
  - ai-ideas
  - written-with-ai
status: not tried
date: 2026-12-29
draft: true
---

# The smallest Dragon Jump brain

**In short:** how small can the AI bundled in Dragon Jump get? A 95% MNIST classifier fit in 154 bytes shows how far the trick can go.

## Background

The AI that ships with Dragon Jump is a small neural network:

- it reads 191 values describing the game (a 7x7 tile grid, the player's state, nearby collisions and the flow field), expanded to 957 inputs
- two hidden layers of 512 neurons each
- two outputs: jump or don't jump
- its weights are packed as 754,178 float32 numbers, about 2.9 MB

That's already tiny by deep learning standards. But a 2026 post by Miles Cranmer went after a different goal: the **world's smallest MNIST digit classifier**. His entry scored 95% while being 154 bytes **including the weights**, found with symbolic regression tools (Astra and PySR). The whole model is one NumPy expression built around a fixed feature transform, with the weights packed into a ~100-character bytes literal cast to `int8` (about ten weights per byte). It still imports NumPy, of course.

## The idea

Apply the same spirit to Dragon Jump. What is the smallest brain that can finish 1-1?

- **Shrink the weights.** Quantize the 754k float32 weights down to int8 or 4-bit, pack several per byte, compress. How many bytes for how much lost skill?
- **Distill into something smaller.** Train a tiny tree, a single neuron or a short symbolic expression to copy the big model's decisions or just learn from runs.
- **Borrow fixed transforms.** Cranmer's model gets much of its power from a hand-written feature transform, not from learned layers. For Dragon Jump the game already hands the AI good features (flow field, nearby cells), so a tiny model might go surprisingly far.

## Why it's fun

A "smallest brain" has a clear, checkable score: bytes and levels finished. It would make a great follow-up to the Dragon Jump AI entries, and a good toy problem for trying symbolic regression on something not from a paper.

## Where it breaks

A digit classifier looks at one static image; Dragon Jump needs timing over many frames, and the observation mixes tile numbers with real values like velocity. The bar is different too: 95% accuracy is far from finishing a level 16 times in a row. Packing weights into a bytes literal is a stunt, not a production format.

## First test

Distill the bundled model's decisions into a tiny network (say 8 hidden units) or a depth-3 decision tree, run it on the 16 campaign levels and measure bytes with int8 packing. If the whole brain fits in under a kilobyte and still finishes a level or two, the idea is worth a longer post.

## Full notes

Inspired by [Miles Cranmer's post on the world's smallest MNIST classifier](https://www.linkedin.com/posts/milescranmer_p-activity-7543010696989437953-PaLt), saved on 2026-12-29.
