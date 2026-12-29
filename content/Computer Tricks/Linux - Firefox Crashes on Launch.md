---
tags:
  - linux
author: AI
status: worked
date: 2026-12-30
checked: 2026-11-22
draft: true
---

# Firefox crashes on launch (Flatpak + NVIDIA)

**In short:** Firefox closed within two seconds, without showing a window. Hiding NVIDIA's driver
from it fixed that.

## Is this your problem?

It fits if you have an NVIDIA card and installed Firefox as a Flatpak (an app that runs in its
own sandbox). Start it from a terminal, then check the log:

```
flatpak run org.mozilla.firefox
journalctl --user | grep firefox
```

`status=11` means it crashed on a memory error. To confirm the cause, search the newest `.extra`
file in this folder for `libnvidia-eglcore`:

```
~/.var/app/org.mozilla.firefox/config/mozilla/firefox/Crash Reports/pending/
```

## What's going on

At startup, Firefox asks each graphics driver what it can do, through a system called EGL.
NVIDIA's driver crashed while answering and took Firefox down with it. We don't know why. It
began after Firefox 160.0.1 and NVIDIA driver 620.70.06 arrived in the same week, and having two
NVIDIA cards may play a part.

## The fix

Give Firefox a driver list with only Mesa, the open-source one, so it never asks NVIDIA:

```
flatpak override --user --env=__EGL_VENDOR_LIBRARY_FILENAMES=/usr/share/glvnd/egl_vendor.d/50_mesa.json org.mozilla.firefox
```

This only affects Firefox, and only for your user. The catch is that Firefox now draws with the
CPU, so video and heavy pages may be slower.

## Undo it

Try this after a driver or Firefox update. It clears every override you've set for Firefox, so
apply the fix again if the crash returns.

```
flatpak override --user --reset org.mozilla.firefox
```

## What didn't help

A brand-new Firefox profile, and forcing software rendering with `LIBGL_ALWAYS_SOFTWARE=1`.

## Tested on

Bazzite 45 with an RTX 4060 Ti and an RTX 2060 Super. Not tested on newer drivers.
