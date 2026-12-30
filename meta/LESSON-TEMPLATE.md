# Lesson template and course rules

> For course lessons under `content/Machine Learning/**`. The course map is [[Guides]].
> Companion to `VOICE.md` (how Giani writes) and `ENTRIES.md` (short entries, who-wrote-it tags).
> Never built by Quartz.

## Rules

- **The spine is Dragon Jump.** The course is "train an AI to play Dragon Jump". Every lesson is one
  step toward that. Other examples (umbrella, coffee shop) are allowed inside a lesson, but the
  course's own thread is the game.
- **One lesson, one idea, one thing to do.** If a lesson needs two ideas, it's two lessons.
- **Top-down.** Get something working first, then explain why. A lesson ends with something the
  reader can run or see, not just read.
- **Short.** About 10-20 minutes: a read of roughly 500-900 words, then the task. Anything extra
  (more knobs, more theory, more links) goes under `Going deeper` or into a separate lab/reference
  page.
- **Outcome first.** Every lesson opens with one sentence: "By the end you can ...".
- **Practice right after the idea**, not at the bottom of a wall of text.
- **Code must run.** Every snippet works with the current build / PLaiGROUND `neat` branch. If it
  needs the old 57-value data, say so. A lesson doesn't ship until the code in it was run.
- **Reference pages are not lessons.** `AI vs ML vs DL`, `Data Types for AI`, `Picking the Right AI`
  live on the reference shelf and get linked when a lesson needs them.
- **Keep the course map honest.** `Guides` only has lessons that are written. Planned ones are in the
  lesson map below. Don't advertise ten posts that don't exist.
- Every lesson ends with **Check yourself** (one or two quick questions or a task, answers hidden)
  and **Where next** (back and forward links).

## Lesson anatomy

Copy below the line, fill the brackets. Filename in Title Case.

```markdown
---
tags:
  - { one canonical tag: ml-foundations | ml-atoms | classical-ml | deep-learning | llms }
  - { who wrote it: written-by-me | written-with-ai | written-by-ai }
draft: true
date: { YYYY-MM-DD }
---

# {Lesson N - short title}

> [!abstract] You'll be able to ...
> {one sentence, the thing the reader can do at the end}

**Time:** {read + task, e.g. 15 min} · **Needs:** [[{previous lesson}]]

## The idea

{The concept, short. One analogy or running example. No more than 3-4 paragraphs.}

## Do it

{One runnable step: a command, a snippet, a small change to something already working.}

## Try it

{One small variation, 5 minutes. What should change when they do it?}

## Check yourself

- {question or task}
- {question or task}

<details>
<summary>Answers</summary>

1. {...}
2. {...}

</details>

## Going deeper

{Optional. Extra knobs, links, papers, edge cases. Most readers skip this and that's fine.}

## Where next

- Backward: [[{previous lesson}]]
- Forward: [[{next lesson}]]
```

## Lesson map (2026-12-30)

[[Guides]] is a recipe: one track of six lessons, only the easy methods, and nothing that isn't written yet. The
reader ticks a lesson off when they can do its "You're done when ..." line.

1. Play the game (no page)
2. Let a random AI play it: [[How to DragonJump]]
3. Train your first AI: [[Decision Tree]], [[Decision Tree Lab]]
4. Check if it really learned: [[Overfitting and Underfitting]], [[Train vs Test vs Validation]]
5. Get a better AI from the same data: [[Random Forest]]
6. Predict a number: [[Linear Regression]], [[Loss Functions]]

Planned: rules you write by hand (between 2 and 3), a first small neural network (after 6).

The number of a lesson is also in the text of `Decision Tree` and `Decision Tree Lab`, so change it there when a new
lesson moves it.

Everything else goes on [[ML Algorithm Picker]], which has all the usual methods, with or without a page. A new page
about a method gets its link in the Methods list there, and then it's a link everywhere on that page. It only joins the
recipe if a beginner needs it. A post can link straight to one of its trees: task, then data, like
`[[ML Algorithm Picker#Predict a number time series|what to try]]`.
