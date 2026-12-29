---
tags:
  - computer-tricks
author: Giani & AI
status: worked
date: 2026-12-29
checked: 2026-12-12
draft: false
---

# Discord screen share freezes the PC (NVIDIA VA-API)

**In short:** starting a Discord screen share while gaming froze the whole PC for about 15 seconds, until the share died. Hiding the NVIDIA video-encode driver from Discord fixed it.

## Is this your problem?

It fits if:

- you have an NVIDIA card on Linux with a KDE/Wayland desktop
- Discord is installed as a Flatpak
- sharing your screen in a game freezes everything, then comes back when the share drops
- the web version in Firefox never freezes

## What's going on

Discord opens VA-API, the Linux interface for hardware video encoding, through the `nvidia-vaapi-driver` package. About 14 seconds later the NVIDIA driver's hang detector resets KWin's graphics context and logs "A graphics reset attributable to the current GL context occurred". The reset kills the stream, and that is what ends the freeze.

So the crash is actually the recovery. The freeze is the 14 seconds in between. It is the same family of problem as the [[Linux - Firefox Crashes on Launch|Firefox EGL crash]], where Firefox also froze inside the NVIDIA driver.

The same hang also showed up with Spectacle, KDE's screenshot tool, which is a native app and doesn't read this override.

## The fix

Tell Discord to skip VA-API:

```
flatpak override --user --env=LIBVA_DRIVER_NAME=none com.discordapp.Discord
```

The share then held for minutes past every earlier death window.

## Undo it

```
flatpak override --user --unset-env=LIBVA_DRIVER_NAME com.discordapp.Discord
```

## Tested on

Bazzite 45, KDE, NVIDIA driver 620.70.06, December 2026. The machine moved to CachyOS later and this fix has not been retested there. If your desktop isn't KDE, the log line may look different, but a Discord share start followed within seconds by a graphics reset is the same lead.
