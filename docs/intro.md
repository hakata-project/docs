---
title: Welcome & Overview
sidebar_position: 1
description: Learn what Hakata is, how its bring-your-own-model privacy model works, and what you can do across the Main Window, Quick Translate, Speech, SecretGuard, and Profiles.
---

# Welcome to Hakata

**Hakata** ([gethakata.com](https://gethakata.com)) is a cross-platform desktop text translator built on **Avalonia UI** and **.NET 10** and released under the **AGPL-3.0-or-later** license. Instead of locking you into a fixed translation subscription or per-word markup, Hakata connects directly to any **OpenAI-compatible `/chat/completions` endpoint** — whether that is a cloud API you already pay for or a local model running on your own machine.

## Bring-your-own-model privacy

Hakata is designed around keeping both your credentials and your text under your control:

- **Direct provider connection:** You choose the endpoint (OpenAI, OpenRouter, Gemini, DeepSeek, local Ollama or LM Studio, or a custom OpenAI-compatible server), supply your own API key (or leave it blank for local servers), and pick the exact model for each quality tier.
- **Minimal network footprint:** Aside from requests to the model and speech endpoints you configure, Hakata only contacts GitHub to check for updates at launch and optionally fetch release notes after an update — both of which can be disabled in **Settings → About**.
- **Encrypted local storage:** Settings (including API keys), translation history, the provider catalog, and cached audio clips are encrypted at rest using **AES-256-GCM** with a per-profile key protected by Windows DPAPI, macOS Keychain (with `0600` file fallback), or owner-only `0600` permissions on Linux. You can also wrap the profile key in a password for portable cross-machine use.
- **Credential transport protection:** Hakata blocks requests carrying credentials (`Authorization`, `X-Api-Key`, `Api-Key`, `Cookie`, or `X-Auth-Token`) from being sent over plain `http://` or to private/LAN IP addresses. Keyless local setups such as `http://localhost:11434/v1` use a separate keyless request path.

## Core workflows

### Main Window

The main workspace gives you full control over longer or higher-stakes translations:

- **155 languages & automatic detection:** Searchable source and target pickers with pinned favorites, *Detect Language*, one-click language swap (`Ctrl+Shift+S`), and configurable auto-detect language routing rules.
- **Model & quality tiers:** Route **Basic**, **Standard**, and **Best** tiers to different providers and models, override the active model from the header quick-switcher, and tune reasoning effort, fidelity (`temperature`), or `max_tokens`.
- **Presets, options & glossaries:** Adjust formality, complexity, style, speaker/addressee gender, and disambiguation context; save combinations as presets (`Ctrl+1`…`9`); and enforce consistent terminology per language pair with glossaries.
- **Alternatives, Word Insights & Back-translation:** Inspect up to five alternative phrasings, hover or click underlined **Word Insights** to swap phrases or ask the model for adjustments, view non-Latin transliteration lines, edit output directly with diff highlighting, and run back-translations to verify meaning.
- **Long-text chunking & file drop:** Drop plain text files (up to 1 MB) into the source pane and let Hakata split long inputs on context-aware boundaries.

### Quick Translate

Translate from any application without switching windows:

- **Instant triggers:** Press the global hotkey (`Ctrl+Alt+T` on Windows/Linux, `Ctrl+Option+T` on macOS), double-press `Ctrl+C` (`Cmd+C` on macOS), use the system tray / menu bar, or run `hakata --quick-translate`.
- **Popup or direct paste:** Either review and refine the result in a compact floating window near your cursor, or translate and paste straight over your selection.
- **Context-aware replies:** Press the context hotkey (`Ctrl+Alt+J` / `Ctrl+Option+J`) on selected chat, email, or UI text to capture it as context so your reply or short phrases translate with the right tone and target language.

### Dictation & Read-Aloud

Connect speech endpoints alongside your text models:

- **Speech to text:** Record up to **5 minutes** per take (`16 kHz`, 16-bit mono PCM WAV) from the source toolbar and transcribe via `/audio/transcriptions`.
- **Text to sound:** Listen to translations via `/audio/speech`, export rendered audio files (`.mp3`, `.wav`, `.ogg`, `.flac`, `.m4a`, `.aiff`, or `.webm`), and rely on an AES-256-GCM local sound cache that keeps recent and favorited clips ready for instant replay.

### SecretGuard

Before text leaves your device for a translation or cloud speech request, **SecretGuard** runs a fast local scan for API keys, bearer/JWT/session tokens, private keys, database connection strings, URL credentials, contextual passwords, and (in **Strict** mode) payment cards and additional key formats. When a match is detected, you can **Translate safely** using temporary local placeholders, **Mask & translate** with `[REDACTED]`, clear the input, or proceed unmasked (with sensitive runs excluded from history).

### Profiles & Cost Tracking

- **Isolated profiles:** Keep separate data folders — each with its own settings, API keys, glossaries, presets, and up to **200** searchable history entries — and hot-switch in the same window or launch multiple profiles side by side (`--profile <name>`).
- **Usage & spending:** Track input/output tokens and running cost per translation using published model pricing or custom per-1M-token rates.

## Supported platforms

| Platform | Minimum Requirement | Distribution | Notes |
| --- | --- | --- | --- |
| **Windows** | Windows 10 or newer (`x64`) | `Hakata-win-Setup.exe` or portable `.zip` | Self-contained; setup build supports automatic in-place updates without admin rights |
| **Linux** | `x64`, X11 or native Wayland | `Hakata.AppImage` | Speech requires `libasound2` and `libsndfile1`; built-in KDE Plasma 6 KWin and GNOME 49/50 support |
| **macOS** | macOS 15 or newer (`osx-arm64` / `osx-x64`) | `.pkg` installer or `-Portable.zip` | Native CoreAudio; ad-hoc signed builds may require approval in Privacy & Security on first launch |

You can also build and run Hakata directly from source on any supported desktop using the **.NET 10 SDK**.

## Next steps

- **Get started:** Follow [Installation](/docs/getting-started/installation), complete the [First-Run Setup](/docs/getting-started/first-run-setup) wizard, and configure cloud or local endpoints in [Providers](/docs/getting-started/providers).
- **Translation Workspace:** Explore the [Main Workspace](/docs/translation/main-workspace), language routing, quality tiers, presets, and glossaries.
- **Quick Translate:** Set up global hotkeys, double-copy, and context-aware replies in [Quick Translate Overview & Triggers](/docs/quick-translate/overview-and-triggers).
- **Speech, History & Profiles:** Configure dictation, read-aloud caching, cost tracking, and isolated profiles in [Speech & Dictation](/docs/speech-and-history/speech-and-dictation).
- **Privacy, Security & Updates:** Review how [SecretGuard](/docs/security-and-updates/secret-guard), AES-256-GCM encryption, and Hakata Midnight updates work.
- **Reference & Troubleshooting:** Look up hotkeys in [Keyboard Shortcuts](/docs/reference/keyboard-shortcuts) or resolve setup issues in [Troubleshooting](/docs/reference/troubleshooting).
