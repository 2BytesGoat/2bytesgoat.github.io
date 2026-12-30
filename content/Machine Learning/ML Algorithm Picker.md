---
tags:
  - ml-foundations
  - written-with-ai
draft: true
date: 2026-12-30
---

These are the usual ways to build an AI, sorted by the question they answer. You pick in two steps: what do you want to know, and what does your data look like?

> [!tip] Too many to choose from?
> Start with [[Guides#The recipe|the recipe]]. It takes you through the easy ones, one lesson at a time. Then come back and explore on your own.

## 1. What's your question?

The bright ones have a page here, the others don't have one yet.

<div class="ml-map">

- **[[Learning Paradigms#1. Supervised Learning|Supervised]]** _you have the answers_
  - **Which group is it?** _classification_
    - [[Decision Tree]]
    - [[Random Forest]]
    - Logistic Regression
    - Naive Bayes
    - K-Nearest Neighbours
    - Support Vector Machine
    - Neural Network
  - **What number is it?** _regression_
    - [[Linear Regression]]
    - [[Decision Tree#Regression tree|Regression Tree]]
    - [[Random Forest]]
    - Lasso Regression
    - Neural Network
- **[[Learning Paradigms#2. Unsupervised Learning|Unsupervised]]** _no answers, find patterns_
  - **What belongs together?** _clustering_
    - K-Means
    - DBSCAN
  - **What can we leave out?** _dimensionality reduction_
    - PCA
    - ICA
    - Autoencoder
  - **What do people buy together?** _association_
    - Apriori
    - FP-Growth
  - **What doesn't fit?** _anomaly detection_
    - Z-Score
    - Isolation Forest
- **Semi-supervised** _only a few answers_
  - **What are the missing answers?** _pseudo-labels_
    - Self-Training
    - Co-Training
- **Self-supervised** _the data is the answer_
  - **What's in the hidden part?**
    - [[JEPA]]
    - Masked Autoencoder
    - Next word (language models)
- **[[Learning Paradigms#3. Reinforcement Learning|Reinforcement]]** _learn by trying_
  - **What should I do now?** _model-free_
    - [[Dragon Jump AI Training#PPO|PPO]]
    - [[Dragon Jump AI Training#DQN|DQN (Q-learning)]]
  - **What happens if I do this?** _model-based_
    - World Models (learn the rules)
    - AlphaZero (knows the rules)

</div>

## 2. What's your data?

Several methods can answer the same question. Your data tells you which one to try first. [[Data Types for AI]] explains each kind.

| Your data | Start with | If that's not enough |
|---|---|---|
| **Tables** | [[Decision Tree]], then [[Random Forest]] | boosted trees, or a neural network |
| **Time series** | the same as last time, then the table methods on the last few values | a network with memory |
| **Images** | a network that already knows photos, with [[Transfer Learning]] | training more of that network |
| **Video** | one image at a time | several images in a row, or a network with memory |
| **Text** | a language model with a good prompt | fine-tuning one, for example with [[LoRA]] |
| **A game or simulator** | rules you write yourself | [[Dragon Jump AI Training#PPO\|PPO]] or [[Dragon Jump AI Training#DQN\|DQN]] |

> [!example] How many coffees will you sell tomorrow?
> "How many" is a number, so it's **regression**. Sales per day come in order, so your data is a **time series**. Start by guessing the same as last week, then see if a random forest on the last few days does better.

Not sure if you need AI at all? [[Picking the Right AI]] starts with that question.
