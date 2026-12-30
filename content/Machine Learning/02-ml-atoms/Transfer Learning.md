---
tags:
  - ml-atoms
  - written-with-ai
draft: true
date: 2026-12-30
---

# Transfer Learning

# TL;DR

<details>
	<summary>Show Summary</summary>
	<p><strong>Transfer learning</strong> is starting from a model that already learned something similar, instead of from zero. You need less data and less training. It helps less when the two tasks have little in common, and the model can forget what it knew.</p>
</details>

If you can ride a bike, you don't learn to ride a motorbike from nothing. You already know how to keep your balance and watch the road. You only have to learn the new parts.

It's the same for an AI. What it learned is stored in its **weights**, a long list of numbers. Training **from zero** starts with random ones. **Transfer learning** starts with the weights of a model that's already good at something similar.

## Why it works

![[deep-neural-network.png|A deep neural network: a photo goes in on the left, the first layers find edges and colours, the last layers put them together, and the answer, cat or dog, comes out on the right|700x443]]

Take a model that learned to tell cats from dogs in photos. Its first layers look for simple things, like edges and patches of colour. Its last layers put those together into "cat" or "dog".

Now you want it to recognise flowers. The last part is useless, but flowers have edges and colours too, so [the first layers still help](https://arxiv.org/abs/1411.1792). You keep those and only teach it the rest.

## Three ways to do it

- **Freeze it.** Keep the old weights as they are, and train only a new last part. It's fast and works with little data, but the model can't change how it sees things.
- **Fine-tune it.** Let all the weights change, usually in small steps, so it doesn't lose what it knew. This can get you further, but it needs more data and more care.
- **Give it new inputs.** Add them next to the old ones, with their weights at zero. Zero times anything is zero, so at first nothing changes. The model can then learn to use them while it trains.

You can also combine them: freeze first, then fine-tune once the new part works.

For really big models there's something in between: [[LoRA]] freezes the whole model and trains a small add-on next to it.

## When to use it

- you have little data, but someone already trained a model on a lot of similar data
- training from zero takes too long or costs too much
- your problem changed a bit, and the model you have was good at the old one

## When it goes wrong

- **The tasks are too different.** Models trained on everyday photos are often reused for medical scans. When [researchers checked two of those tasks](https://arxiv.org/abs/1902.07208), it helped very little, and small models trained from zero did about as well.
- **It forgets.** While it learns the new task, it can get worse at the old one. This is called **catastrophic forgetting**. If you still need the old task, keep some of its examples in the training.
- **It ignores what's new.** If the old way still works, it has little reason to use an input you added later.

## Quick sanity check

Test the old model on the new task **before** you train it. Then also train one from zero, and compare all three on [[Train vs Test vs Validation|data none of them has seen]]. Without that, you can't tell if starting from the old model helped.

> [!example] It saved us an hour in Dragon Jump
> We changed how the jump button works for our AI, and it could only finish 9 of our 16 levels instead of all of them. We let it keep practising, and after 4 minutes it finished all 16 again. A new AI took 14 minutes, but the old one already had an hour of practice behind it.
>
> It doesn't always go this well. What else we tried is in [[Dragon Jump AI Fine-Tuning]].
