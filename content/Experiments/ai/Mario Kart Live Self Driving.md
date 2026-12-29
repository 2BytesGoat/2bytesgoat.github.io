---
tags:
  - ai-ideas
author: Giani & AI
status: not tried
date: 2026-12-29
draft: false
---

# Mario Kart Live cars for teaching self-driving

**In short:** hack Mario Kart Live: Home Circuit cars to teach computer vision and autonomous driving, with small competitions at meetups.

## Background

Mario Kart Live: Home Circuit is a toy racer: a real remote-control car with a camera, and the game on the console draws the track you build around your room. The cars can be driven from outside the game, so people have been turning them into little self-driving robots.

Two things make this tempting:

- **Computer vision is the most showable ML there is.** A car that follows a track with its own camera is visible in one glance and needs no explanation.
- **We already know the format works.** A [video I made in 2023](https://www.youtube.com/watch?v=p94uxrhymNo) trained an ML model to play Mario Kart, and the workshop-then-competition format worked in person with Dragon Jump.

## The idea

Build self-driving Mario Kart Live cars as a way to teach:

1. **Lane following** first: the camera sees the track edge, the car steers to stay on it.
2. **Obstacle avoidance** next.
3. **Racing lines** at the end, as the stretch goal.

Two scopes, in order: **(a)** one demo car that can be taken to talks and workshops, then **(b)** a small fleet for competitions. A relay or time trial format works better than eight cars at once, because each car and track costs money and space.

## Why it's a good teaching kit

It is the same pipeline as real self-driving in miniature: camera -> features -> control, with real physics, real lighting and real failure. People can touch the hardware and see it fail and recover. It also plugs into the ML-competition dream from the early days, just on wheels.

## Where it breaks

- **Hardware eats time.** Tracks, lighting, camera tuning and battery life are the risk, not the idea.
- **Maintenance.** Cars drift out of working order between events; it needs a "works when picked up" ritual, not event-day heroics.
- **Cost and safety.** Each car and track caps how many people can play at once, and a fast RC car needs a kill switch and a fence.

## First test

One car, one track, one behaviour: lane following, demoed in two evenings of work. That one spike tells you what the rest costs - and whether it is worth doing before or after the next game ships.

## Full notes

Recorded as an idea in December 2026, after the workshop and competition experience with Dragon Jump.
