---
tags:
  - ml-foundations
  - written-with-ai
draft: false
date: 2026-08-30
---

# Machine Learning Crash Course

This is a recipe for getting into machine learning: six lessons, in order, with the easy methods first. You need some coding experience, but no machine learning. If the words are new to you too, read [[AI vs ML vs DL]] before you start.

The whole course is one project: **an AI that plays Dragon Jump**, a game with one button.

There are many more ways to build an AI than the ones in here. Don't worry about them yet. When you're done, the [[ML Algorithm Picker]] has the rest, and you can explore on your own.

## The recipe

Tick off a lesson when you can explain it out loud. If you can't, go back to it.

<div class="recipe">

1. [ ] **Play the game** Do a few runs of [Dragon Jump](https://2bytesgoat.itch.io/dragon-jump), it's free in the browser. The dragon runs by itself, you only decide when to jump.

   _You're done when you can say what you control, and what the dragon does on its own._

2. [ ] **Let a random AI play it** [[How to DragonJump]] shows how to connect the game to Python, and what an AI gets to see. The setup takes the longest of all the lessons. If you get stuck, go on without it: the next ones also work with any other table of data.

   _You're done when an AI presses jump at random, and you know what the 58 numbers it sees are about._

3. [ ] **Train your first AI** A [[Decision Tree]] learns its own if-else questions from examples. Read how it works, then train one in the [[Decision Tree Lab]].

   _You're done when you trained a tree, and you can say what its first question means._

4. [ ] **Check if it really learned** An AI can learn the answers by heart. [[Overfitting and Underfitting]] shows what that looks like, and [[Train vs Test vs Validation]] how to catch it.

   _You're done when you can explain why an AI that finishes every level it practised can still fail a new one._

5. [ ] **Get a better AI from the same data** One tree is easy to fool. A [[Random Forest]] trains many different ones and lets them vote.

   _You're done when you can explain why many trees beat one._

6. [ ] **Predict a number** Until now, the answer was "jump" or "don't jump". [[Linear Regression]] guesses a number, and [[Loss Functions]] say how wrong the guess was.

   _You're done when you can say what the weights and the bias do, and why one big miss hurts more with MSE than with MAE._

</div>

## Explore on your own

Those were the basics. From here on, there's no fixed order:

- **Try another method.** The [[ML Algorithm Picker]] asks what you want to do and what your data looks like, and shows you what to try.
- **Beat a new level.** Get the best time you can on a level your AI has never seen.
- **See how we did it.** [[One Specialist Per Level]] is how much work the AI in the game took us, and what we got wrong along the way.
