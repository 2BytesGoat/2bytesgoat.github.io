---
tags:
  - ai-ideas
  - written-with-ai
status: not tried
date: 2026-12-29
draft: true
---

# A fine-tuned 1B model as the trolley judge

**In short:** replace the big API model in the Trolley Problem game with a small local model fine-tuned to score the cards, and ship it inside the game.

## Background

In [[TrolleyProblem-Jev]] an LLM plays the judge in a digital version of Cyanide & Happiness' *Trial by Trolley*. Each card (a baby, a murderer on parole) has to be scored on polarity and weight, and the experiment compared two ways of getting the answer:

- **tool mode:** the model writes a JSON answer, token by token
- **Jev mode:** the model picks each field from a fixed list, one token at a time, so you get real probabilities with it

The judge also has a personality (utilitarian, bureaucrat, soft-hearted) that nudges the scores.

## The idea

[[Transfer Learning|Fine-tune]] an open model of about 1 billion parameters to do the judging, and export it to ONNX so it can run on a player's PC from inside the game.

- Train it on the labels from the existing judge and the curated fixture, so it learns the same scale and the same card-reading task.
- Make it answer in Jev mode: one token per field from the fixed list, keeping the probabilities that come with each pick.
- Turn the personality into a small fine-tune or an embedding shift instead of a long prompt.

Why bother when an API call already works? Because this version is offline, costs nothing per call, has no latency or outage, and ships as one file in a Steam build. Same weights for everyone, every run.

## Where it breaks

The small model can only imitate its teacher, biases included, and a 1B model may miss the jokes and nuances in longer card text. Exporting to ONNX keeps the logits only if the output head is kept intact. A 1B model is hundreds of MB even quantized, and scoring every card in a session on a CPU adds up.

## First test

Pick a ~1B open model, fine-tune it on the existing fixture and judge outputs, and compare **hit rate** and **mean absolute error** with the API judge in both modes. Then export one ONNX file and measure its size and the time to score a full board.

## Full notes

Follow-ups: [[TrolleyProblem-Jev]] and [[Jev]]. Idea recorded from the Trolley sessions on 2026-09-26 and 2026-09-28.
