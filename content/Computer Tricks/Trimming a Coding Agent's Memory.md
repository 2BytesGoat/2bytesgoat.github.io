---
tags:
  - computer-tricks
author: Giani & AI
status: worked
date: 2026-12-30
checked: 2026-12-10
draft: false
---

# Trimming a coding agent's memory

**In short:** tool output was 51 to 89% of the tokens in my coding agent's sessions. Two OpenCode plugins cut that context continuously, and let the model bring pruned parts back.

## The problem

Measured over nine stored sessions: tool output made up **51 to 89% of a session's tokens**. Every tool result stays in the request, so the context grows until something has to be cut. The built-in compaction does it once, blindly, and keeps nothing back.

## DCP: dynamic context pruning

`opencode-dcp` (copied locally and patched) runs on every request:

1. **Applies stored prunes.** A pruned range of messages is dropped and replaced by one summary block.
2. **Blanks stale tool output.** Repeated identical calls keep only the newest result; errored calls older than four turns are blanked. On the sample this saved 51 tokens in total - close to nothing. The real win is pruning.
3. **Tags each message** with an id (`m0001`, `m0002`, ...) so a range can be named, and nudges the model when the context passes a budget.

The model prunes itself: it sends `{startId, endId, summary}` for a range it no longer needs. History is never modified, only the outgoing request.

The default 70% budget never fires on a 1M-token window, so the local patch sets an absolute limit too: 150,000 tokens on a 1M window, 91,750 on 131K, 22,938 on 32K.

The local copy adds two tools that stock DCP lacks: `pruned_search`, to find exact text inside pruned blocks, and `pruned_restore`, to bring a block's original messages back on the next request.

## Park and evict: whole turns

A second plugin hides whole conversation turns. *Park* hides a topic that isn't finished and brings it back automatically when you mention one of its keywords. *Evict* hides a topic that is closed for good. Both leave a one-line stub so the model knows something is there.

## Limits

Restoring a block whose child blocks were folded into it brings back the text but not the child ids individually. The local patches get no upstream updates, so a new release means redoing them.

## Tested on

10 December 2026. Verified with a scripted fake transcript and live sessions on two models: a codeword was planted, pruned, found with `pruned_search` and restored with `pruned_restore`.
