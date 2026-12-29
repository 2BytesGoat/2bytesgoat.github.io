---
tags:
  - computer-tricks
author: Giani & AI
status: worked
date: 2026-12-29
checked: 2026-12-24
draft: false
---

# Talk to your coding agent by voice

**In short:** call your coding agent from your phone and it reads the result back. The whole voice stack runs on your own PC; no hosted voice API.

## How it fits together

The phone app (OpenCode Mobile) already supports a Realtime voice model over the OpenAI Realtime protocol. Point that at a local server instead of OpenAI:

- **Speech to text:** Silero VAD + Smart Turn detect when you start and stop talking, then Parakeet TDT 0.6B v3 transcribes on the GPU.
- **Answering:** a small local model (Qwen3.5-4B via `llama-server`, reasoning off) listens, speaks and calls one tool: `delegate`.
- **The work:** `delegate` sends your request to the coding session on the PC, which runs it on whatever model that session uses. The result comes back as a tool result and the voice model reads it out.
- **Text to speech:** Qwen3-TTS 1.7B on CUDA, streaming sentence by sentence; Kokoro is the lighter fallback.

Swapping the voice stack never changes the coding session. It runs on demand: `voice start` starts the servers and prewarms the TTS (about 17 seconds), `voice stop` frees the GPU, and an idle watchdog stops it after 10 minutes without a call. Running it uses about 10 GB of VRAM on the 16 GB card; stopped, it is back to the desktop baseline.

## What made it usable

The first calls felt about 8 seconds slow. The delay was local compute, not the network: moving the chat model from Transformers to `llama.cpp` and the TTS from CPU to GPU, with sentence streaming, brought first audio down to about **0.5 seconds**. A voice tool turn (speech -> tool call) takes about **0.8 seconds** after you stop talking, and talking over a reply cancels it within about 0.8 seconds.

## Snags worth knowing

- **WebRTC first.** The app tries WebRTC before WebSocket, so the server must advertise it; the local `speech-to-speech` server needed patches for the handshake and for sending `output_audio_buffer.started` before audio, or the phone stayed silent.
- **Pin torch 2.11.** Torch 2.16 removed `torch.jit.load`, which broke Silero VAD.
- **Watchdog by pool, not sockets.** WebRTC calls have no open TCP connection to count, so the idle watchdog reads the server's `/v1/pool` in-use count instead.

## Why local

The audio never leaves the house, there is no per-minute bill, and it is reachable from outside through Tailscale (about 25 ms round-trip to the phone). Source stack: [huggingface/speech-to-speech](https://github.com/huggingface/speech-to-speech).

## Tested on

RTX 4060 Ti 16 GB on CachyOS, 24 December 2026: text test, scripted audio test with a `delegate` call and spoken result, barge-in, and a real phone call.
