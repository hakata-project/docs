---
title: Overview & Triggers
sidebar_position: 1
description: How to open Quick Translate, what the popup does, and its language and model settings.
---

# Quick Translate

Quick Translate works from any application. Select text, press a shortcut, and Hakata translates it in a small popup near the cursor or pastes the translation over the selection.

It uses the same providers, glossary, presets and SecretGuard as the main window. The target language, fallback language, preset, quality tier and model can be set separately.

## Ways to open it

| Method | Shortcut or command | What it does |
| --- | --- | --- |
| Global hotkey | `Ctrl+Alt+T` (`Ctrl+Option+T` on macOS) | Takes the selected text and runs the action you chose below |
| Context hotkey | `Ctrl+Alt+J` (`Ctrl+Option+J` on macOS, off by default on Wayland) | Takes the selection as [context](/docs/quick-translate/context-and-replies) without translating it |
| Double copy | `Ctrl+C` twice within `80–800 ms` (`Cmd+C` twice within `40–800 ms` on macOS) | Works when the same non-empty text is copied twice. A held key and Hakata's own copying don't count |
| From the main window | `Ctrl+Shift+Q` (`Cmd+Shift+Q` on macOS) or the lightning icon at the top | Opens the popup |
| Tray or menu bar | **Quick translate** or **Translate clipboard** | The first opens an empty popup, the second translates the clipboard right away |
| Command line | `hakata --quick-translate` | Tells the running Hakata of the current profile to open the popup. Useful for your own desktop shortcuts on Linux |

The settings are in **Settings → Quick Translate → Triggers & behavior**:

- **Global hotkey** turns the hotkey on or off.
- **Shortcut:** type it (for example `Ctrl+Shift+Q`), or click **Record**, press the keys and release them. `Esc` cancels.
- **Context shortcut:** **Record** assigns it, `×` turns it off.
- **Double Ctrl+C** (**Double Cmd+C** on macOS) turns double copy on or off.

:::note
If the popup is already open and you press the global hotkey inside Hakata with nothing selected, the popup just gets focus and keeps its text.
:::

## What happens on trigger

Choose it under **On trigger** in the same settings block.

### Show quick translate popup (default)

The popup opens near the cursor, or in the center of the screen if the system doesn't report the cursor position. The translation appears as it arrives.

### Translate and paste result

![Status toast while translating](/img/docs/en/toast.webp)

The popup doesn't open. A small toast near the cursor shows `Translating…` (`Translating (with context)…` if a pinned popup holds context), and the part number for long texts.

When the translation is ready, Hakata pastes it over the selection and the toast shows `Pasted` or `Pasted (with context)`. It only pastes if you are still in the same window.

If pasting isn't possible (no Accessibility permission on macOS, no GNOME extension or paste portal on Wayland), the translation is copied to the clipboard. The toast says `Translated & copied to clipboard` or `Translated & copied (enable Accessibility to auto-paste)`.

If translating or pasting fails, or SecretGuard stops the request, the popup opens.

## The popup

![Quick Translate popup with numbered areas](/img/docs/en/quick.webp)

*1 languages and window controls · 2 preset, model and quality tier · 3 source text · 4 translation · 5 action buttons*

### Window and languages

Drag the empty part of the header to move the popup, and the bottom-right corner to resize it.

Both language lists have search and favorites. With **Detect Language** selected, a `Detected: <Language>` label appears under the source box. Click it to fix that language as the source.

- `Ctrl+Shift+S` swaps the languages and translates again.
- The bookmark icon saves the current target language as the Quick Translate default. Click it again to go back to **Follow main window**.
- The pin icon keeps the popup open when you click elsewhere, and the next trigger reuses it. **Pin window by default** in the settings does this every time.
- `Esc` or `×` closes the popup. An unpinned popup also closes when you click outside it.

### Preset, model and quality

The built-in presets are **Default**, **Concise** (simple wording, natural style, asks for brevity), **Formal** and **Casual**. Your own [presets](/docs/translation/options-and-presets) are in the same list.

Click the model name to use another model from any provider until the popup closes.

**Basic** (`Ctrl+1`), **Standard** (`Ctrl+2`) and **Best** (`Ctrl+3`) switch the quality tier. A **Quick** button (`Ctrl+0`) appears if Quick Translate has its own provider, model or reasoning effort.

### Text and buttons

Source text longer than 70 characters or with line breaks starts collapsed, so the translation stays visible. The arrow expands it.

- `Ctrl+I` opens [**Key nuances**](/docs/translation/alternatives-and-insights) for the translation. Select a word or phrase first (in either box) to get **Phrase variants** for it, also available on right-click.
- The speaker icon reads the translation aloud. `Ctrl`+click (`Cmd`+click on macOS) generates the audio again instead of using the cached one.
- If [SecretGuard](/docs/security-and-updates/secret-guard) finds a secret, you choose **Translate safely**, **Mask & translate**, **Clear** or **Translate anyway**.
- **Translate** (`Ctrl+Enter`) and **Stop** (`Esc`). Without context, the text is translated again shortly after you edit it. With context, press `Ctrl+Enter`.
- **Copy** (`Ctrl+Shift+C`) copies the translation and closes an unpinned popup.
- **Open in Hakata** (`Ctrl+O`) moves the text, languages, translation and loaded nuances to the main window.
- **Paste to app** or **Paste to `<App>`** (`Ctrl+Shift+Enter`, or `Enter` when nothing is running and you aren't in a text box or list) pastes into the application you came from. If there is none, the translation is copied.

### Shortcuts

On macOS use `Cmd` instead of `Ctrl`. `Cmd+W` also closes the popup.

| Shortcut | Action |
| --- | --- |
| `Ctrl+Enter` | Translate |
| `Ctrl+Shift+Enter` | Paste into the application, or copy if there is none |
| `Enter` (when idle, outside text boxes and lists) | Same |
| `Ctrl+Shift+C` | Copy the translation |
| `Ctrl+Shift+S` | Swap languages |
| `Ctrl+O` | Open in the main window |
| `Ctrl+K` | Move the source text to context, or open context |
| `Ctrl+Shift+K` | Add the source text to the context |
| `Ctrl+I` | Key nuances, or variants for the selected phrase |
| `Ctrl+0` | Quick model, if set up |
| `Ctrl+1` / `Ctrl+2` / `Ctrl+3` | Basic / Standard / Best |
| `Esc` | Stop translation, nuances or playback; otherwise close |

## Languages and models

### Settings → Quick Translate → Languages & preset

- **Default target language:** **Follow main window** (default) or a language of your choice.
- **Fallback language:** used when the text is already in the target language. **Auto (English / history)**, the default, picks one from your history or English.
- **Default preset:** the preset the popup opens with.

[Language routing rules](/docs/translation/languages-and-routing) are set in **Settings → Translation**. Each rule picks a target for a detected source language, or for `*` (any other language). **Apply in Quick Translate** turns the rules on for the popup, independently of the main window.

### Settings → Quick Translate → Model & quality

- **Quality tier:** **Basic**, **Standard** (default) or **Best**.
- **Provider**, **Model** and **Reasoning effort** for the `Quick` slot: a separate, usually faster, model just for Quick Translate. If any of the three is filled in, the **Quick** button (`Ctrl+0`) appears and is selected when the popup opens. Empty fields are taken from the quality tier above. See [Models & Tiers](/docs/translation/models-and-tiers).
