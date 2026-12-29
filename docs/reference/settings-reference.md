---
title: Settings Reference
sidebar_position: 2
description: Complete reference of all 11 tabs in Hakata Settings, including exact field names, allowed ranges, and default values.
---

# Settings Reference

Open Settings from the Main Window header (**Settings**) or with `Ctrl+,` (`Cmd+,` on macOS). Use the live **Search… (`Ctrl+F`)** box at the top of the left navigation rail to jump directly to any setting across all tabs.

![Providers tab in Settings](/img/docs/en/settings-providers.webp)

Tabs appear in the exact order shown in the Settings window:

1. [Providers](#1-providers)
2. [Models](#2-models)
3. [Speech](#3-speech)
4. [Translation](#4-translation)
5. [Quick Translate](#5-quick-translate)
6. [Presets](#6-presets)
7. [Glossary](#7-glossary)
8. [General](#8-general)
9. [Profiles](#9-profiles)
10. [Security](#10-security)
11. [About](#11-about)

---

## 1. Providers

Configure one or more OpenAI-compatible `/chat/completions` endpoints. The first provider in the list receives the **Primary** badge and serves as the fallback for any tier or speech slot that does not explicitly choose a provider.

| Setting / Action | Description & Details | Default |
| --- | --- | --- |
| **Setup wizard** | Re-opens the 3-step onboarding wizard ([First-Run Setup](/docs/getting-started/first-run-setup)) | — |
| **Test** | Checks every configured provider URL and key against `/models` | — |
| **Quick add** presets | One-click templates: **OpenAI**, **OpenRouter**, **Gemini**, **DeepSeek**, **Ollama (Local)**, **LM Studio (Local)**, **Custom** | — |
| **Name** | Display name shown in tier, speech, and header pickers | Auto-filled from preset or `Provider N` |
| **Base URL** | OpenAI-compatible base URL (see [Providers](/docs/getting-started/providers) for `/v1` derivation rules) | Preset URL or empty |
| **API key (optional)** | Bearer API key (stored encrypted; optional for local keyless servers) | Empty |
| **Default model** | Model used by any tier routed to this provider without its own model override | Selected from `/models` or typed manually |
| **Price per 1M tokens** *(cloud providers)* | **Request** (input `$`) and **Response** (output `$`) per 1M tokens; auto-filled when `/models` publishes pricing | `0` (unset) |
| **Additional models** | Manually added model IDs shown in tier pickers and the header quick-switcher even if `/models` omits them | Empty list |
| **Advanced network → HTTP proxy** | Optional global proxy URL (`http`, `https`, `socks4`, `socks4a`, or `socks5`); automatically bypassed for `localhost`, `127.0.0.1`, `[::1]`, and `*.localhost` | Empty (direct) |
| **Advanced network → Custom headers** | Extra HTTP headers sent on provider requests (for example, `HTTP-Referer` or `X-Title`); framing headers and `Authorization` overrides are blocked | Empty list |

---

## 2. Models

Header title: **Model routing**. Routes each quality tier to a provider, model, and reasoning effort.

| Section / Field | Description & Details | Default |
| --- | --- | --- |
| **Reload** | Refreshes `/models` catalogs for all configured providers | — |
| **Quality tiers → Basic** | Used for fast runs, **Detect Language**, and **Transliteration** | First provider · provider default model · empty effort |
| **Quality tiers → Standard** | Default tier for everyday translations | First provider · provider default model · empty effort |
| **Quality tiers → Best** | Higher-capability tier for nuanced or complex translations | First provider · provider default model · empty effort |
| **Default reasoning effort → All tiers** | Base `reasoning_effort` sent when a tier does not set its own; setting an effort drops `temperature` on that tier | Empty (provider default) |
| **Advanced → Exact temperature** | Fine-grained sampling randomness (`0.0` to `2.0`). Also synced with **Wording style** under **Translation** | `0.2` (Balanced) |
| **Advanced → Limit output length** | Enables explicit `max_tokens` on chat completion requests | Off (`false`) |
| **Advanced → Max tokens** | Maximum output tokens per response (`1` to `1,000,000`, shown when **Limit output length** is enabled) | `4096` (when enabled) |

---

## 3. Speech

Connect `/audio/transcriptions` for microphone dictation and `/audio/speech` for read-aloud playback.

| Section / Field | Description & Details | Default |
| --- | --- | --- |
| **macOS microphone permission** *(macOS only)* | Shows system status (`Granted`, `Denied`, `Restricted`, `Not requested`, `Unavailable`) with **Request access** / **Open System Settings** actions | — |
| **Speech to text → Provider** | Provider used for microphone dictation | Primary (first) provider |
| **Speech to text → Model** | Audio transcription model ID | Empty (provider default) |
| **Speech to text → Transcription URL** | Optional full endpoint override; empty derives `/audio/transcriptions` from the provider's base URL | Empty |
| **Speech to text → Price per minute** | Manual fallback transcription price per minute when provider omits cost | `0` (unset) |
| **Text to sound → Provider** | Provider used for read-aloud playback | Primary (first) provider |
| **Text to sound → Model** | TTS model ID | Empty (provider default) |
| **Text to sound → Voice** | Voice name from provider catalog or OpenAI voice names | Empty (provider default) |
| **Text to sound → Sound URL** | Optional full endpoint override; empty derives `/audio/speech` from the provider's base URL | Empty |
| **Text to sound → Price per 1M characters** | Manual fallback synthesis price per 1M characters when provider omits cost | `0` (unset) |
| **Text to sound → Cache generated audio** | Keeps rendered clips encrypted on disk (`sound-cache/`) for instant replay | On (`true`) |
| **Text to sound → Cached history entries** | Number of newest history entries that keep cached audio (`0–200`; favorited entries are always kept) | `20` |

---

## 4. Translation

Controls automatic language routing, wording fidelity, alternatives, word insights, long-text chunking, and transliteration.

| Section / Field | Description & Details | Default |
| --- | --- | --- |
| **Language routing rules → Apply in Quick Translate** | Enable detected-language routing rules in Quick Translate | On (`true`) |
| **Language routing rules → Apply in main window** | Enable detected-language routing rules in the Main Window when source is *Detect Language* | On (`true`) |
| **Language routing rules → Rules list** | Maps detected source language (or `*` **Any other language**) to a target language, with per-rule enable checkbox | Empty list |
| **Translation fidelity → Wording style** | Preset temperature buttons: **Exact** (`0.0`), **Balanced** (`0.2`), **Natural** (`0.6`), **Creative** (`1.0`). Ignored on tiers with reasoning effort set | **Balanced** (`0.2`) |
| **Translation fidelity → Alternatives count** | Number of alternative translations requested (`1–5`) | `3` |
| **Word insights → Auto-load word insights** | Automatically highlight key nuances on short Main Window translations | Off (`false`) |
| **Word insights → Max source length for auto-load** | Skip auto-loading insights past this source character count (`0–100,000`; `0` disables) | `400` |
| **Word insights → Provider / Model / Reasoning effort** | Optional dedicated route for Word Insights (empty follows the translation route; *Adjust phrase with AI* always uses the translation model) | Empty (follows translation) |
| **Word insights → Maximum words to analyze** | Number of nuanced words/phrases highlighted per request (`1–6`) | `4` |
| **Word insights → Variants per word** | Number of alternative variants suggested per highlighted word (`2–5`) | `3` |
| **Word insights → Explanation language** | Language for categories, contextual notes, and variant/alternative explanations: **UI language**, **Source language**, **Target language**, or **English** | **UI language** |
| **Long texts → Auto-split long texts** | Splits long inputs on paragraph, line, sentence, or word boundaries with trailing context carried forward | On (`true`) |
| **Long texts → Split threshold** | Character threshold for cloud/remote endpoints (`500–1,000,000`) | `20,000` |
| **Long texts → Split threshold for local models** | Character threshold for `localhost` / local endpoints (`500–1,000,000`) | `2,500` |
| **Transliteration → Show transliteration** | Adds a Latin-letter line beneath non-Latin scripts (Cyrillic, Arabic, CJK, kana, Hangul, Indic, Thai) | On (`true`) |
| **Transliteration → Character limit** | Max source characters to transliterate (`0–100,000`; `0` disables) | `400` |
| **Transliteration → Also under original text** | Show transliteration under the source pane as well as the translation pane | On (`true`) |

---

## 5. Quick Translate

Configures global triggers, Linux Wayland integration, macOS Accessibility, default languages/preset, and dedicated Quick Translate model routing.

| Section / Field | Description & Details | Default |
| --- | --- | --- |
| **macOS permissions → Accessibility** *(macOS only)* | Enables automatic selection capture and auto-paste; without it, Hakata falls back to clipboard copy | — |
| **Wayland desktop integration** *(Linux Wayland only)* | Installs `hakata.desktop`, icon, and (on GNOME 49/50) the `hakata-shell-bridge@regularentropy.github.io` extension | Not installed |
| **Triggers & behavior → Global hotkey** | Enable system-wide global shortcuts | On (`true`) |
| **Triggers & behavior → Shortcut** | Global trigger to open Quick Translate (`Record` button or manual entry) | `Ctrl+Alt+T` (`Ctrl+Option+T` on macOS) |
| **Triggers & behavior → Context shortcut** | Captures selected text as Quick Translate Context (or continues reply if empty) | `Ctrl+Alt+J` (`Ctrl+Option+J` on macOS; empty/Off on native Wayland) |
| **Triggers & behavior → Double Ctrl+C** *(Double Cmd+C on macOS)* | Trigger Quick Translate when copying text twice quickly | On (`true`) |
| **Triggers & behavior → On trigger** | **Show quick translate popup** or **Translate and paste result** | **Show quick translate popup** |
| **Triggers & behavior → Pin window by default** | Open Quick Translate already pinned so it stays open and reuses the same window | Off (`false`) |
| **Languages & preset → Default target language** | Target language the popup starts with, or **Follow main window** | **Follow main window** |
| **Languages & preset → Fallback language** | Used when input text is already in the default target language, or **Auto (English / history)** | **Auto (English / history)** |
| **Languages & preset → Default preset** | Built-in (**Default**, **Concise**, **Formal**, **Casual**) or user preset | **Default** |
| **Model & quality → Quality tier** | Default quality tier for Quick Translate (**Basic**, **Standard**, **Best**) | **Standard** |
| **Model & quality → Provider / Model / Reasoning effort** | Optional dedicated fast model override for Quick Translate (`Ctrl+0` / **Quick** button) | Empty (follows Quick Translate tier) |

---

## 6. Presets

Manage named bundles of **Formality**, **Complexity**, **Style**, **Speaker gender**, **Addressee gender**, and **Context**.

- **Save as preset**, **Rename**, **Move up**, **Move down**, and two-click **Delete**.
- **Import…** / **Export…**: JSON array files (imports merge new items up to `500` entries / `2 MB`).

---

## 7. Glossary

Manage per-profile terminology rules applied to translations.

- **Rule kind:** **Translate as** (fixed target term) or **Do not translate**.
- **From / To:** Scope to **Any language** or a specific source/target language.
- **Case-sensitive:** Toggle exact letter-casing matching (`Aa`).
- **Import…** / **Export…**: JSON array files (imports merge up to `5,000` entries / `2 MB`).

---

## 8. General

Controls interface language, theme, history sidebar, and tray / menu bar behavior. *(Internally backed by `DisplayPage`, labeled **General** in the UI.)*

| Section / Field | Description & Details | Default |
| --- | --- | --- |
| **Appearance & translation → Language** | Live-switchable UI language: **Follow OS**, `English`, `日本語`, `简体中文`, `Español`, `Deutsch`, `Français`, `Русский` | **Follow OS** |
| **Appearance & translation → Theme** | Color palette across all windows: **Follow OS**, **Light**, **Dark** | **Follow OS** |
| **History & privacy → Sidebar width** | History sidebar width in pixels (`150–420`), or drag the splitter in the Main Window | `210` |
| **History & privacy → Keep alternatives & insights** | Saves alternatives and Word Insights with each history entry for instant restore | On (`true`) |
| **System tray** *(labeled **Menu bar & Dock** on macOS)* **→ Show tray icon** *(Show menu bar icon)* | Keeps Hakata accessible from the notification area / menu bar | On (`true`) |
| **System tray → Close to tray** *(Close to menu bar)* | Closing the Main Window hides it instead of quitting | On (`true`) |
| **System tray → Start minimized in tray** *(Start hidden in menu bar)* | Launches quietly in the background without opening the Main Window (if a provider is configured) | Off (`false`) |

---

## 9. Profiles

Create, switch, launch, clone, protect, reset, and delete isolated profile workspaces.

- **New profile:** Names must be `1–32` characters (`A–Z`, `a–z`, `0–9`, space, `_`, `.`, `-`), start with a letter or number, not end with `.` or space, not be `default`, and not use Windows reserved device names (`CON`, `PRN`, `AUX`, `NUL`, `COM1–9`, `LPT1–9`).
- **Actions:** **Switch here** (hot-swap without restart), **New window** (`--profile`), **Focus window**, **Open folder**, **Set as default**, **Clone…** (copies settings and API keys under a fresh key; excludes history and passwords), **Rename**, **Set / Change / Remove password…**, **Reset profile…**, and **Delete** (including multi-select bulk delete).

---

## 10. Security

Configures local **SecretGuard** scanning and displays macOS Keychain encryption status.

| Section / Field | Description & Details | Default |
| --- | --- | --- |
| **Secret & token protection → Protect secrets in Quick Translate** | Scans Quick Translate text locally before sending | On (`true`) |
| **Secret & token protection → Protect secrets in main window & TTS** | Scans Main Window text, context, extras, and cloud TTS text before sending | On (`true`) |
| **Secret & token protection → Detection sensitivity** | **Standard (API keys, tokens, credentials)**, **Strict (+ payment cards, crypto keys, tighter entropy)**, or **Off** | **Standard** |
| **Secret & token protection → Skip secret check for local providers** | Skips SecretGuard prompts when every route receiving the text points to `localhost` / loopback | Off (`false`) |
| **Local providers & history** | Note confirming translations run via **Translate anyway** or **Translate safely** are never saved to `history.db` | Always active |
| **macOS Keychain encryption** *(macOS only)* | Shows whether macOS Keychain is sealing keys (`Granted` / `Denied` / `Unavailable`) | — |

---

## 11. About

Shows the installed version, release channel (**STABLE** or **MIDNIGHT BETA**), update controls, and diagnostic logging.

| Section / Field | Description & Details | Default |
| --- | --- | --- |
| **Check for updates** | Checks the GitHub release feed immediately | — |
| **Updates → Check for updates at launch** | Quietly checks for newer releases on startup | On (`true`) |
| **Updates → Show what's new after an update** | Opens release notes once after upgrading (requires launch check) | On (`true`) |
| **Updates → Receive Hakata Midnight (beta versions)** | Opts into pre-release Midnight builds (saved immediately) | Follows build channel |
| **Updates → Return to the stable version** *(visible on beta builds when Midnight toggle is off)* | Finds and installs the latest stable release | — |
| **Diagnostics → Log level** | **Off**, **Errors only**, **Errors and warnings**, **Normal**, or **Maximum, with requests to models** | **Normal** |
| **Diagnostics → Open logs** | Opens the active profile's `logs` folder in your file manager | — |
