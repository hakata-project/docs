---
title: Keyboard Shortcuts
sidebar_position: 1
description: Complete reference for Main Window, Quick Translate popup, Global Hotkeys, Settings dialog, and macOS modifier mappings in Hakata.
---

# Keyboard Shortcuts

Hakata supports keyboard navigation across the Main Window, the Quick Translate popup, global system triggers, and the Settings dialog. You can also view the built-in cheat sheet at any time by clicking the keyboard icon in the Main Window header.

## macOS modifier mapping

On **macOS**, all in-app shortcuts replace `Ctrl` with **`Cmd` (`⌘`)**:

- For example, **Translate** is `Cmd+Enter`, **Settings** is `Cmd+,`, and **Close window** in the Main Window or Settings dialog is `Cmd+W` (while `Cmd+Q` quits the app when **Close to menu bar** is enabled).
- **Exception — Global Hotkeys:** The two default system-wide global hotkeys use **`Ctrl+Option`** on macOS (`Ctrl+Option+T` and `Ctrl+Option+J`) rather than `Cmd`, so they do not collide with standard macOS application shortcuts. You can customize them under **Settings → Quick Translate**.

---

## Global hotkeys & double-copy

Global triggers work from any application on Windows, Linux (X11 and Wayland portals), and macOS. Configure or disable them in **Settings → Quick Translate**.

| Windows / Linux | macOS | Action |
| --- | --- | --- |
| `Ctrl+Alt+T` | `Ctrl+Option+T` | Open **Quick Translate** (captures selected text or opens the popup) |
| `Ctrl+Alt+J` *(off by default on Wayland)* | `Ctrl+Option+J` | Capture selected text as **Context** for Quick Translate; if nothing is selected, continue to the next reply |
| `Ctrl+C` twice (`80–800 ms`) | `Cmd+C` twice (`40–800 ms`) | Trigger **Quick Translate** via double-copy |

:::note[Wayland context shortcut default]
On native Linux Wayland sessions, registering a global shortcut triggers a desktop confirmation prompt. Because of that, the **Context shortcut** starts empty (**Off**) on Wayland until you assign one in **Settings → Quick Translate**. On compositors without the Global Shortcuts portal, bind a desktop shortcut to `hakata --quick-translate`. See [Wayland & macOS Setup](/docs/quick-translate/wayland-and-macos).
:::

---

## Main Window shortcuts

| Windows / Linux | macOS | Action |
| --- | --- | --- |
| `Ctrl+Enter` | `Cmd+Enter` | Translate the source text from anywhere in the Main Window |
| `Ctrl+K` | `Cmd+K` | Focus the source text box |
| `Ctrl+N` | `Cmd+N` | New translation (clears source, output, and active entry, then focuses source) |
| `Ctrl+Shift+V` | `Cmd+Shift+V` | Paste clipboard text into the source box |
| `Ctrl+Shift+C` | `Cmd+Shift+C` | Copy the translation to the clipboard (`Ctrl+C` / `Cmd+C` copies selected text) |
| `Ctrl+Shift+S` | `Cmd+Shift+S` | Swap source and target languages (uses detected source language when available) |
| `Ctrl+B` | `Cmd+B` | Toggle the history sidebar |
| `Ctrl+1` … `Ctrl+9` | `Cmd+1` … `Cmd+9` | Select preset `1`–`9` (number row or numpad) |
| `Ctrl+P` | `Cmd+P` | Cycle to the next saved preset |
| `Ctrl+Shift+Q` | `Cmd+Shift+Q` | Open the **Quick Translate** popup |
| `Ctrl+I` | `Cmd+I` | Open **Key nuances** (Word Insights), or inspect variants for the selected phrase |
| `Ctrl+,` | `Cmd+,` | Open **Settings** |
| `Delete` | `Delete` | Delete the selected entry in the history sidebar |
| `Ctrl+Click` *(Listen button)* | `Cmd+Click` *(Listen button)* | Re-render read-aloud audio from the provider, bypassing the local sound cache |
| `Alt+S` *(in pickers)* | `Option+S` *(in pickers)* | Star or unstar the highlighted language or model row |
| `Ctrl+L` *(in pickers)* | `Cmd+L` *(in pickers)* | Clear the search box in language or model pickers |
| `Esc` | `Esc` | Close open popovers/pickers, disarm confirmations, or cancel an active translation, extras request, recording, or playback |
| — | `Cmd+W` | Close/hide the Main Window (hides to menu bar if **Close to menu bar** is enabled) |

---

## Quick Translate popup shortcuts

| Windows / Linux | macOS | Action |
| --- | --- | --- |
| `Ctrl+Enter` | `Cmd+Enter` | Translate (or re-translate) the text in the popup |
| `Ctrl+Shift+Enter` | `Cmd+Shift+Enter` | Paste the translation into the target app, or copy to clipboard if no target app is available |
| `Enter` *(when idle & not editing)* | `Enter` *(when idle & not editing)* | Same as `Ctrl+Shift+Enter`: paste into the target app (or copy) |
| `Ctrl+Shift+C` | `Cmd+Shift+C` | Copy the translation to the clipboard |
| `Ctrl+Shift+S` | `Cmd+Shift+S` | Swap source and target languages |
| `Ctrl+O` | `Cmd+O` | Open the current text and translation in the Main Window |
| `Ctrl+K` | `Cmd+K` | Use the source text as **Context** for subsequent translations, or open/edit the Context box |
| `Ctrl+Shift+K` | `Cmd+Shift+K` | Append the source text to existing Context (**+ Context**) |
| `Ctrl+I` | `Cmd+I` | Open **Key nuances** (Word Insights) or inspect variants for the selected phrase |
| `Ctrl+0` | `Cmd+0` | Switch to the dedicated **Quick** model override (shown when configured in **Settings → Quick Translate**) |
| `Ctrl+1` | `Cmd+1` | Switch Quick Translate quality tier to **Basic** |
| `Ctrl+2` | `Cmd+2` | Switch Quick Translate quality tier to **Standard** |
| `Ctrl+3` | `Cmd+3` | Switch Quick Translate quality tier to **Best** |
| `Esc` | `Esc` | Cancel an active run or close the Quick Translate popup |

---

## Settings dialog shortcuts

| Windows / Linux | macOS | Action |
| --- | --- | --- |
| `Ctrl+F` | `Cmd+F` | Focus the live **Search…** rail in the Settings sidebar |
| `Enter` | `Enter` | Save settings (when focus is not inside a dropdown picker, numeric box, button, tab, list item, or multi-line text field) |
| `Esc` | `Esc` | Close open dropdowns/flyouts, clear active search, disarm delete confirmations, cancel profile cloning, or close Settings |
| — | `Cmd+W` | Close the Settings dialog (prompts if there are unsaved changes) |
