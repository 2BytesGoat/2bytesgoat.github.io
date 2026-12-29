---
title: Dragon Jump AI attempts
aliases:
  - Dragon Jump AI Attempts
tags:
  - dragon-jump-experiments
author: Giani & AI
status: mixed
date: 2026-12-29
checked: 2026-12-29
draft: false
---

**In short:** everything we've tried so far to teach an AI to play Dragon Jump - what worked, what didn't, and what nobody has tried yet. If you have an idea, look here first. If we already tried it, you'll see how it went.

In [[How to DragonJump|Dragon Jump]] the dragon runs by itself and you only choose when to jump. A level takes a few seconds. We want an AI that does the jumping, on any level, including ones it has never seen.

**Where we are:** the AI in the game finished all 16 levels it practised on, but only six out of ten small rooms, tiny test levels it had never seen. It [[Hiding the Level From the AI|learned those levels by heart]]. Then in December we changed how the dragon moves, and now the same AI finishes just 6 of the 16 levels. So there's another round of training coming, and we'd like it to go faster than the last one.

## What we did

A level goes through three steps:

1. **[[Dragon Jump AI Exploration|Explore]].** A few hundred tiny AIs play the level at once. The ones that do best are copied with small random changes and go again, until some of them reach the exit.
2. **[[Dragon Jump AI Training|Train]].** A bigger AI practises the level thousands of times, starting from spots the explorers passed through, and gets points for finishing fast. It becomes a specialist: good at one level, bad at the others.
3. **[[Dragon Jump AI Fine-Tuning|Fine-tune]].** The game ships with only one AI, so we record the specialists playing and teach a single AI to press the same buttons. Then we repair the levels it got wrong.

Four more things affect all three steps: [[Dragon Jump AI Inputs|what the AI sees]], [[Dragon Jump AI Randomness|how much randomness it gets]], [[Dragon Jump AI Rules|the rules it plays by]] and [[Dragon Jump AI Speed|how fast we can train]].

## What worked

- [[Dragon Jump AI Randomness#✅ Starting from the middle of a level|Starting from the middle of a level]], not only from the beginning. On level 1-6 the AI went from finishing 11 of 32 starting spots to all 32.
- [[Dragon Jump AI Training#✅ Showing it good runs while it practises|Showing it good runs while it practises]]. On level 1-4 it hadn't finished once in 310 tries from the normal start. With 21 good runs to learn from, it got there.
- [[Dragon Jump AI Training#✅ DQN, learning more often|Learning more from the same practice]]. The AI used to adjust itself 3,900 times in a million steps and never learned level 1-1. With 123,000 adjustments and a bigger memory, it did.
- [[Dragon Jump AI Exploration#✅ Protecting the fast ones|Protecting the fast explorers]]. Slow and safe runs score well, so without help the fast ones die out.
- [[Dragon Jump AI Rules#✅ Letting it hold the button|Letting it hold the jump button]]. It couldn't, and that made level 1-4 a lot harder than it is.
- [[Dragon Jump AI Fine-Tuning#✅ Asking the specialist on the spot|Asking the specialist for help]]. When the single AI got lost on level 1-3, that took it from 5.23 seconds back to 3.27.
- [[Dragon Jump AI Rules#✅ Testing every saved version|Testing every saved version]], because the last one is rarely the best.
- [[Dragon Jump AI Rules#✅ Testing in 200 rooms instead of ten|Testing in 200 rooms instead of ten]]. With ten, a few lucky rooms decide which AI looks better.
- [[Dragon Jump AI Speed#✅ Many dragons in one game|Running 64 dragons at once]], eight in each of eight games.
- [[Dragon Jump AI Speed#✅ Trying inputs out on recordings|Trying inputs out on recordings]]. Ten versions in ten minutes, without opening the game.

## What didn't work

- [[Dragon Jump AI Training#🟡 One AI, level after level|Teaching one AI level after level]]. It forgets. One AI held the first four levels, and learning the fifth cost it the fourth.
- [[Dragon Jump AI Fine-Tuning#🟡 Fixing one starting spot at a time|Repairing lots of small things]]. Fixing one spot kept breaking another. Level 1-8 alone took five repairs.
- [[Dragon Jump AI Fine-Tuning#🟡 Swapping the first copy for the second|Giving it more to look at, so it copes with new rooms]]. It does a little better when a room has a lot going on, but it trips over simple ones. With one thing in the way, the old AI cleared 89 rooms out of 100 and the new one 66.
- [[Dragon Jump AI Training#🟡 Paying more for speed|Paying more points for speed]] on a level it already runs well. The fast run came up about once in 3,000 tries, too rarely to become a habit. On some slow levels it did help.
- [[Dragon Jump AI Inputs#❌ Feelers for an AI that already knew the level|Adding new senses to an AI that already knows the level]]. It got slower, and failed in places it used to handle.
- [[Dragon Jump AI Inputs#🟡 Eight feelers that start too high|Feelers that start too high]]. The AI measures how far away things are, but it looks right over single blocks and spikes.
- [[Dragon Jump AI Inputs#❌ Treating the tiles like a picture|Treating the tiles like a picture]]. More complicated, and no better than a plain list.
- [[Dragon Jump AI Rules#❌ Deciding twice as often|Deciding twice as often]], half-way through. Everything the AI knew was tied to the old rhythm.
- [[Dragon Jump AI Fine-Tuning#❌ Letting the copy practise on its own|Letting the finished AI practise on its own]]. It forgot how to finish the level.
- [[Dragon Jump AI Speed#❌ Another physics engine|Another physics engine]] to train faster. We tried two and neither was worth it.

## What we haven't tried

- [[Dragon Jump AI Randomness#💡 Random rooms|Training one AI on random rooms]], instead of a specialist per level. That's the plan for the next round, together with test rooms it never practises on.
- [[Dragon Jump AI Randomness#💡 Flipping the levels|Flipping the levels]] left to right, which gives us twice as many for free.
- [[Dragon Jump AI Inputs#💡 Seeing further|Letting it see further]]. It sees 3 tiles around it, and 77% of its jumps land outside that.
- [[Dragon Jump AI Inputs#💡 A shorter list|Cleaning up what it sees]]. A list with a third of the numbers did just as well on recordings.
- [[Dragon Jump AI Inputs#💡 A bit of memory|Giving it a bit of memory]], so it knows how long it has been holding jump.
- [[Dragon Jump AI Rules#💡 Points for running in circles|Fixing the points]], so running in circles doesn't pay. Today a messy 17-second run can score more than a clean one of 5 seconds.
- [[Dragon Jump AI Speed#💡 Speeding up the learning part|Speeding up the learning part]]. About two thirds of a training run is the AI adjusting itself, not the game.

## The details

For the story of the AI that's in the game, read [[One Specialist Per Level]]. The raw notes are 134 numbered experiments [on GitHub](https://github.com/2BytesGoat/PLaiGROUND/tree/neat/experiments), and the pages below link to the ones they talk about.

There's one page per topic, with everything we tried on it. The marks mean:

- ✅ it worked and we use it
- 🔁 it worked, then something better replaced it
- 🟡 it half worked
- ❌ it didn't work, skip it unless you have a new reason
- 💡 not tried yet
