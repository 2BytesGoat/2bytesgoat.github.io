---
tags:
  - ml-foundations
  - written-with-ai
draft: false
date: 2026-12-30
---

%%

How this page works. The reader picks a task, then their data, and gets a tree of methods from simple to hard. "Explore everything myself" shows all of it at once. Both come from the lists below, and `picker.inline.ts` only draws them. So to change the page, change the lists:

- Steps: the four levels of difficulty.
- Tasks: a task, its kinds of data, and for each of those the methods of step 1, 2, 3 and 4, with commas between them. Step 4 can be left out. The slanted text of a task is its name in the books. The slanted text of a kind of data is what to do before you start.
- Data: what each kind of data is.
- Methods: one line about each. When a method gets its own page, link it here, once. Then it's a link everywhere.

%%

Say what you want to do and what your data looks like, and you get the methods to try. The simplest comes first, the hardest last.

<div id="picker"><p class="wait">Loading the questions...</p></div>

New to all of this? [[Guides#The recipe|The recipe]] takes you through the easy methods, one lesson at a time. Not sure if you need AI at all? Start with [[Picking the Right AI]].

<div class="picker-source">

**How to use it**

- Start at the top, and stop at the first one that's good enough. To find out if it is, [[Train vs Test vs Validation|test it on data it has never seen]].
- Still not good enough? More or better data often helps more than a bigger AI.

**Steps**

1. **Beat this first** No AI yet. If yours can't beat this, it learned nothing.
2. **Easy** Trains in no time, or somebody trained it for you.
3. **Medium** Needs more data, more time or more tuning.
4. **Hard** Usually needs a lot of data and a good graphics card.

**Tasks**

- **Sort into groups** Is this email spam? _Classification, a kind of [[Learning Paradigms#1. Supervised Learning|supervised learning]]_
  - **Tables** Will this customer leave us?
    1. The Biggest Group
    2. Decision Tree, Logistic Regression, Naive Bayes, K-Nearest Neighbours
    3. Random Forest, Boosted Trees, Support Vector Machine, Self-Training
    4. Neural Network
  - **Time series** Is this person walking or running? _Make it a table: the average and the peaks of every few seconds become the columns._
    1. The Biggest Group
    2. Decision Tree, K-Nearest Neighbours
    3. Random Forest, Boosted Trees
    4. Convolutional Network, Network with Memory, Transformer
  - **Images** Is this a cat or a dog?
    1. The Biggest Group
    2. Ready-Made Model
    3. Transfer Learning, Self-Training
    4. Convolutional Network, Transformer
  - **Video** Did somebody just fall? _Start with single images. You only need more if it's about how things move._
    1. The Biggest Group
    2. One Image at a Time
    3. Transfer Learning, Network with Memory
    4. Video Network
  - **Text** Is this email spam? _Turn each text into numbers: count its words, or let a language model do it (an [[JEPA#First, what's an embedding?|embedding]])._
    1. A List of Words
    2. Naive Bayes, Logistic Regression, Language Model + Prompt
    3. Transfer Learning, Co-Training
    4. LoRA
  - **Sound** Which bird is singing? _Make a picture of it, a spectrogram. Then it works like an image._
    1. The Biggest Group
    2. Ready-Made Model
    3. Transfer Learning
    4. Convolutional Network, Transformer
- **Predict a number** How many coffees will we sell? _Regression, a kind of [[Learning Paradigms#1. Supervised Learning|supervised learning]]_
  - **Tables** What is this house worth?
    1. The Average
    2. Linear Regression, Lasso Regression, Regression Tree
    3. Random Forest, Boosted Trees
    4. Neural Network
  - **Time series** How many coffees will we sell tomorrow? _Make it a table: the last few values become the columns._
    1. The Last Value Again
    2. Moving Average, Linear Regression
    3. ARIMA, Random Forest, Boosted Trees
    4. Network with Memory, Transformer
  - **Images** How many people are in this photo?
    1. The Average
    2. Ready-Made Model
    3. Transfer Learning
    4. Convolutional Network, Transformer
  - **Video** How many push-ups was that? _Start with single images. You only need more if it's about how things move._
    1. The Average
    2. One Image at a Time
    3. Network with Memory
    4. Video Network
  - **Text** How many stars will this review give? _Turn each text into numbers: count its words, or let a language model do it (an [[JEPA#First, what's an embedding?|embedding]])._
    1. The Average
    2. Lasso Regression, Language Model + Prompt
    3. Transfer Learning
    4. LoRA
- **Find groups on its own** What kinds of customers do we have? _Clustering, a kind of [[Learning Paradigms#2. Unsupervised Learning|unsupervised learning]]_
  - **Tables** What kinds of customers do we have?
    1. Split by Hand
    2. K-Means
    3. DBSCAN, Hierarchical Clustering, Gaussian Mixture
    4. Autoencoder
  - **Time series** Which shops have the same kind of week? _Make it a table: every shop is a row, and every day is a column._
    1. Split by Hand
    2. K-Means
    3. DBSCAN, Hierarchical Clustering
    4. Autoencoder
  - **Images** Which of these photos belong together? _Turn each photo into numbers (an [[JEPA#First, what's an embedding?|embedding]]). A network that knows photos can do that._
    1. Split by Hand
    2. K-Means
    3. DBSCAN, Hierarchical Clustering
    4. Autoencoder, JEPA
  - **Text** What do people complain about? _Turn each text into numbers: count its words, or let a language model do it (an [[JEPA#First, what's an embedding?|embedding]])._
    1. Count the Words
    2. K-Means, Language Model + Prompt
    3. Topic Model, DBSCAN
- **Spot what doesn't fit** Is this payment fraud? _Anomaly detection, mostly [[Learning Paradigms#2. Unsupervised Learning|unsupervised learning]]_
  - **Tables** Is this payment fraud?
    1. A Fixed Limit
    2. Z-Score
    3. Isolation Forest, One-Class SVM
    4. Autoencoder
  - **Time series** Is this machine about to break? _Let it guess the next value. If the real one is far off, something is strange._
    1. A Fixed Limit
    2. Moving Average, Z-Score
    3. ARIMA, Isolation Forest
    4. Autoencoder, Network with Memory
  - **Images** Is there a scratch on this part? _Show it only good parts. What doesn't look like any of them is strange._
    1. Compare with a Good One
    2. K-Nearest Neighbours
    3. Autoencoder
- **Find what goes together** What else would they like? _Association and recommendation_
  - **Tables** What else would this customer buy?
    1. The Best Sellers
    2. Apriori, FP-Growth
    3. K-Nearest Neighbours, Matrix Factorization
    4. Neural Network
  - **Images** Which photos look like this one? _Turn each photo into numbers (an [[JEPA#First, what's an embedding?|embedding]]). A network that knows photos can do that._
    1. The Same Colours
    2. K-Nearest Neighbours
    3. Transfer Learning
    4. JEPA
  - **Text** Which page answers this question? _Turn each text into numbers: count its words, or let a language model do it (an [[JEPA#First, what's an embedding?|embedding]])._
    1. The Same Words
    2. K-Nearest Neighbours
    3. Transfer Learning
- **Make data smaller** Which of these 50 columns matter? _Dimensionality reduction, a kind of [[Learning Paradigms#2. Unsupervised Learning|unsupervised learning]]_
  - **Tables** Which of these 50 columns matter? _Do you want to keep some of your columns? If you have answers to learn from, Lasso and the forest tell you which ones matter. The others mix them all into a few new ones._
    1. Drop Columns by Hand
    2. PCA, Lasso Regression
    3. Random Forest, ICA, UMAP
    4. Autoencoder
  - **Images** Can a photo fit into 100 numbers?
    1. A Smaller Picture
    2. Ready-Made Model, PCA
    3. Autoencoder
    4. Masked Autoencoder, JEPA
  - **Text** Can a page fit into 100 numbers?
    1. Count the Words
    2. Ready-Made Model
    3. Topic Model, PCA
- **Make something new** Can it write or draw for us? _Generation, mostly self-supervised learning_
  - **Text** Can it write our product descriptions?
    1. Fill in a Template
    2. Language Model + Prompt
    3. Look It Up First
    4. LoRA
  - **Images** Can it draw a goat in our style?
    1. Cut and Paste
    2. Ready-Made Model
    3. LoRA
    4. GAN, Diffusion Model
  - **Sound** Can it read this out loud?
    1. Recorded Pieces
    2. Ready-Made Model
    3. Transfer Learning
    4. Transformer, Diffusion Model
- **Decide what to do** Should the dragon jump now? _Control, often with [[Learning Paradigms#3. Reinforcement Learning|reinforcement learning]]_
  - **A game or simulator** Should the dragon jump now? _Make sure it runs fast. The AI needs thousands of tries, or millions._
    1. Random Buttons
    2. Rules by Hand
    3. NEAT, DQN, PPO
    4. World Model, AlphaZero
  - **Recorded runs** Can it play like this person? _Copying someone is sorting into groups: which button did they press here?_
    1. The Biggest Group
    2. Decision Tree, K-Nearest Neighbours
    3. Neural Network, Ask the Teacher
    4. Offline RL

**Data**

- **Tables** Rows and columns, like a spreadsheet.
- **Time series** Values in order, like sales per day.
- **Images** Photos, drawings or scans.
- **Video** Many images in a row.
- **Text** Emails, reviews or whole documents.
- **Sound** Speech, music or noise.
- **A game or simulator** Something it can practise in.
- **Recorded runs** Examples of someone doing it.

**Methods**

- **The Biggest Group** Always guesses the most common group.
- **The Average** Always guesses the same number: the average.
- **The Last Value Again** Says tomorrow will be like today, or like the same day last week.
- **A List of Words** Looks for words you picked. "Free money"? Spam.
- **Split by Hand** You pick one thing you know, like age or date, and cut the pile into groups.
- **Count the Words** Shows which words come up the most.
- **A Fixed Limit** Everything above a number you picked is strange.
- **Compare with a Good One** Puts it next to a perfect one, and looks for differences.
- **The Best Sellers** Shows everyone what most people like.
- **The Same Colours** Finds pictures with the same colours in them.
- **The Same Words** Finds texts with the same words in them.
- **Drop Columns by Hand** You throw out what never changes, and what's in there twice.
- **A Smaller Picture** Fewer pixels are fewer numbers.
- **Fill in a Template** A text with gaps in it, like "Dear ...".
- **Cut and Paste** Puts together pieces you already have.
- **Recorded Pieces** Glues recorded words together, like the voice at a train station.
- **[[How to DragonJump|Random Buttons]]** Presses anything, so you see how far luck gets.
- **[[Decision Tree]]** Asks if-else questions, and finds the questions by itself.
- **[[Decision Tree#Regression tree|Regression Tree]]** A decision tree that ends in a number.
- **[[Random Forest]]** Trains many different trees and lets them vote.
- **Boosted Trees** Every new tree fixes the mistakes of the ones before. XGBoost is the famous one.
- **Logistic Regression** Adds up the clues, and says how likely a "yes" is.
- **Naive Bayes** Counts how often each clue shows up in each group.
- **K-Nearest Neighbours** Goes by the most similar examples it has seen.
- **Support Vector Machine** Looks for the widest gap between two groups, and draws the line there.
- **Self-Training** For when only a few examples have an answer. It answers the rest itself, and learns from the ones it's sure about.
- **Co-Training** For when only a few examples have an answer. Two AIs look at different clues, and teach each other.
- **[[Linear Regression]]** Draws the straight line that fits your data best.
- **Lasso Regression** Linear regression that drops the columns it doesn't need.
- **Moving Average** Takes the average of the last few values.
- **ARIMA** The classic for forecasts. Uses the last values, and how wrong its last guesses were.
- **Neural Network** Layers of small sums. It can learn almost anything, if there's enough data.
- **Convolutional Network** Slides small filters over the data. It finds edges first, then shapes, then things.
- **Network with Memory** Reads one step at a time, and remembers what came before. LSTM is the famous one.
- **Transformer** Looks at everything at once, and learns what to pay attention to. Language models are made of these.
- **Video Network** Looks at several images at once, so it can see things move.
- **One Image at a Time** Treats every image as a photo, and puts the answers together.
- **Ready-Made Model** Somebody already trained it on a lot of data. Try it before you train your own.
- **[[Transfer Learning]]** Takes a model that knows something similar, and teaches it only what's new.
- **Language Model + Prompt** You explain the job in plain words, with a few examples.
- **[[LoRA]]** Trains a small add-on for a big model.
- **Look It Up First** Finds the right pages in your documents, and gives them to a language model. Also called RAG.
- **K-Means** You say how many groups, and it finds the middle of each one.
- **DBSCAN** Follows the crowded spots, and leaves out the loners.
- **Hierarchical Clustering** Joins the two most similar things, again and again, until it's all one big tree.
- **Gaussian Mixture** Lets groups overlap: 70% this one, 30% that one.
- **Topic Model** Finds words that often show up together, and calls that a topic.
- **Autoencoder** Squeezes the data into a few numbers and rebuilds it. What it rebuilds badly is unusual.
- **Masked Autoencoder** Hides a part of the picture, and learns to fill it in.
- **[[JEPA]]** Hides a part, and guesses what it means instead of every detail.
- **Z-Score** Measures how far something is from normal, compared to the usual ups and downs.
- **Isolation Forest** Cuts up the data at random. What ends up alone quickly is strange.
- **One-Class SVM** Draws a border around everything that's normal.
- **Apriori** Counts what's bought together, starting with what sells often.
- **FP-Growth** Finds the same as Apriori, but faster: it packs all the baskets into one tree first.
- **Matrix Factorization** Finds people with the same taste, and fills in what they haven't tried yet.
- **PCA** Finds the few directions in which your data really differs.
- **ICA** Takes mixed signals apart, like two people talking at once.
- **UMAP** Draws your data as a flat map, where similar things end up close together.
- **GAN** Two networks against each other: one makes fakes, the other tries to catch them.
- **Diffusion Model** Starts with noise, and cleans it up step by step until something new is left.
- **Rules by Hand** You write every rule yourself. Spike ahead? Jump.
- **[[Dragon Jump AI Exploration#✅ Evolving a way through level 1-1|NEAT]]** Lets hundreds of small networks play, and keeps changing the best ones.
- **[[Dragon Jump AI Training#DQN|DQN]]** Learns how many points each button is worth.
- **[[Dragon Jump AI Training#PPO|PPO]]** Tries things, and does more of what went better than expected.
- **World Model** Learns how the game works, and then practises in its head.
- **AlphaZero** Knows the rules, plays against itself, and thinks a few moves ahead.
- **[[Dragon Jump AI Fine-Tuning#✅ Asking the specialist on the spot|Ask the Teacher]]** Lets the AI play, and asks an expert what to do wherever it ends up. Also called DAgger.
- **Offline RL** Learns from recordings which choices paid off, not only which ones were common.

</div>
