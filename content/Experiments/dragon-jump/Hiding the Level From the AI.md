---
tags:
  - dragon-jump-experiments
  - written-with-ai
status: worked
date: 2026-12-30
checked: 2026-12-30
draft: false
---

# We hid the level from our AI

**In short:** we trained small AIs to play Dragon Jump, some that could see the level and some that couldn't. On a level they had never seen, both did equally well. Seeing the level only helped on levels they had already practised.

## The game

In Dragon Jump, the dragon runs by itself and you only choose when to jump. [[One Specialist Per Level|Our AI]] learned by copying recorded runs on the game's 16 levels. It finished all of them, but only 6 of 10 tiny test levels it had never seen. So does it read the level in front of it, or does it remember the levels?

## What we tried

1. We took the 29,081 recorded moments our AI had learned from. Each one says what the AI could see, and whether jump was pressed.
2. We trained small AIs to press the same button. Some got everything our AI gets: the tiles around the dragon, the lines that measure how far away things are, the way to the exit. The others only knew how the dragon itself is doing: how fast it moves, whether it touches the floor, a wall or the ceiling, how far into a jump it is, and whether jump is held.
3. We tested them on new runs of levels they had practised, and then on a level they had never seen. For that second test we left one level out of the practice, and we did it again for every level.

## What happened

This is how often they pressed the right button. Pressing at random would give 50%.

|                              | Sees the level | Doesn't see it |
| ---------------------------- | -------------: | -------------: |
| New runs on levels they know |            82% |            74% |
| A level they never saw       |            71% |            72% |

On levels they knew, seeing the level helped. On a new one it made no difference. AIs as big as the one in the game gave the same answer: 70% with the level, 73% without.

## What it means

The AIs didn't learn to read a level. They learned what to press in the exact spots they had practised, and that's no use in a new place. This is [[Overfitting and Underfitting|overfitting]]: learning the lessons by heart.

It also means these 16 levels can't tell us what the AI should see. We tried ten different lists of inputs, and on a new level they all ended up within two points of each other. First it needs many more levels to practise on. So that's what we did next.

## What we did next

We let an AI practise in [[Dragon Jump AI Randomness#✅ Random rooms|random rooms]], a new one for every try, so there was nothing to learn by heart. With enough different rooms, seeing the level does matter. An AI that only knows where the dragon is and which way the exit is clears 39% of new rooms. One that sees the level clears up to 86%. And now we [[Dragon Jump AI Inputs#What it should see|can tell which inputs help]].

## Where it breaks

We counted button presses in recorded runs, not finished levels. An AI can press the right button nine times out of ten and still die on the tenth. And one of the 16 levels had too few recorded moments to be tested on its own, so the second row is about the other 15.

## Try it yourself

You can do this with any AI that learns from data:

1. Train it, and test it on something it has never seen: a new level, a new customer, a new month.
2. Take away the input you think matters most. Train it again and run the same test.
3. If the score doesn't drop, your AI wasn't using that input on new data. Get more varied data before you add more inputs.

## Full notes

The recordings are from [experiment 0130 in PLaiGROUND](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments/0130_distill_campaign_student). The small AIs had two layers of 128 neurons and went over the data 15 times, and we trained each one three to five times. Pressing and not pressing count the same in the scores, and so does every level. How we use the same trick to pick inputs: [[Dragon Jump AI Speed#✅ Trying inputs out on recordings|trying inputs out on recordings]].
