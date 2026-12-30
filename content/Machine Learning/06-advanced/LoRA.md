---
aliases:
  - Machine Learning/02-ml-atoms/LoRA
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

A neural network is made of layers of dots, with lines between them ([[Transfer Learning#Why it works|here's a whole one]]). Every line is a **weight**: a number that says how much one dot counts for the next. Take the lines between two layers, write down their numbers, and you get a table:

![[one-layer-as-a-table.png|A neural network with the lines between two of its layers highlighted. The nine lines from A, B and C to 1, 2 and 3 are the nine numbers of a table|700x408]]

When you fine-tune, you change the numbers in these tables. You can also write that as **the old table + a table of changes**. LoRA leaves the old table alone and only learns the changes.

Now try to find the pattern in this table of changes:

| from A | from B | from C |          |
| -----: | -----: | -----: | :------- |
|     +1 |     +2 |     +5 | **to 1** |
|     +2 |     +4 |    +10 | **to 2** |
|     +3 |     +6 |    +15 | **to 3** |

Found it? Every row is the first one again, multiplied by 1, 2 or 3:

![[lora-pattern.png|The same table, built from two short lists: the pattern 1, 2, 5 on top, and how much of it each row gets, 1, 2 and 3, on the left|700x432]]

LoRA's bet is that real changes have patterns like this too, so it only learns the two short lists. Here that saves 3 numbers, but it grows quickly. In a table with 1,000 rows and 1,000 columns:

- **every change on its own:** 1,000 × 1,000 = 1,000,000 numbers
- **one pattern:** 1,000 numbers for the pattern, and 1,000 for how much each row gets. That's 2,000

A single pattern is usually too simple, so you use a few and add them up. With 8 patterns you train 8 × 2,000 = 16,000 numbers, instead of a million.

The number of patterns is called the **rank**, and you choose it. More patterns can describe more complicated changes, but there's more to train. Few patterns means a **low rank**, and that's where the name comes from: Low-Rank Adaptation.

You don't pick the patterns yourself, the training finds them. At the start, every row gets zero of each pattern, so the model behaves exactly as before.

## When to use it

- the model is too big to train whole on your graphics card. For GPT-3, [the LoRA paper](https://arxiv.org/abs/2106.09685) trained 10,000 times fewer numbers and needed a third of the memory
- you want many versions of one model: one per customer, style or character, each with its own small file
- the model has to stay good at what it already does

If it still doesn't fit, there's **QLoRA**. It also stores the frozen model with less precise numbers, 4 bits each. That's how [a model with 65 billion weights](https://arxiv.org/abs/2305.14314) was trained on a single graphics card with 48 GB.

## When it goes wrong

- **There's too much to learn.** On programming and maths, [one study](https://arxiv.org/abs/2405.09673) found that LoRA at the usual ranks learned clearly less than training the whole model. It also forgot less of what the model knew before.
- **You lose the base model.** The add-on only works with the exact model it was trained on. On its own it's useless.

## Quick sanity check

Test three things on [[Train vs Test vs Validation|data none of them has seen]]: the model without the add-on, the model with it, and the model with a better prompt, if it's a language model. If the prompt does just as well, you don't need to train anything.

> [!example] Could we use it for small neural networks?
> You could, it works the same way. But you'd rarely want to, because a small network is cheap to train whole. What can still be useful is having **many versions of one network**, each in its own small file.
>
> In Dragon Jump, for example, the biggest layer of our newest AI has 512 × 512 = 262,144 numbers. We can keep training the whole network in minutes, so LoRA wouldn't save us much. But it could give one AI many playing styles: a careful one, a fast one, or one that plays like you. With 8 patterns, that layer would need only 8,192 numbers for each style. We haven't tried it.
