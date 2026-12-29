---
tags:
  - computer-tricks
author: Giani & AI
status: worked
date: 2026-12-30
checked: 2026-12-25
draft: false
---

# The arcade kiosk: web games on a cabinet

**In short:** a homebrew arcade cabinet that serves community HTML5 games in a locked-down browser, with a Docker simulator that checks a game before it ever reaches the cabinet.

## The cabinet

The original build used two modded Nintendo Switch consoles running Linux with RetroPie/EmulationStation as the front end. It boots straight into a game list (the TAGAP collection), and picking a game launches a Chromium kiosk page served from a small local HTTP server for that game only. An in-game Quit button hits a tiny exit server that closes the browser and returns to the menu.

In December 2026 the cabinets moved to cheap x86 laptops running Ubuntu Server with the same kiosk (Openbox + EmulationStation + Chrome). The scripts ported almost one to one: systemd units, the launcher loop, the pad shim, the exit server. The one trade: immutable distros like Bazzite or Batocera were rejected because a kiosk needs plain apt and X11, and the laptop's NVIDIA card is left unused so there is no driver to wedge.

## Input: Joy-Cons and arcade panels

Two input paths, kept apart:

- **Joy-Cons** are read straight from Linux's input layer (evdev) and typed out as keyboard keys through a virtual keyboard device. The bridge grabs the controller so nothing else reads it, and the page hides the paired gamepad from the browser. Otherwise Chromium sees the combined Joy-Cons with the D-pad on the wrong indices, and a system joystick driver maps the sticks to the mouse - every press arrives twice.
- **Arcade panels** arrive as ordinary gamepads; a small script injected into every served page fixes their scrambled button order.

## The Docker contract simulator

So contributors can test without a cabinet, a container reproduces the cabinet's software contract: same HTTP server, same browser flags, same offline rule. `docker/run.sh <build-dir>` opens the game in a browser inside the container; `--check` runs headless and asserts:

- `index.html` sits at the root and loads with no console or page errors
- `crossOriginIsolated` is true (the COOP/COEP headers that threaded web builds need)
- WebGL 2 is available
- nothing is fetched from outside (no CDN or hotlinked fonts)
- the canvas is at most 720p (a warning, not a failure)

It is **not** a Switch emulator: WebGL runs on software rendering there, so it can prove a game loads and behaves, not that it runs fast. For performance, the cabinet or a mid-range phone is the honest test.

## Tested on

The kiosk and its scripts on the modded Switch cabinets through 13 December 2026; the laptop kiosk built 14 December 2026; simulator checks run on the container. The numbers and failures behind each piece are in the notes this entry was written from (2026-12-13 to 2026-12-25).
