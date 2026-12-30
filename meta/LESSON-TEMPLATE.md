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
- **Keep the course map honest.** `Guides` lists only lessons with a link as live; planned lessons
  are marked as not written yet. Don't advertise ten posts that don't exist.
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

## Lesson map (2026-12-29)

Live: 0 (in this page), 1, 3, 4, 5, 6. Planned: 2, 7, 8. Details in [[Guides]].

When a planned lesson gets written, flip its row in `Guides` from "not written yet" to the link, and
add the link to the lesson map here.
