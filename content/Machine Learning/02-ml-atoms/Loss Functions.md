---
tags:
  - ml-atoms
  - written-with-ai
draft: false
date: 2024-09-03
---

# Loss Functions

# TL;DR

<details>
	<summary>Show Summary</summary>
	<p>A <strong>loss function</strong> turns all the mistakes an AI makes into one number. Small is good, and training tries to make it smaller. When the AI predicts a number, the two usual picks are <strong>MAE</strong> (every miss counts for what it is) and <strong>MSE</strong> (big misses count a lot more).</p>
</details>

Your friend Roger wants to take you to a coffee shop you've never been to. He won't tell you where it is, he only says "hot" when you're getting closer and "cold" when you're moving away. You take a few steps, ask Roger, and take a few more. When he says "boiling hot", you've found your coffee.

An AI learns in a similar way, and the **loss function** is its Roger. It compares what the AI guessed with the right answer, and gives back one number that says how wrong it was.

## An example

Say we have an AI that guesses how many minutes it takes to walk to a café. We try it on four of them:

| café     | AI's guess | real time | off by |
| -------- | ---------: | --------: | -----: |
| park     |          5 |         4 |     +1 |
| station  |          6 |         8 |     -2 |
| corner   |         10 |         9 |     +1 |
| old town |          9 |        15 |     -6 |

How wrong is it overall? You could take the average of the last column, but then the pluses and minuses cancel each other out. An AI that's 10 minutes over and then 10 minutes under would look perfect.

So we first have to get rid of the minus. There are two usual ways to do it.

## MAE: drop the minus

You ignore the sign and take the average. This is called **Mean Absolute Error**:

(1 + 2 + 1 + 6) / 4 = **2.5**

It's easy to read: on average, the AI is 2.5 minutes off.

$$
\text{MAE} = \frac{1}{n} \sum_{i=1}^{n} |\hat{y}_i - y_i|
$$

In the formula, $\hat{y}$ is the guess, $y$ is the right answer and $n$ is how many examples you have.

## MSE: square it

You multiply every miss by itself, and then take the average. A minus times a minus is a plus, so the sign goes away too. This is called **Mean Squared Error**:

(1 + 4 + 1 + 36) / 4 = **10.5**

$$
\text{MSE} = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2
$$

This one isn't in minutes anymore, so 10.5 doesn't tell you much on its own. You use it to compare: if it goes down, the AI got better.

## Which one to pick

Look at what the old town café does to each score:

![[loss-one-big-miss.png|The four misses as bars. With absolute error the big miss is 6 out of 10, with squared error it is 36 out of 42|700x408]]

With MSE, that one café is almost the whole score. So the AI will work hardest on fixing it.

|                       | MAE                                   | MSE                                      |
| --------------------- | ------------------------------------- | ---------------------------------------- |
| **A miss of 6 costs** | 6                                     | 36                                       |
| **Pick it when**      | some of your data is wrong or weird   | a big miss is much worse than small ones |
| **Watch out for**     | it doesn't care more about big misses | one broken example can take over         |

## In Python

```python
guesses = [5, 6, 10, 9]
answers = [4, 8, 9, 15]

misses = [guess - answer for guess, answer in zip(guesses, answers)]

mae = sum(abs(miss) for miss in misses) / len(misses)  # 2.5
mse = sum(miss**2 for miss in misses) / len(misses)  # 10.5
```

## How training uses it

After every round of guesses, training changes the AI's numbers a little, in the direction that makes the loss smaller. In [[Linear Regression]], those numbers are **W** and **B**. Then it guesses again, and so on, until the loss stops going down.

This is also why we take the average. If you changed direction after every single thing Roger says, you'd [zigzag all over the place](https://www.tiktok.com/@igreenscreenthings/video/7398558205430877482?is_from_webapp=1). It's better to take a few steps, listen to all of it, and then decide where to go.

> [!warning] A small loss isn't always good news
> The loss only tells you how well the AI does on the examples you gave it. It might have learned them by heart. To find out, check it on examples it has never seen: [[Train vs Test vs Validation]].
