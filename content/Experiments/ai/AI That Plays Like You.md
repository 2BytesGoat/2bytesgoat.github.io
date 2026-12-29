---
tags:
  - ai-ideas
author: Giani & AI
status: not tried
date: 2026-12-30
draft: false
---

# An AI that plays like you (and a blind test)

**In short:** record a player's runs, train a small personal AI that plays the way they do, and find out if anyone can tell the clone from the human.

## Background

The AI bundled in Dragon Jump was built by copying one specialist per level into a single network ([[One Specialist Per Level]]). It plays the same way for everyone.

A different goal: an AI that imitates **you**. In a one-button game, a player's style is mostly where they jump, when they let go, and how they recover after a mistake. Copy that, and players could race their friends' AIs - the way *Ultimate Chicken Horse* lets you race someone's ghost.

## The idea

- Record successful runs and takeover corrections from the player (a run plus the actions they actually pressed).
- Start from a frozen shared network and train only a tiny personal "head" for each save. The first design sketch has a 514-weight head, seeded so every player starts different.
- Let the clone play; record its run. Then the **blind test**: show two runs, one yours and one your clone's, and ask you (and a few friends) which is which. If nobody can tell, the fingerprint works.

The open design question is whether this produces a clone or a caricature. If you train only on clean wins, you get a competent average of the player. The quirks live in the messy runs and the timing, so the data needs weighting rather than filtering everything out.

## Why it could work

The head is small enough to train inside the game between runs, with no Python and no server. One brain per save also fits the game's shape: everyone's AI is a little different, which is the point of the feature.

## Where it breaks

One player's data is small, and imitation learning suffers when the student visits states the human never did - its own mistakes pile up. A 514-weight head can only do so much on top of a frozen trunk. And "plays like me" is hard to measure beyond a small blind test.

## First test

Record 20 to 30 runs from one player on 1-1, train the head and run the blind test with that player and five friends. Record how often they pick the human's run, and whether the clone's mistakes look like the player's or like noise.

## Full notes

Related: [[One Specialist Per Level]]. Recorded from the personal-AI sessions on 2026-10-27.
