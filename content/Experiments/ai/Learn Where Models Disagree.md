---
tags:
  - ai-ideas
  - written-with-ai
status: not tried
date: 2026-12-30
draft: true
---

# Learn where the models disagree

**In short:** let several AIs learn about the same world in different ways, and line up how they see it. Where they still disagree, somebody is wrong, so that's what to learn next.

## Background

An AI turns what it sees into a list of numbers, a kind of summary called an **embedding**. All the summaries together are like a map of what it knows. The page about [[JEPA]] explains this from the start.

Two AIs that were trained separately can have surprisingly similar maps. In [Plato's Key](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key), researchers took what one language model "thinks" when it reads "France", rotated and scaled it, and put it into another model that was reading "Germany". Asked for the capital, the second model then said "Paris". It worked in 40% of the tries. With the second model's own "France" it was 57%, so that's about the best you can expect.

If the maps can be lined up, you can also see where they **don't** match. That's the part this idea is about.

## The idea

There are two versions of it.

**A small model that learns from a big one.** This is called **distillation**. Usually the small one copies the big one on everything, also on what it already knows. Instead:

1. Line up the two maps.
2. Look for places where the small model has nothing, or where it says something else than the big one.
3. Only ask the big model about those.

A contradiction is worth more than a gap. A gap says that the small one doesn't know something. A contradiction says that one of the two is wrong. It can be the big one, so something else has to decide: a test, a simulator, or a third source.

**Several AIs that learn from the same world.** Think of how people learn to drive. They study the law, sit next to an instructor, practise, and watch what others do. Each of those teaches something that the others can't:

| Source                   | What it teaches                    |
| ------------------------ | ---------------------------------- |
| the traffic law          | what you're allowed to do          |
| an instructor            | what good driving looks like       |
| practice, or a simulator | what happens when you get it wrong |
| watching the road        | how the world moves                |

So we'd train four or five AIs on the same roads, each with its own goal, that share one picture of the world:

![[many-goals-one-picture.png|Different views, like two cameras and a simulator, feed one shared picture of what is happening and what comes next. Many goals, like fast, safe, comfortable and by the law, build on it|700x432]]

The two halves have to stay apart. A fast driver and a careful one do different things in the same corner, and both are right. But if they disagree about **what will happen**, one of them is wrong. That's where to learn.

## What we know

- **Learning several things together can help.** Waymo's [EMMA](https://arxiv.org/abs/2410.23262) learned to plan a route, spot objects and read the road in one model. All three got better.
- **A model can know something and not find it.** Plato's Key got back 24.5% of the facts that a model had stored but couldn't recall. So before you teach a small model something, check if it's already in there.
- **Is it new?** Each piece exists. In a quick search we didn't find anyone who uses the disagreement to choose what to learn next, but that doesn't mean nobody did.

## Where it breaks

- **Lining up isn't learning.** Rotating a map doesn't add anything to it. The small model still has to be trained, and it may be too small for everything the big one knows.
- **Different isn't always wrong.** A small model can see something in another way and still give the right answer.
- **The same footage has the same blind spots.** If nobody filmed it, all five AIs agree, and all five are wrong. They need different views.
- **Footage doesn't answer back.** It shows what a driver did, never what would have happened otherwise. At least one of the AIs needs a simulator.
- **The theory is young.** The proof that such maps are the same is disputed. This idea only needs them to be close enough in practice.

## First test

**With language models:** take a small open model and a bigger one. Give the small one the same number of lessons from the big one, picked in three ways: at random, where the small one is unsure, and where the two don't match. Then test it on questions it hasn't seen. If the third way doesn't beat the second, the idea isn't worth the extra work.

**With Dragon Jump:** it's a one-button game where a dragon runs through a level by itself and you choose when to jump. It comes with a simulator, and we can make as many levels as we like.

1. Train a few AIs on the same random levels: one to be fast, one to be safe, one to jump as little as possible, and one to play like a person.
2. Let them share the part that understands the level and guesses what happens next.
3. Give them a goal none of them had, like collecting all the cards, and count how much practice it takes. Do the same on top of an AI that only ever had one goal.

If the shared one needs less practice, the shared picture is worth it. In step 3 we can also compare how to add the new goal: a small part on top, [[LoRA]], or training everything.

## Full notes

The numbers are from the linked pages, read on December 30, 2026. Related: [[JEPA]], [[Transfer Learning]] and [[LoRA]].
