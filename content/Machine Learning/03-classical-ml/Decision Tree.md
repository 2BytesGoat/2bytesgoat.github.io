---
tags:
  - classical-ml
  - written-with-ai
draft: false
date: 2026-04-23
---

# Lesson 3 - Your first decision tree

> [!abstract] You'll be able to ...
> Explain how a decision tree turns examples into nested if-else rules, and read a real tree trained on Dragon Jump states.

**Time:** 10 min read · **Needs:** [[How to DragonJump]]

## The idea

It's basically an algorithm that generates nested `if-else` statements based on the data you give it. So instead of you having to do hand-written rules, you plug them into this algorithm and it makes them from examples.

> **How hard can Machine Learning be?** _said that Mr. Bean-looking friend while watching you do if-else statements with extra steps_

## How it works

Imagine you want to build an AI that helps you decide whether you should take an umbrella. First, you'll need to define what information you have access to and what you want to predict.

Your features (things that help you take the decision) can be:

- humidity
- chance of rain
- wind

The prediction target (sometimes called **y**) is:

- it will rain
- it will NOT rain

Then, you'll then keep a journal of weather conditions and what in fact happened that day.

Finally, you plug the information from your journal into the decision tree. It will then:

1. build multiple conditions for each feature
2. check which condition is able to best classify your data
3. if the classification is not satisfactory, add another condition on top

Once it's done, you'll be able to go through the chain of `if-else` statements to determine if you should take your umbrella or not.

## A real tree

In your [[How to DragonJump|Dragon Jump]] setup, each decision you feed the tree an observation vector and it guesses an `action`.

The current default observation is **58 inputs** total:

- **7×7** game grid flattened (49 numbers)
- plus **9** small extras: direction to the exit (2), distance to the exit along the flow field (1), velocity direction (2), floor/wall flags (2), progress to jump peak (1), has power-up (1)

Below is an example of an AI using decision trees: each box is a question, **True** / **False** is left / right, and the `[a, b]` counts are how many training samples landed there for each action. It was trained on an older recording of the **57-value** vector (before the flow-field distance was added), so the extra feature isn't among its questions, but the shape of the tree is the same.

```mermaid
flowchart TD
    R{"perc_to_peak <= 0.162<br/>gini 0.487 · samples 240 · [139, 101]<br/>class action_0"}
    L1L{"grid[3][0] <= 0.5<br/>gini 0.402 · samples 183 · [132, 51]<br/>class action_0"}
    L1R{"dir_y <= -0.923<br/>gini 0.215 · samples 57 · [7, 50]<br/>class action_1"}
    L2LL{"grid[3][6] <= 0.5<br/>gini 0.358 · samples 167 · [128, 39]<br/>class action_0"}
    L2LR{"dir_y <= -0.85<br/>gini 0.375 · samples 16 · [4, 12]<br/>class action_1"}
    L2RL{"grid[6][0] <= 0.5<br/>gini 0.5 · samples 12 · [6, 6]<br/>class action_0"}
    L2RR{"grid[5][4] <= 0.5<br/>gini 0.043 · samples 45 · [1, 44]<br/>class action_1"}

    F1["Leaf · gini 0.275 · n=140<br/>[117, 23] → action_0"]
    F2["Leaf · gini 0.483 · n=27<br/>[11, 16] → action_1"]
    F3["Leaf · gini 0.0 · n=3<br/>[3, 0] → action_0"]
    F4["Leaf · gini 0.142 · n=13<br/>[1, 12] → action_1"]
    F5["Leaf · gini 0.49 · n=7<br/>[4, 3] → action_0"]
    F6["Leaf · gini 0.48 · n=5<br/>[2, 3] → action_1"]
    F7["Leaf · gini 0.0 · n=41<br/>[0, 41] → action_1"]
    F8["Leaf · gini 0.375 · n=4<br/>[1, 3] → action_1"]

    R -->|True| L1L
    R -->|False| L1R
    L1L -->|True| L2LL
    L1L -->|False| L2LR
    L1R -->|True| L2RL
    L1R -->|False| L2RR
    L2LL -->|True| F1
    L2LL -->|False| F2
    L2LR -->|True| F3
    L2LR -->|False| F4
    L2RL -->|True| F5
    L2RL -->|False| F6
    L2RR -->|True| F7
    L2RR -->|False| F8
```

Not perfect. Still super useful, and you can inspect exactly why it picked each action. The root question, for example, asks "am I early in my jump (`perc_to_peak <= 0.162`)?" before it looks at anything else.

## What makes a "good split"

At each step, the algorithm tries a bunch of possible splits and picks the one that separates outcomes best.

For classification, you'll usually hear terms like:

- Gini impurity
- entropy / information gain

For regression, you'll usually hear:

- mean squared error reduction

If you want to dive deeper, check out [StatQuest](https://www.youtube.com/@statquest):

- The series on Decision and Classification Trees - [YouTube - Part 1](https://www.youtube.com/watch?v=_L39rN6gz7Y) and [YouTube - Part 2](https://www.youtube.com/watch?v=wpNl-JwwplA)
- Regression Trees, Clearly Explained - [YouTube](https://www.youtube.com/watch?v=g9c66TUylZ4)

## Classification vs regression trees

### Classification tree

Use this when your output is a category:

- spam / not spam
- fraud / not fraud
- cat / dog
- jump / don't jump

### Regression tree

Use this when your output is a number:

- house price
- energy consumption
- delivery time

> [!warning] Important
> For regression, a leaf’s prediction is usually the average of the **example numbers** it saw during training.
>
> **For example:** Say in your training data, three houses that landed on the same leaf sold for 200k, 220k, and 240k. A new house that lands there gets a guess around **220k** - the average of those sale prices.

## Why trees are awesome

- **Interpretability**: you can inspect the actual logic.
- **Low prep overhead**: often works without heavy feature scaling.
- **Non-linear behaviour**: can model decision boundaries that linear models miss.
- **Fast baseline**: gives you a quality reference quickly.

## Where they struggle

- They can **[[Overfitting and Underfitting|overfit]]** if you let them grow too deep.
- Small data changes can produce a different tree (they're kinda unstable).
- A single tree can get outperformed by stronger ensemble methods.
- Trees care about order on numbers. If you slap `0, 1, 2` on categories that aren't really ordered, it might still act like there's a trend. One-hot (or whatever your stack likes for real categorical) saves you the headache.

That's why people often move to Random Forests or Gradient Boosted Trees later - same idea, just many trees working together.

## Try it

Look at the diagram above. Pick the path a sample would take if `perc_to_peak` is low, `grid[3][0]` is empty and `dir_y` is high. Which action comes out, and how many training samples voted for it?

## Check yourself

- In one sentence: what does a decision tree produce?
- What is the difference between a classification tree and a regression tree?

<details>
<summary>Answers</summary>

1. Nested if-else questions chosen from the data, ending in a leaf that predicts a class or a number.
2. A classification tree predicts a category (jump / don't jump); a regression tree predicts a number and its leaf guesses the average of its training examples.

</details>

## Going deeper

- [StatQuest - Decision Trees](https://www.youtube.com/watch?v=_L39rN6gz7Y)
- Want to train one yourself, with code and the overfitting knobs? Go to [[Decision Tree Lab]].

## Where next

- Backward: [[How to DragonJump]] (Lesson 2)
- Forward: [[Decision Tree Lab]], then Lesson 4 - [[Train vs Test vs Validation]]
