---
tags:
  - ai-ideas
  - written-with-ai
status: not tried
date: 2026-12-29
draft: true
---

# Let NEAT pick the network's shape

**In short:** use evolution to choose the network's shape (layers, neurons, activations), then normal training to set its weights.

## Background

NEAT (NeuroEvolution of Augmenting Topologies) evolves neural networks the way nature would: it starts with small networks, mutates their structure and weights, keeps the fittest and repeats. In Dragon Jump we used it to find routes through levels, where it evolves the weights too.

Changing weights by trial and error works for tiny networks. For bigger ones, gradient descent (backprop) is much better at tuning weights when the shape is fixed. Choosing the shape itself - how many layers, how wide, which activation - is still mostly guesswork.

## The idea

Split the job in two:

- **NEAT picks the shape.** Each genome is a recipe of layers, widths, activations, skip connections and dropout, not a full set of weights.
- **Backprop trains the weights.** Every genome gets a short ordinary training run (a few epochs, early stopping). Its fitness is the trained result, plus a held-out score and some robustness check, not just the training reward.

Weight inheritance could make children start from their parent's weights, so a small change to the shape doesn't mean starting from random. Because the recipe space is small and readable, you can also build a map of it and let a surrogate model choose the next shapes worth trying - see [[Loss Landscape Population]].

There is precedent for evolving architectures with trained weights: DENSER (Franceschi et al., 2019), Regularized Evolution (Real et al., 2019), CoDeepNEAT (Miikkulainen et al., 2019) and net2net weight inheritance (Chen et al., 2016).

## Where it breaks

Each genome needs a training run, so this is much more expensive than evolving weights directly. Scores are noisy because random starting weights change the result; one run per shape is not enough to compare shapes fairly. NEAT's mutation was designed for small networks, not for neat stacks of layers.

## First test

Take Dragon Jump's 1-1 and hand-pick 4 to 6 shapes (different widths, depths and activations). Compare the best hand-picked shape with a short evolutionary search over the same total compute. If the search doesn't beat the hand-picked best, the idea isn't paying for itself yet.

## Full notes

Recorded from a design conversation on 2026-12-25.
