---
tags:
  - ml-foundations
author: Giani
draft: false
date: 2026-08-30
---

# Machine Learning Crash Course

Suitable for beginners with coding experience. A hands-on approach on how machine learning and neural networks work.

> [!info] How to read this page
> Lessons with a link are live. Topics without a link are planned and don't have a post yet - they'll come as the course grows.

## **Phase 1** - Rules and Data (the basics)

### **Session 1** - What's Machine Learning

**Topics**

- [[AI vs ML vs DL]] - understand the difference between these acronyms
- [[Picking the Right AI]] - what tasks can AI solve and when to use each
- Setup [[How to DragonJump|Dragon Jump]] - setting up your Dragon Jump environment
- Running a random agent - once the environment is set up we run an AI that only does random inputs (see the smoke test in the Dragon Jump setup)

**Optional Homework**

- Building an If-Else agent - read the documentation on what the signals do and try to make an AI that can finish the first level using only if-else statements

### **Session 2** - Imitation Learning

**Topics**

- [[Learning Paradigms|Supervised Learning]] - what is it and how we do it
- [[Decision Tree|Decision Trees]] - how do they work
- [[Overfitting and Underfitting|Overfitting]] - what is it and how to catch it
- Recording gameplay from Dragon Jump - how to record and read gameplay (coming soon)
- Training decision trees - how to train decision trees using scikit-learn (coming soon)

**Optional Homework**

- Explore decision trees - record more data and train more models to see if you can improve the AI

### **Session 3** - Wisdom of Crowds

**Topics**

- [[Random Forest]] - how they compare to decision trees
- Feature engineering - how to make AIs borrow your wisdom (i.e. distance to nearest spike) (coming soon)
- Comparing results - metrics that enable you to choose the best performer (coming soon)
- Training random forests - how to train a random forest using scikit-learn (coming soon)
- Matplotlib basics - how to visualize results using matplotlib (coming soon)

**Optional Homework**

- Compare approaches - see which AI behaves better and after how many examples

# **Phase 2** - Neural Networks

### **Session 4** - Intro to Deep Learning

**Topics**

- [[Linear Regression]] - predicting a number; same backbone as one neuron before activations
- What are activation functions - nonlinearity to describe complex functions (coming soon)
- What are [[Loss Functions|losses]] and optimisers - the things that make deep learning algorithms learn
- Running a single-layer network - familiarizing yourselves with PyTorch (coming soon)

**Optional Homework**

- Experimenting with parameters - try out a different number of neurons

### **Session 5** - Adding temporal information

**Topics**

- Adding hidden layers - multilayer perceptron and why activations matter (coming soon)
- The problem of single-frame states - will it learn better with temporal data (coming soon)
- Running a multi-layer network - enabling the AI to develop complex functions (coming soon)
- Stacking states - giving your AI temporal information (coming soon)

**Optional Homework**

- Experiment with parameters - try out different architectures

## **Finish** - Let's compete

This is the final session in the series, where we'll compete for the best time on an unseen level of the game. We do lessons learned and decide where to go next.

## Going further

- [[Train vs Test vs Validation]] - how to grade your AI honestly
- [[One Specialist Per Level]] - what happened when we trained an AI on all 16 Dragon Jump levels
