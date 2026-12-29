---
title: Overview & Triggers
sidebar_position: 1
description: Trigger Quick Translate from any application, choose between the floating popup and headless auto-paste, use popup shortcuts, and configure independent languages and models.
---

# Quick Translate: Overview & Triggers

**Quick Translate** lets you translate text from any application without switching to Hakata's main window. Trigger it with a global shortcut or a quick double-copy, and Hakata captures your selection, detects its language locally, runs the translation through your configured provider, and either opens a compact floating popup near your cursor or pastes the result straight back over your selection.

Quick Translate shares your **Providers**, **Glossary**, **Presets**, and **SecretGuard** protections with the main window, while keeping its own default target language, fallback language, preset, quality tier, and optional dedicated model route.

## How to trigger Quick Translate

You can invoke Quick Translate in six ways:

| Trigger | Default / Command | Notes |
| --- | --- | --- |
| **Global hotkey** | `Ctrl+Alt+T` (`Ctrl+Option+T` on macOS) | Captures the current selection in the active app and runs your chosen trigger action. Customizable in **Settings → Quick Translate**. |
| **Context hotkey** | `Ctrl+Alt+J` (`Ctrl+Option+J` on macOS; **Off** by default on native Wayland) | Captures the selection as conversation context instead of translating it immediately. See [Context & Replies](/docs/quick-translate/context-and-replies). |
| **Double-copy** | Press `Ctrl+C` twice within `80–800 ms` (`Cmd+C` twice within `40–800 ms` on macOS) | Triggers when copying the same non-empty text twice in a row. Ignores empty presses, held-key auto-repeat, and Hakata's own clipboard writes. |
| **Main Window** | `Ctrl+Shift+Q` (`Cmd+Shift+Q` on macOS) or the **Flash** icon in the header | Opens the Quick Translate popup directly from the main workspace. |
| **System tray / Menu bar** | **Quick translate** or **Translate clipboard** | **Quick translate** opens the popup ready for input; **Translate clipboard** immediately reads and translates the current clipboard text. |
| **CLI** | `hakata --quick-translate` | Signals the running Hakata instance for the active profile to open Quick Translate (ideal for custom desktop shortcuts on Linux). |

### Configuring triggers

Open **Settings → Quick Translate** (`Ctrl+,`, or `Cmd+,` on macOS) under **Triggers & behavior**:

- **Global hotkey**: Toggle system-wide registration on or off.
- **Shortcut**: Type a chord directly (for example `Ctrl+Alt+T` or `Ctrl+Shift+Q`) or click **Record**, press your preferred modifier + key combination, and release (`Esc` cancels recording).
- **Context shortcut**: Click **Record** to assign the context hotkey or click the clear button (`×`) to turn it off.
- **Double Ctrl+C** (*Double Cmd+C* on macOS): Enable or disable double-copy detection.

:::note
If you press the global hotkey while inside Hakata with no text captured and the Quick Translate popup is already open, Hakata focuses the existing popup instead of clearing it.
:::

## Trigger action: Popup vs. headless paste

Under **Settings → Quick Translate → Triggers & behavior → On trigger**, choose what happens when you invoke the global hotkey or double-copy:

### Show quick translate popup (default)

Opens a compact floating card near your cursor (or centered if cursor coordinates are unavailable on the platform). The translation streams in immediately, allowing you to inspect detected languages, switch presets or models, open **Key nuances**, edit the output, copy it, or paste it back into the app you came from.

### Translate and paste result

![Status toast while translating](/img/docs/en/toast.webp)

Runs headlessly without opening the full popup:

1. A small status toast appears near the cursor (`Translating…`, or `Translating (with context)…` if a pinned popup currently holds context). For multi-chunk inputs, it displays chunk progress.
2. Once the translation finishes, Hakata pastes the result directly over the selection in your originating window—only if you are still focused on that window, so it never steals focus back if you switched tasks while waiting.
3. The toast briefly confirms `Pasted` (or `Pasted (with context)`) and closes automatically.

If you do not have paste permissions or platform support (for example, on macOS without Accessibility or on Wayland without the GNOME extension or portal paste), Hakata copies the result to your clipboard and shows a status toast (`Translated & copied to clipboard` or `Translated & copied (enable Accessibility to auto-paste)`). If translation fails, paste fails, or **SecretGuard** pauses the request, Hakata automatically falls back to opening the popup so nothing is lost.

## Inside the Quick Translate popup

![Quick Translate popup with numbered areas](/img/docs/en/quick.webp)

*1 languages and window controls · 2 preset, model and quality tier · 3 source text · 4 translation · 5 action buttons*

### Header & window controls

- **Drag handle** and title bar: Drag anywhere on the empty header area to reposition the popup; use the bottom-right grip to resize it.
- **Source & Target language pickers**: Searchable dropdowns with favorite pinning. When source is set to **Detect Language**, a clickable `Detected: <Language>` chip appears below the source box—click it to lock the detected language as the explicit source.
- **Swap languages (`Ctrl+Shift+S`)**: Swaps source and target (using the detected language when source is on auto-detect) and re-translates.
- **Pin default target (bookmark icon)**: Saves the currently selected target language as Quick Translate's default target—or unpins it to return to *Follow main window*.
- **Pin window (pin icon)**: Keeps the popup open when you click outside it and reuses the same window on subsequent triggers. You can also turn on **Pin window by default** in **Settings → Quick Translate**.
- **Close (`Esc` or `×`)**: Closes the popup (when unpinned, clicking outside the popup also closes it automatically).

### Preset, model & tier bar

- **Preset picker**: Apply one of the four built-in Quick Translate presets—**Default**, **Concise** (*Simple* complexity, *Natural* style, concise instruction), **Formal**, or **Casual**—or any custom preset you created in [Options & Presets](/docs/translation/options-and-presets).
- **Model switcher**: Click the active model name to override the model for the current popup session across any configured provider.
- **Quality tier buttons**: Switch between **Basic** (`Ctrl+1`), **Standard** (`Ctrl+2`), and **Best** (`Ctrl+3`)—plus **Quick** (`Ctrl+0`) whenever a dedicated Quick Translate provider, model, or reasoning effort is configured.

### Source, output & footer actions

- **Collapsible source**: Long inputs (over 70 characters or containing line breaks) open collapsed in the source box with an expand/collapse chevron so the output remains visible.
- **Key nuances (`Ctrl+I`)**: Opens the Word Insights card for the translation—or, if you select a word or phrase inside the source or output box and press `Ctrl+I` (or right-click → **Phrase variants**), looks up nuances for that specific phrase. See [Alternatives & Word Insights](/docs/translation/alternatives-and-insights).
- **Read aloud (speaker icon)**: Plays the translation using your configured Text-to-sound endpoint. Hold `Ctrl` (`Cmd` on macOS) and click to bypass the local sound cache and re-render fresh audio.
- **SecretGuard banner**: If credentials or tokens are detected in your input, translation pauses with options to **Translate safely**, **Mask & translate**, **Clear**, or **Translate anyway**. See [SecretGuard](/docs/security-and-updates/secret-guard).
- **Footer buttons**:
  - **Translate (`Ctrl+Enter`)** / **Stop (`Esc`)**: Run or cancel translation. Editing the source text without context automatically triggers a debounced re-translation; when **Context** is active, edits wait for `Ctrl+Enter`.
  - **Copy (`Ctrl+Shift+C`)**: Copies the translation to the clipboard (and closes the popup unless pinned).
  - **Open in Hakata (`Ctrl+O`)**: Transfers the source, language pair, and translation (including cached insights) into the Main Window.
  - **Paste to app** / **Paste to `<App>`** (`Ctrl+Shift+Enter`, or bare `Enter` when idle and focus is outside text boxes and pickers): Pastes the translation back into the originating application (or copies it when no target window is available).

### Quick Translate keyboard shortcuts

On macOS, substitute `Cmd` for `Ctrl` in all in-popup shortcuts (`Cmd+W` also closes the popup).

| Shortcut | Action |
| --- | --- |
| `Ctrl+Enter` | Translate (or re-translate) |
| `Ctrl+Shift+Enter` | Paste translation into the target app (or copy if no target app) |
| `Enter` (when idle, outside text boxes/pickers) | Paste translation into the target app (or copy if no target app) |
| `Ctrl+Shift+C` | Copy translation to clipboard |
| `Ctrl+Shift+S` | Swap source and target languages |
| `Ctrl+O` | Open in Hakata main window |
| `Ctrl+K` | Move source text into **Context**, or open/focus Context |
| `Ctrl+Shift+K` | Append source text to existing **Context** (**+ Context**) |
| `Ctrl+I` | Open **Key nuances** (or **Phrase variants** for selected text) |
| `Ctrl+0` | Switch to dedicated **Quick** model override (when configured) |
| `Ctrl+1` / `Ctrl+2` / `Ctrl+3` | Switch to **Basic** / **Standard** / **Best** quality tier |
| `Esc` | Cancel active translation, context translation, insights, or playback; otherwise close popup |

## Independent language & model routing

Quick Translate is decoupled from the main window so you can keep a fast, lightweight setup for quick lookups without altering your main workspace:

### Languages & preset (**Settings → Quick Translate → Languages & preset**)

- **Default target language**: Set to **Follow main window** (default) or pick a dedicated target language. You can also toggle this on the fly from the popup using the bookmark icon next to the target picker.
- **Fallback language**: Used when the captured text is already in your default target language. By default (**Auto (English / history)**), Hakata resolves a sensible second language from your history or English; you can also choose a fixed fallback language.
- **Default preset**: Choose which preset (**Default**, **Concise**, **Formal**, **Casual**, or a saved user preset) Quick Translate opens with.
- **Auto-detect language routing rules**: Configured under **Settings → Translation → Language routing rules**, these rules map a detected source language (or `*` **Any other language**) to a specific target. Use the **Apply in Quick Translate** toggle there to enable or disable routing rules independently of the main window. See [Languages & Routing](/docs/translation/languages-and-routing).

### Model & quality (**Settings → Quick Translate → Model & quality**)

- **Quality tier**: Choose Quick Translate's default tier (**Basic**, **Standard**, or **Best**; defaults to **Standard**).
- **Dedicated `Quick` slot (Provider / Model / Reasoning effort)**: Optionally assign a specific provider, fast model, and reasoning effort just for Quick Translate. When any of these three fields is filled in, a dedicated **Quick** tier button (`Ctrl+0`) appears in the popup and becomes active on launch. Any field left empty inherits from Quick Translate's selected quality tier. See [Models & Quality Tiers](/docs/translation/models-and-tiers).
