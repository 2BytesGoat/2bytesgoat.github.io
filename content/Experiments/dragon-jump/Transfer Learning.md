---
tags:
  - dragon-jump-experiments
  - written-with-ai
status: worked
date: 2026-12-30
checked: 2026-12-30
draft: true
---

# Teaching a trained AI something new

**In short:** we changed how the jump button works for our AI, and it forgot how to finish 7 of our 16 levels. Instead of training a new one from zero, we let the old one keep practising. It had all 16 back in about four minutes. This is called transfer learning.

## Background

In Dragon Jump, the dragon runs by itself and you only choose when to jump. Our AI learned that in [[Dragon Jump AI Randomness#✅ Random rooms|random rooms]] and on the game's 16 levels. It took about an hour, and 60 million decisions to jump or not.

What it learned is stored in its **weights**: a long list of numbers that say how much everything it sees should count. Training from zero means starting with random weights. **Transfer learning** means starting with the weights of an AI that already knows something similar. If you can ride a bike, you don't learn a motorbike from nothing.

## The problem

A player who holds jump gets one jump, and has to let go and press again for the next one. Our AI didn't have to. By holding the button, it jumped again as soon as it landed.

We wanted the same rule for both, so we changed the AI's button. The AI that finished all 16 levels now finished 9, and it cleared 76% of new rooms instead of 95%.

## What we tried

We trained with the new button in three ways, for 10 million decisions each:

1. **From zero:** random weights, as if the old AI didn't exist.
2. **With a teacher:** also random weights, but at first it's also pushed to press what the old AI would press. The teacher goes quiet after 3 million decisions.
3. **Going on from the old AI:** a copy of its weights, which then keeps practising.

## What happened

New rooms are 900 rooms that none of them ever practised, with one try each. The 16 levels were part of the practice.

|                | New rooms after 2 minutes | New rooms at the end | All 16 levels for the first time |
| -------------- | ------------------------: | -------------------: | -------------------------------: |
| From zero      |                       77% |                  92% |                 after 14 minutes |
| With a teacher |                       79% |                  94% |                  after 5 minutes |
| Going on       |                   **94%** |              **95%** |              **after 4 minutes** |

It isn't a fair race, because the old AI already had an hour of practice behind it. But that's the point: we only had to pay for that hour once.

## New inputs

An AI has a fixed list of things it can see. What if we want to add one?

The new inputs go at the end of the list, and their weights start at **zero**. Zero times anything is zero, so at first the AI plays exactly as before. While it practises, those weights can grow if the new inputs turn out to be useful.

We tried it with 98 extra inputs, next to the 440 it had. They say which way the bounce pads push:

|                 | New rooms | Our 16 levels |
| --------------- | --------: | ------------: |
| Just added      |       95% |            16 |
| After 1 minute  |       88% |            16 |
| After 2 minutes |       94% |            16 |
| After 5 minutes |       95% |            16 |

So we can add inputs without losing what it knows. But it didn't get better at rooms with bounce pads either: 80% before, 79% after.

## Where it breaks

- **It may ignore what you add.** In October we gave [[Dragon Jump AI Inputs#❌ Feelers for an AI that already knew the level|feelers to an AI that already knew its level]]. It hardly used them and got slower. If the old way of playing still works, there's little reason to learn a new one.
- **It can forget.** We also let [[Dragon Jump AI Fine-Tuning#❌ Letting the copy practise on its own|an earlier AI practise on its own]], and it lost the level it could finish.
- **Old habits stay.** If the goal itself changes, the AI first has to unlearn what used to be right. We haven't tested that yet.

One thing we did differently this time: PPO, the method we train with, has a second network that guesses how well things are going, and the AI learns from those guesses. The old AI's second network wasn't saved. A new one knows nothing, so its first guesses would teach a good player bad things. We let it watch for 300,000 decisions before it had a say. We didn't try it without that, so we can't say how much it helped.

## Try it yourself

1. Save everything after a training, also the parts you only need for training.
2. Test the old AI on the new problem before you train. That's the number to beat.
3. New inputs go at the end of the list, with their weights at zero.
4. Keep the old exercises in the practice, so it doesn't forget them.
5. Also train one from zero, or you won't know if going on was worth it.

## Next

Give it something it can't solve with what it already sees. Only then will we know if it learns to use an input it's given later. If it doesn't, the teacher is plan B: a new AI that has the input from its first day, and still learns from the old one.

## Full notes

All numbers are from training logs of December 30, 2026, with one training of each kind, so a difference of a point or two can be luck. The minutes are for playing and learning, without the tests in between, while other trainings ran on the same PC. The network has two layers of 512 neurons and trains with [[Dragon Jump AI Training#✅ PPO on random rooms|PPO]]. The AI with the extra inputs went on from the third one in the first table, for another 3 million decisions. The same training without extra inputs ended at 94%, so the extra inputs made no real difference. Learning from a teacher like this is called distillation.
