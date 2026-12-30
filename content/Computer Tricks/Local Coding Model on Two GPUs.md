---
tags:
  - computer-tricks
  - written-with-ai
status: worked
date: 2026-12-29
checked: 2026-12-19
draft: true
---

# A local coding model on two ordinary graphics cards

**In short:** a 16 GB card, an 8 GB card and 32 GB of RAM can run a local coding model you actually use, if you pick the right quant and let the SSD hold part of it.

## The setup

- **GPUs:** RTX 4060 Ti 16 GB (main card, drives the displays) and RTX 2060 Super 8 GB
- **CPU and RAM:** Ryzen 9 5900XT, 32 GB DDR4-3200
- **OS:** CachyOS (moved from Bazzite in December 2026)
- **Engine:** llama.cpp with GGUF models, served from a podman container

## What ended up running

The daily driver became **Qwen4-35B-A3B**, a mixture-of-experts model, in an uncensored community fine-tune ("abliterated") at 3-bit (`UD-Q3_K_XL`), with MTP speculative decoding on and a 229,376-token context. Measured on 8 December 2026, leaving 2 expert layers on the CPU: about **75 tokens/second decode** and **1,278 tokens/second prefill** on a 9.4K-token prompt. Putting every layer on the GPU was faster (95 / 2,070) but wedged the NVIDIA driver twice in one evening, so the 2-layer safe config is the default.

The 2-bit quant (`UD-IQ2_XS`) goes further: **151 tokens/second decode**, 2,740 prefill, 14.2 GB of VRAM at 32K context, and even 1M context with more layers pushed to RAM. The trick is that a 57B-parameter model has a 20.5B n-gram table that can be read from the SSD instead of loaded into VRAM (`-ot per_layer_token_embd=CPU`).

Earlier in the month the same box ran Inkling-2-Mini at 56.7 tokens/second. On three real Dragon Jump tasks (tracing a death path, refactoring a script, walking a corrupt-save path) the Qwen4 2-bit and 3-bit builds answered all three; Inkling answered none. Speed is not the whole story.

## Lessons

- **Quant and offload flags matter more than VRAM.** The same 16 GB card ran a 27B dense model at ~20 tok/s projected, then a 35B mixture at ~75 tok/s.
- **Don't split one model across both cards.** It measured 12 to 22% slower; the second card is more useful for a separate job (it can hold the vision projector).
- **Expect driver fights.** On CachyOS the first decode crashed at `cudaGraphInstantiate` (an out-of-memory in the CUDA graph path). The quick test is `GGML_CUDA_DISABLE_GRAPHS=1`; the durable fix is moving to a smaller quant.
- **It's a lab, not a replacement.** For hard work the cloud model was still cheaper and faster per token; the local one is for privacy, offline use and experiments.
- **A 24 GB card is for models like this.** Dragon Jump's own AI is tiny and fits on any card ([[PC for Training Dragon Jump AI]]).

## Tested on

The box above, 8 to 19 December 2026. Model names and speeds change monthly; treat the numbers as what this setup did then.
