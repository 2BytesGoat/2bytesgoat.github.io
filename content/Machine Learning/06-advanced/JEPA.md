---
tags:
  - deep-learning
  - written-with-ai
draft: false
date: 2026-12-30
---

**This is an advanced topic.** If you're new to this, start with [[Transfer Learning]].

# TL;DR

<details>
	<summary>Show Summary</summary>
	<p><strong>JEPA</strong> (Joint-Embedding Predictive Architecture) is a way for an AI to learn how the world works without anyone labelling the data. You hide a part of what it sees and let it guess what's missing. It doesn't guess every detail, only a summary, so it can skip what doesn't matter.</p>
</details>

Throw a ball to a friend. You know roughly where it will land and when to expect the catch. You don't picture every blade of grass it flies over, because it doesn't matter.

That's the idea behind JEPA, which Yann LeCun has been pushing for years: an AI should predict **what matters**, not every pixel.

## First, what's an embedding?

An AI can't work with "a cat on a sofa". It turns everything into a list of numbers, called an **embedding**. You can read it as a summary: things that are alike get similar numbers, so two cat photos end up close together and a truck ends up far away.

All those summaries together make the **embedding space**. Think of it as a map, where every photo has a place.

## How it works

You take something and hide a part of it. Then you ask the AI what's in the hidden part. There are two ways to ask:

![[jepa-vs-autoencoder.png|Both hide the right half of a small level. A masked autoencoder guesses every hidden tile, JEPA guesses a short summary of them|700x484]]

- **A masked autoencoder** has to rebuild the hidden part, tile by tile or pixel by pixel. It works, but it also spends effort on details nobody needs.
- **JEPA** only guesses the **embedding** of the hidden part. A second network looks at the real hidden part and makes the summary to compare with.

The hidden part doesn't have to be a piece of a picture. It can also be **the future**: here's what I see now and what I'm about to do, so what comes next? To answer that, the AI has to learn how things move and what its actions change. A model that can do this is called a **world model**.

## What it's good for

- **You have lots of data, but no labels.** The data is its own teacher, because you already know what you hid. [I-JEPA](https://arxiv.org/abs/2301.08243) learned from photos this way.
- **You want to plan.** [V-JEPA 2](https://arxiv.org/abs/2506.09985) watched more than a million hours of video, and then less than 62 hours of robot recordings. After that, it could plan how a robot arm picks things up, in labs it had never seen.
- **You want to reuse it.** Once it understands what it sees, you can train small parts on top for different jobs. That's [[Transfer Learning]].

## One map for everyone?

There's a theory that big AIs all end up with a similar map of the world, even if one learned from photos and another one from text. It's called the [Platonic Representation Hypothesis](https://arxiv.org/abs/2405.07987).

In October 2026, [Balestriero and LeCun](https://arxiv.org/abs/2610.39302) said they can prove it for JEPA: two models that were trained separately learn the same map, only **rotated**, as long as they learned from two views of the same scene. Two photos of the same street, for example, or two captions of the same photo. They also showed that language models are a weaker kind of JEPA, because they learn from pieces of one text instead of two views of one thing.

The proof is disputed. [One answer](https://arxiv.org/abs/2611.16182) says that a key part of it is empty in the ideal case it describes, and that the experiments don't fit that case. The experiments themselves are still interesting.

## When it goes wrong

- **It cheats.** If the AI gives everything the same summary, guessing is easy and always right, and it has learned nothing. This is called **collapse**, and every JEPA needs a trick to prevent it.
- **It skips something you needed.** You don't choose what ends up in the summary. A small detail that's rare in the data can get lost, even if it's important for your task.
- **You can't look at it.** An autoencoder shows you a picture, so you can see what it got wrong. A summary is only numbers.

## Quick sanity check

Freeze the network and train something tiny on top, that has to answer simple questions from the summary: is there a wall ahead? How fast am I going? If it can't answer them, the information isn't in there. Ask the same questions to a network that was never trained, so you know what luck looks like.

> [!example] We tried it in Dragon Jump
> We let a JEPA squeeze what our AI sees into 32 numbers, by guessing what comes next. It **forgot the spikes**: after a spike the dragon is dead, so there was never anything to guess. It got a lot better once it also learned from AIs that press at random and die a lot.
>
> As a head start, it cut the training of a small network in half. But an AI that gets our normal list of 440 numbers was faster still, so **we don't use a JEPA**. Our game already tells the AI "this square hurts", so there's little left to learn about seeing. With raw pictures that could be different. The numbers are in [[Dragon Jump AI Inputs#❌ Squeezing the level into 32 numbers|what the AI sees]].
>
> What else we'd like to try with it is in [[Learn Where Models Disagree]].
