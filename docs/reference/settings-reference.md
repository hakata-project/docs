---
title: Settings Reference
sidebar_position: 2
description: Every setting in all 11 tabs, with ranges and defaults.
---

# Settings reference

Open settings with the **Settings** button in the main window or `Ctrl+,` (`Cmd+,` on macOS). The **Search… (`Ctrl+F`)** box above the tab list finds any setting.

![Providers tab in Settings](/img/docs/en/settings-providers.webp)

The tabs, in order:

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

## 1. Providers

The servers Hakata sends text to. See [Providers](/docs/getting-started/providers).

| Setting | Description | Default |
| --- | --- | --- |
| **Setup wizard** | Opens the [wizard](/docs/getting-started/first-run-setup) again | |
| **Test** | Checks the address and key of every provider against `/models` | |
| **Quick add** | **OpenAI**, **OpenRouter**, **Gemini**, **DeepSeek**, **Ollama (Local)**, **LM Studio (Local)**, **Custom** | |
| **Name** | Name shown in lists | From the preset, or `Provider N` |
| **Base URL** | Server address ([how it is used](/docs/getting-started/providers)) | From the preset, or empty |
| **API key (optional)** | Stored encrypted. Not needed for local servers | Empty |
| **Default model** | Used by tiers that don't choose a model | From `/models` or typed |
| **Price per 1M tokens** (cloud providers) | **Request** and **Response** prices in `$`. Filled in from `/models` if it has them | `0` (not set) |
| **Additional models** | Model IDs that `/models` doesn't list | Empty |
| **Advanced network → HTTP proxy** | `http`, `https`, `socks4`, `socks4a` or `socks5`. Not used for `localhost`, `127.0.0.1`, `[::1]`, `*.localhost` | Empty |
| **Advanced network → Custom headers** | Extra headers, such as `HTTP-Referer` or `X-Title`. `Authorization` and transport headers can't be set | Empty |

The first provider is marked **Primary** and is used wherever none is chosen.

## 2. Models

The page is titled **Model routing**.

| Setting | Description | Default |
| --- | --- | --- |
| **Reload** | Refreshes the model lists | |
| **Quality tiers → Basic** | Fast translations, language detection, transliteration | First provider, its default model, no effort |
| **Quality tiers → Standard** | Everyday translations | Same |
| **Quality tiers → Best** | Difficult texts | Same |
| **Default reasoning effort → All tiers** | `reasoning_effort` for tiers without their own. When set, `temperature` isn't sent | Empty |
| **Advanced → Exact temperature** | `0.0` to `2.0`. Same setting as **Wording style** | `0.2` |
| **Advanced → Limit output length** | Sends `max_tokens` | Off |
| **Advanced → Max tokens** | `1` to `1,000,000`, shown when the limit is on | `4096` |

## 3. Speech

See [Speech & Dictation](/docs/speech-and-history/speech-and-dictation).

| Setting | Description | Default |
| --- | --- | --- |
| **macOS microphone permission** (macOS) | `Granted`, `Denied`, `Restricted`, `Not requested` or `Unavailable`, with **Request access** and **Open System Settings** | |
| **Speech to text → Provider** | For dictation | Primary |
| **Speech to text → Model** | | Empty (provider's default) |
| **Speech to text → Transcription URL** | Instead of the provider's `/audio/transcriptions` | Empty |
| **Speech to text → Price per minute** | Used when the provider doesn't report cost | `0` |
| **Text to sound → Provider** | For read-aloud | Primary |
| **Text to sound → Model** | | Empty |
| **Text to sound → Voice** | From the provider's list or an OpenAI voice name | Empty |
| **Text to sound → Sound URL** | Instead of the provider's `/audio/speech` | Empty |
| **Text to sound → Price per 1M characters** | Used when the provider doesn't report cost | `0` |
| **Text to sound → Cache generated audio** | Keeps audio in `sound-cache/`, encrypted | On |
| **Text to sound → Cached history entries** | `0` to `200`. Favorites are always kept | `20` |

## 4. Translation

| Setting | Description | Default |
| --- | --- | --- |
| **Language routing rules → Apply in Quick Translate** | [Rules](/docs/translation/languages-and-routing) work in the popup | On |
| **Language routing rules → Apply in main window** | Rules work when the source is **Detect Language** | On |
| **Language routing rules → Rules list** | Detected language (or `*` **Any other language**) and target | Empty |
| **Translation fidelity → Wording style** | **Exact** `0.0`, **Balanced** `0.2`, **Natural** `0.6`, **Creative** `1.0`. Ignored with reasoning effort | **Balanced** |
| **Translation fidelity → Alternatives count** | `1` to `5` | `3` |
| **Word insights → Auto-load word insights** | Underlines words in short texts | Off |
| **Word insights → Max source length for auto-load** | `0` to `100,000`, `0` turns it off | `400` |
| **Word insights → Provider / Model / Reasoning effort** | Separate model. **Adjust phrase with AI** always uses the translation model | Same as translation |
| **Word insights → Maximum words to analyze** | `1` to `6` | `4` |
| **Word insights → Variants per word** | `2` to `5` | `3` |
| **Word insights → Explanation language** | **UI language**, **Source language**, **Target language**, **English** | **UI language** |
| **Long texts → Auto-split long texts** | [Translates long texts in parts](/docs/translation/long-texts-and-transliteration) | On |
| **Long texts → Split threshold** | For remote servers, `500` to `1,000,000` characters | `20,000` |
| **Long texts → Split threshold for local models** | For local servers, same range. The smaller of the two thresholds applies | `2,500` |
| **Transliteration → Show transliteration** | Latin letters under text in other scripts | On |
| **Transliteration → Character limit** | `0` to `100,000`, `0` turns it off | `400` |
| **Transliteration → Also under original text** | Under the source as well as the translation | On |

## 5. Quick Translate

See [Quick Translate](/docs/quick-translate/overview-and-triggers).

| Setting | Description | Default |
| --- | --- | --- |
| **macOS permissions → Accessibility** (macOS) | Needed to grab the selection and paste. Without it, text is copied to the clipboard | |
| **Wayland desktop integration** (Linux Wayland) | Installs `hakata.desktop`, the icon and, on GNOME 49/50, the `hakata-shell-bridge@regularentropy.github.io` extension | Not installed |
| **Triggers & behavior → Global hotkey** | Turns global shortcuts on | On |
| **Triggers & behavior → Shortcut** | Opens Quick Translate. Type it or use **Record** | `Ctrl+Alt+T` (`Ctrl+Option+T` on macOS) |
| **Triggers & behavior → Context shortcut** | Takes the selection as context | `Ctrl+Alt+J` (`Ctrl+Option+J` on macOS; off on Wayland) |
| **Triggers & behavior → Double Ctrl+C** (**Double Cmd+C**) | Opens on copying twice | On |
| **Triggers & behavior → On trigger** | **Show quick translate popup** or **Translate and paste result** | Popup |
| **Triggers & behavior → Pin window by default** | The popup opens pinned | Off |
| **Languages & preset → Default target language** | A language or **Follow main window** | **Follow main window** |
| **Languages & preset → Fallback language** | Used when the text is already in the target language | **Auto (English / history)** |
| **Languages & preset → Default preset** | **Default**, **Concise**, **Formal**, **Casual** or yours | **Default** |
| **Model & quality → Quality tier** | **Basic**, **Standard**, **Best** | **Standard** |
| **Model & quality → Provider / Model / Reasoning effort** | Separate model for the popup (**Quick**, `Ctrl+0`) | Empty |

## 6. Presets

[Presets](/docs/translation/options-and-presets) of **Formality**, **Complexity**, **Style**, **Speaker gender**, **Addressee gender** and **Context**. You can **Save as preset**, **Rename**, **Move up**, **Move down** and **Delete** (two clicks).

**Import…** and **Export…** use JSON arrays. An import adds up to `500` entries from a file of up to `2 MB`.

## 7. Glossary

[Glossary](/docs/translation/glossary) rules of the profile.

- Kind: **Translate as** or **Do not translate**.
- **From** / **To:** **Any language** or a specific one.
- **Case-sensitive** (`Aa`).
- **Import…** and **Export…**: JSON arrays, up to `5,000` entries and `2 MB`.

## 8. General

| Setting | Description | Default |
| --- | --- | --- |
| **Appearance & translation → Language** | **Follow OS**, `English`, `日本語`, `简体中文`, `Español`, `Deutsch`, `Français`, `Русский`. Changes at once | **Follow OS** |
| **Appearance & translation → Theme** | **Follow OS**, **Light**, **Dark** | **Follow OS** |
| **History & privacy → Sidebar width** | `150` to `420` px | `210` |
| **History & privacy → Keep alternatives & insights** | Saves them with history entries | On |
| **System tray → Show tray icon** (macOS: **Menu bar & Dock → Show menu bar icon**) | | On |
| **System tray → Close to tray** (**Close to menu bar**) | Closing the main window hides it | On |
| **System tray → Start minimized in tray** (**Start hidden in menu bar**) | Starts without the main window, if a provider is set up | Off |

## 9. Profiles

[Profiles](/docs/speech-and-history/profiles): **New profile**, **Switch here**, **New window**, **Focus window**, **Open folder**, **Set as default**, **Clone…**, **Rename**, **Set / Change / Remove password…**, **Reset profile…**, **Delete**.

A name is 1 to 32 characters (`A–Z`, `a–z`, `0–9`, space, `_`, `.`, `-`), starts with a letter or digit, doesn't end with `.` or a space, and isn't `default` or a Windows device name (`CON`, `PRN`, `AUX`, `NUL`, `COM1–9`, `LPT1–9`).

## 10. Security

| Setting | Description | Default |
| --- | --- | --- |
| **Secret & token protection → Protect secrets in Quick Translate** | [SecretGuard](/docs/security-and-updates/secret-guard) in the popup | On |
| **Secret & token protection → Protect secrets in main window & TTS** | Main window text, context, extra requests and read-aloud | On |
| **Secret & token protection → Detection sensitivity** | **Standard (API keys, tokens, credentials)**, **Strict (+ payment cards, crypto keys, tighter entropy)** or **Off** | **Standard** |
| **Secret & token protection → Skip secret check for local providers** | No check when every server receiving the text is on this computer | Off |
| **Local providers & history** | A note: **Translate anyway** and **Translate safely** translations are never saved | Always |
| **macOS Keychain encryption** (macOS) | `Granted`, `Denied` or `Unavailable` | |

## 11. About

The version, the channel (**STABLE** or **MIDNIGHT BETA**), [updates](/docs/security-and-updates/updates-and-midnight) and logging.

| Setting | Description | Default |
| --- | --- | --- |
| **Check for updates** | Checks GitHub now | |
| **Updates → Check for updates at launch** | | On |
| **Updates → Show what's new after an update** | Needs the check at launch | On |
| **Updates → Receive Hakata Midnight (beta versions)** | Saved immediately | Depends on your build |
| **Updates → Return to the stable version** | Shown on a beta build with the switch off | |
| **Diagnostics → Log level** | **Off**, **Errors only**, **Errors and warnings**, **Normal**, **Maximum, with requests to models** | **Normal** |
| **Diagnostics → Open logs** | Opens the `logs` folder | |
