---
title: Installation
sidebar_position: 1
description: What you need and how to install Hakata on Windows, Linux and macOS.
---

# Installation

Download Hakata from [GitHub Releases](https://github.com/hakata-project/hakata/releases/latest). That is the only official source: there are no official `winget`, `scoop` or Homebrew packages. You don't need to install .NET.

To translate anything you also need a [provider](/docs/getting-started/providers): a cloud API such as OpenAI, OpenRouter, Gemini or DeepSeek, or a local server such as Ollama or LM Studio.

## System requirements

| Platform | Version | Architecture | Notes |
| --- | --- | --- | --- |
| Windows | Windows 10 or newer | `x64` | Audio and global hotkeys work without extra setup |
| Linux | A modern distribution | `x64` | X11 or Wayland. Speech needs `libasound2` and `libsndfile1` |
| macOS | macOS 15 or newer | Apple Silicon (`arm64`) or Intel (`x64`) | You have to allow the app once in Privacy & Security |

## Windows

1. Download one of these files:
   - `Hakata-win-Setup.exe` (recommended). It installs Hakata into your user profile, needs no admin rights and updates itself.
   - `Hakata-<version>-win-x64-portable.zip`. The portable version. Settings and history are still stored per profile unless you move them with `HAKATA_HOME`.
2. Run the installer, or unpack the archive and start `hakata.exe`.

:::tip[Updating the portable version]
The portable version checks for new releases but can't install them. It opens the release page. Check the new archive against `SHA256SUMS.txt`, then unpack it over your existing folder. See [Updates](/docs/security-and-updates/updates-and-midnight).
:::

## Linux

1. Download `Hakata.AppImage`.
2. Make it executable and run it:

   ```bash
   chmod +x Hakata.AppImage
   ./Hakata.AppImage
   ```

### Packages for speech

Dictation and read-aloud need two system libraries. Sound goes through ALSA to PulseAudio or PipeWire, and `libsndfile` decodes compressed formats.

Debian, Ubuntu, Linux Mint:

```bash
sudo apt update && sudo apt install -y libasound2 libsndfile1
```

Fedora and RHEL-based:

```bash
sudo dnf install alsa-lib libsndfile
```

Arch Linux:

```bash
sudo pacman -S alsa-lib libsndfile
```

### AppImage updates

The AppImage updates itself if it is in a folder you can write to (for example `~/Applications/Hakata.AppImage`) and you don't run it as `root`. Otherwise Hakata only tells you about the new version and links to GitHub Releases.

### X11 and Wayland

- X11 (Linux Mint Cinnamon, plain Xorg desktops): `Ctrl+Alt+T`, `Ctrl+Alt+J` and double `Ctrl+C` work right away.
- KDE Plasma 6 on Wayland: global hotkeys, double `Ctrl+C`, auto-paste, the popup near the cursor and pinning all work. The first time you pin the popup, Hakata adds a KWin window rule (`hakata-quick-translate` in `~/.config/kwinrulesrc`) to keep it above fullscreen windows.
- GNOME 49 and 50 on Wayland: open **Settings → Quick Translate** (or step 3 of the setup wizard), click **Install integration**, then log out and back in. This installs the GNOME Shell extension `hakata-shell-bridge@regularentropy.github.io` and `hakata.desktop`.
- Other Wayland compositors: if yours lacks the Global Shortcuts portal or `data-control`, add a shortcut in the compositor that runs `hakata --quick-translate`. If `hakata` is not on your `PATH`, use the full path, for example `/path/to/Hakata.AppImage --quick-translate`.

More details are in [Wayland & macOS](/docs/quick-translate/wayland-and-macos).

## macOS

1. Download the package for your Mac:
   - Apple Silicon: `Hakata-osx-arm64-Setup.pkg` or `Hakata-osx-arm64-Portable.zip`
   - Intel: `Hakata-osx-x64-Setup.pkg` or `Hakata-osx-x64-Portable.zip`
2. Run the `.pkg` installer, or unpack the `.zip` and move `Hakata.app` to **Applications**.

### First launch

The macOS builds are ad-hoc signed, not notarized by Apple, so Gatekeeper may refuse to open the app:

1. Try to open Hakata once.
2. Go to **System Settings → Privacy & Security**, scroll to the Security section and click **Open Anyway** next to the message about Hakata.

### Permissions

Sound works out of the box. Two permissions are optional:

- Accessibility lets Quick Translate grab the selected text and paste the translation into other apps. Without it, the translation is copied to the clipboard.
- Microphone is needed for dictation. macOS only asks for it when you run the packaged `.app`.

You can grant both in step 3 of the [setup wizard](/docs/getting-started/first-run-setup), or later in **Settings → Quick Translate** and **Settings → Speech**.
