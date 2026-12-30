---
tags:
  - ml-foundations
  - written-with-ai
draft: false
date: 2026-08-30
---

# Machine Learning Crash Course

Suitable for beginners with coding experience. A hands-on approach on how machine learning and neural networks work.

The whole course is one project: **train an AI to play [[How to DragonJump|Dragon Jump]]**. You start with a random agent, then teach an AI with examples, then with rewards.

## How this course works

Every lesson has the same shape:

1. **Read** the idea (about 10 minutes).
2. **Do** one small thing you can run.
3. **Try it** with a quick change of your own.
4. **Check yourself** - a question or two to see if it stuck.
5. Move to the next lesson.

Do them in order. A lesson assumes the one before it. The reference shelf at the bottom is for looking things up, not for reading front to back.

## The path

| # | Lesson | By the end you can | Status |
|---|---|---|---|
| 0 | Play the game | Feel the one-button loop: the dragon runs by itself, you only decide when to jump | Live - just play a few runs |
| 1 | Your first brain: a random agent | Get the game and Python talking, and watch an agent jump at random | Read [[How to DragonJump]] (setup + what the AI sees) |
| 2 | Hand-written rules: the if-else agent | Feel why hardcoded rules get ugly fast | Not written yet |
| 3 | Your first decision tree | Explain how a tree turns examples into if-else, and train one | [[Decision Tree]] then [[Decision Tree Lab]] |
| 4 | Train vs test | Grade an AI honestly and explain why ours failed on new rooms | [[Train vs Test vs Validation]], [[Overfitting and Underfitting]], [[One Specialist Per Level]] |
| 5 | Wisdom of crowds: random forest | Train a better model with the same data | [[Random Forest]] |
| 6 | Predicting a number and its loss | Use weights, bias, MSE and MAE | [[Linear Regression]], [[Loss Functions]] |
| 7 | From a neuron to a small network | Build your first multilayer perceptron | Not written yet |
| 8 | Learning by playing (optional) | Know the three ways we trained Dragon Jump: NEAT, PPO and DQN | [[One Specialist Per Level]] |

## Checkpoints

Tick them off as you go. If you can't explain one out loud, go back to that lesson.

- [ ] **0:** I can say what the player controls and what the dragon does on its own.
- [ ] **1:** I can run the random agent and I know how many values the AI sees (58 in the default view).
- [ ] **3:** I know what the root question of a tree means, and I trained one in the lab.
- [ ] **4:** I can explain why an AI that scores 16/16 on its training levels can still fail new ones.
- [ ] **5:** I can explain why many trees beat one tree.
- [ ] **6:** I can say what MSE punishes harder than MAE, and what the weights and bias do.

## The reference shelf

Look these up when a lesson mentions them. They are background, not homework.

- [[AI vs ML vs DL]] - what the three terms actually mean
- [[Data Types for AI]] - images, text, tables and time series, and how each is modelled
- [[Picking the Right AI]] - when a problem needs ML at all, and which kind
- [[Transfer Learning]] - starting from a model that already knows something, instead of from zero
- [[How to DragonJump]] - the full setup guide and the current observation/reward contract

## Advanced

You don't need these for the course. They're here for when you're curious about what comes after.

- [[LoRA]] - teaching a big model something new with a small add-on

## Finish

Once you have an AI that plays, the game is to get the best time on a level it has never seen. When you're done, read [[One Specialist Per Level]] to see how much work that actually took us - and what we got wrong along the way.
