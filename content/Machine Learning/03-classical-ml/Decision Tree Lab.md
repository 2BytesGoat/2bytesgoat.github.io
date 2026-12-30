---
tags:
  - classical-ml
  - written-with-ai
draft: false
date: 2026-04-23
---

# Lesson 3 lab - Train a decision tree

> [!abstract] You'll be able to ...
> Train a decision tree with scikit-learn, read its output, and use the knobs that stop it from memorizing.

**Time:** 15 min · **Needs:** [[Decision Tree]]

## What you need

- Python with `scikit-learn` installed
- `X`: a table of observations (one row per decision, one column per feature - for Dragon Jump that's the 58-value vector from [[How to DragonJump]])
- `y`: the action taken in each row (0 = don't jump, 1 = jump)

> [!info] About the Dragon Jump data
> The example tree in [[Decision Tree]] was trained on an older 57-value recording. The current default observation has 58 values, and the course dataset is being refreshed to match. Any numeric table with a category to predict works for following along.

## Starter code

If one label shows up way more than the others, `class_weight="balanced"` is worth a shot - otherwise the tree can get away with always voting the common one.

```python
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split

# X = your feature matrix, y = labels
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = DecisionTreeClassifier(
    max_depth=4,
    min_samples_leaf=10,
    # class_weight="balanced",  # uncomment if classes are imbalanced
)

model.fit(X_train, y_train)
accuracy = model.score(X_test, y_test)
print(f"Accuracy: {accuracy:.2f}")
```

## Reading the tree

- Every box in the diagram in [[Decision Tree]] is a question like `feature <= threshold`. **True** goes left, **False** goes right.
- `samples` is how many training rows reached that box; `[a, b]` is how many chose action 0 and action 1.
- `gini` measures how mixed the box is: `0` means every sample there chose the same action (a pure box), `0.5` means a 50/50 split for two actions.
- A **leaf** is the final prediction: the majority action in that box.

## Anti-overfitting knobs (the important ones)

When a tree memorizes training data, it looks smart in training and goofy in production.

Common control knobs:

- `max_depth` - limits the number of branches a tree can have
- `min_samples_split` - minimum samples to create a new split
- `min_samples_leaf` - minimum samples in each final leaf
- `max_leaf_nodes` - limits total number of leaves

If training performance is great but [[Train vs Test vs Validation|validation]] drops, your tree is probably [[Overfitting and Underfitting|overfitting]].

## Try it

1. Print `model.score(X_train, y_train)` and compare it with the test accuracy. Which one is higher?
2. Set `max_depth=2`, rerun, then try `max_depth=20`. What happens to the gap between train and test accuracy?
3. Plot or print `model.feature_importances_` - which inputs does the tree lean on most?

## Check yourself

- What does `max_depth=4` limit?
- Training accuracy is 1.00 and test accuracy is 0.62. What happened, and which knob would you try first?

<details>
<summary>Answers</summary>

1. The tree can ask at most 4 questions down any path.
2. The tree memorized the training data (overfit). Lower `max_depth`, or raise `min_samples_leaf` / `min_samples_split` to force simpler rules.

</details>

## Where next

- Backward: [[Decision Tree]]
- Forward: Lesson 4 - [[Train vs Test vs Validation]]
