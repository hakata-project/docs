---
title: Installation
sidebar_position: 1
description: System requirements and installation instructions for Hakata on Windows, Linux (AppImage, X11, Wayland), and macOS.
---

# Installation

Hakata ships as self-contained desktop builds for **Windows**, **Linux**, and **macOS**. None of the prebuilt packages require you to install the .NET runtime separately.

:::info[Official distribution channels]
Prebuilt releases are published exclusively on [GitHub Releases](https://github.com/hakata-project/hakata/releases/latest). Hakata does **not** currently maintain official `winget`, `scoop`, or Homebrew formulas.
:::

## System requirements

| Platform | OS Requirement | Architecture | Audio / Desktop Notes |
| --- | --- | --- | --- |
| **Windows** | Windows 10 or newer | `x64` | Uses native Windows audio and global hotkeys out of the box |
| **Linux** | Modern Linux distribution | `x64` | X11 and native Wayland supported; requires `libasound2` and `libsndfile1` for speech |
| **macOS** | macOS 15 or newer | Apple Silicon (`arm64`) & Intel (`x64`) | Native CoreAudio; ad-hoc signed builds require one-time Privacy & Security approval |

You also need at least one **OpenAI-compatible `/chat/completions` endpoint** — either a cloud API (such as OpenAI, OpenRouter, Gemini, or DeepSeek) or a local server (such as Ollama or LM Studio). See [Providers](/docs/getting-started/providers) for supported presets and URL rules.

---

## Windows

1. Download one of the Windows assets from the [latest release](https://github.com/hakata-project/hakata/releases/latest):
   - **`Hakata-win-Setup.exe`** *(recommended)* — Velopack installer that installs Hakata into your user profile with **automatic in-place updates**. No administrator privileges are required.
   - **`Hakata-<version>-win-x64-portable.zip`** — Portable archive containing a `.portable` marker file and no `Update.exe`. Settings and history are still stored per profile unless redirected with `HAKATA_HOME`.
2. Run `Hakata-win-Setup.exe` (or extract the portable `.zip` and launch `hakata.exe`).

:::tip[Portable update behavior]
Portable builds still check for new releases by default, but they cannot self-update in place. Instead, Hakata opens the release page and instructs you to verify the new archive against `SHA256SUMS.txt` before extracting it over your existing folder. See [Updates & Hakata Midnight](/docs/security-and-updates/updates-and-midnight) for details.
:::

---

## Linux

Hakata is distributed for `x64` Linux as a self-contained **AppImage** (`Hakata.AppImage`) with support for both **X11** and **native Wayland**.

1. Download `Hakata.AppImage` from the [latest release](https://github.com/hakata-project/hakata/releases/latest).
2. Make it executable and launch it:

   ```bash
   chmod +x Hakata.AppImage
   ./Hakata.AppImage
   ```

### Speech dependencies (`libasound2` & `libsndfile1`)

For voice dictation and read-aloud playback on Linux, Hakata routes audio through ALSA to PulseAudio or PipeWire and uses `libsndfile` to decode compressed formats. Make sure both system packages are installed:

- **Debian / Ubuntu / Linux Mint:**
  ```bash
  sudo apt update && sudo apt install -y libasound2 libsndfile1
  ```
- **Fedora / RHEL-based:**
  ```bash
  sudo dnf install alsa-lib libsndfile
  ```
- **Arch Linux:**
  ```bash
  sudo pacman -S alsa-lib libsndfile
  ```

### AppImage self-updates

`Hakata.AppImage` supports automatic in-place updates when:

- The AppImage is stored in a **writable directory** owned by your user (for example, `~/Applications/Hakata.AppImage`).
- You do **not** run Hakata as `root`.

If the AppImage is placed in a read-only location or launched as `root`, Hakata falls back to link-only update notifications pointing to GitHub Releases.

### X11 vs. Wayland notes

- **X11 sessions** (such as Linux Mint Cinnamon or standard Xorg desktops): Global hotkeys (`Ctrl+Alt+T`, `Ctrl+Alt+J`) and double `Ctrl+C` work directly.
- **KDE Plasma 6 (Wayland):** Global hotkeys (via `org.freedesktop.portal.GlobalShortcuts`), double `Ctrl+C`, auto-paste (`org.freedesktop.portal.RemoteDesktop`), cursor-adjacent popup placement, and pinning work out of the box. Pinning the popup for the first time writes a KWin window rule (`hakata-quick-translate` in `~/.config/kwinrulesrc`) so the popup stays above fullscreen windows.
- **GNOME 49 and 50 (Wayland):** Open **Settings → Quick Translate** (or Step 3 of the setup wizard) and click **Install integration**, then **log out and log back in**. This installs the bundled GNOME Shell bridge extension (`hakata-shell-bridge@regularentropy.github.io`) and `hakata.desktop`.
- **Other Wayland compositors:** If your compositor does not expose the Global Shortcuts portal or clipboard `data-control`, bind a compositor shortcut directly to `hakata --quick-translate` (or the full path to your AppImage, e.g. `/path/to/Hakata.AppImage --quick-translate`, if `hakata` is not on `PATH`).

For full platform-specific behavior, permissions, and troubleshooting, read [Wayland & macOS Integration](/docs/quick-translate/wayland-and-macos).

---

## macOS

Prebuilt macOS downloads target **macOS 15 or newer** on both **Apple Silicon** (`osx-arm64`) and **Intel** (`osx-x64`).

1. Download the package for your Mac from the [latest release](https://github.com/hakata-project/hakata/releases/latest):
   - **Apple Silicon:** `Hakata-osx-arm64-Setup.pkg` (or `Hakata-osx-arm64-Portable.zip`)
   - **Intel:** `Hakata-osx-x64-Setup.pkg` (or `Hakata-osx-x64-Portable.zip`)
2. Run the `.pkg` installer (or extract the `-Portable.zip` archive and move `Hakata.app` to **Applications**).

### First launch & ad-hoc code signing

Hakata's macOS release binaries are **ad-hoc signed** rather than notarized with an Apple Developer ID certificate. On first launch, macOS Gatekeeper may block opening the app directly:

1. Attempt to open `Hakata` once.
2. Open **System Settings → Privacy & Security**, scroll to the Security section, and click **Open Anyway** next to the notice for Hakata.

### Audio & optional macOS permissions

- **Audio:** Hakata uses macOS **CoreAudio** natively — no extra audio packages are needed.
- **Accessibility (optional):** Needed only if you want Quick Translate to capture selected text automatically and paste translations directly into other apps. Without Accessibility permission, Hakata copies translations to your clipboard instead.
- **Microphone (optional):** Required for voice dictation from the source toolbar. macOS only presents the system Microphone permission prompt when running the packaged `.app` bundle (which includes `NSMicrophoneUsageDescription` in `Info.plist`).

You can inspect or grant both permissions during Step 3 of the [First-Run Setup](/docs/getting-started/first-run-setup) wizard or later in **Settings → Quick Translate** and **Settings → Speech**.

---

## Next steps

- Complete the guided onboarding in [First-Run Setup](/docs/getting-started/first-run-setup).
- Learn about presets, URL derivation, and local vs. cloud security in [Providers](/docs/getting-started/providers).
- Want to compile Hakata yourself? See [Building from Source](/docs/getting-started/building-from-source).
