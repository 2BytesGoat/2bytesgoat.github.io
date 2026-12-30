---
tags:
  - ml-atoms
  - written-with-ai
draft: true
date: 2026-12-30
---

# LoRA

# TL;DR

<details>
	<summary>Show Summary</summary>
	<p><strong>LoRA</strong> (Low-Rank Adaptation) teaches a big model something new without touching what it already learned. You freeze the model and train a small add-on next to it. It's cheap, the add-on is a small file, and you can take it off again. It can learn less than training the whole model.</p>
</details>

Think of a camera with a really good lens. You want warmer photos, so you could take the lens apart and grind the glass again. Or you could screw a **filter** on the front. The lens stays the same, the filter is cheap, and you can swap it for another one tomorrow.

LoRA is the filter.

## How it's different from fine-tuning

Both are [[Transfer Learning|transfer learning]]: you start from a model that already knows something. The difference is what you change.

|                         | Fine-tuning everything   | LoRA                |
| ----------------------- | ------------------------ | ------------------- |
| The model's own weights | all of them can change   | frozen              |
| What you train          | the whole model          | a small add-on      |
| What you save per task  | a full copy of the model | only the add-on     |
| Going back              | you need the old copy    | take the add-on off |

## How it works

A layer of a neural network is a big table of numbers. When you fine-tune, you change that table. You can also write it as **the old table + a table of changes**.

LoRA's bet is that the changes are simple. So instead of the full table of changes, it trains two thin tables that give you the big one when you multiply them.

Say a layer has 1,000 inputs and 1,000 outputs:

- **the full table:** 1,000 × 1,000 = 1,000,000 numbers
- **two thin ones, 8 wide:** 1,000 × 8 + 8 × 1,000 = 16,000 numbers

That's 1.6% of the numbers to train. The 8 is called the **rank**, and you choose it. A higher rank can learn more complicated changes, but it's bigger. A table you can build from two thin ones is called **low-rank**, and that's where the name comes from.

One of the two thin tables starts at zero. Anything multiplied by zero is zero, so at first the model behaves exactly as before.

## When to use it

- the model is too big to train whole on your graphics card. For GPT-3, [the LoRA paper](https://arxiv.org/abs/2106.09685) trained 10,000 times fewer numbers and needed a third of the memory
- you want many versions of one model: one per customer, style or character, each with its own small file
- the model has to stay good at what it already does

If it still doesn't fit, there's **QLoRA**. It also stores the frozen model with less precise numbers, 4 bits each. That's how [a model with 65 billion weights](https://arxiv.org/abs/2305.14314) was trained on a single graphics card with 48 GB.

## When it goes wrong

- **There's too much to learn.** On programming and maths, [one study](https://arxiv.org/abs/2405.09673) found that LoRA at the usual ranks learned clearly less than training the whole model. It also forgot less of what the model knew before.
- **The model is small.** Then training all of it is cheap anyway, and LoRA only holds it back.
- **You lose the base model.** The add-on only works with the exact model it was trained on. On its own it's useless.

## Quick sanity check

Test three things on [[Train vs Test vs Validation|data none of them has seen]]: the model without the add-on, the model with it, and the model with a better prompt, if it's a language model. If the prompt does just as well, you don't need to train anything.

> [!example] Would we use it in Dragon Jump?
> Not to save time. The biggest layer of our newest AI has 512 × 512 = 262,144 numbers, and we can keep training the whole thing in minutes. But it could be a nice way to give one AI many playing styles, with a small file for each. We haven't tried it.
