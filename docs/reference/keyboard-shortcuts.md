---
title: Keyboard Shortcuts
sidebar_position: 1
description: All shortcuts for the main window, Quick Translate, global triggers and settings.
---

# Keyboard shortcuts

The keyboard button at the top of the main window shows the main ones.

On macOS, shortcuts inside the app use `Cmd` instead of `Ctrl`. The two global hotkeys are the exception: they use `Ctrl+Option`, so they don't clash with system shortcuts.

## Global

These work in any application. Change them in **Settings → Quick Translate**.

| Windows / Linux | macOS | Action |
| --- | --- | --- |
| `Ctrl+Alt+T` | `Ctrl+Option+T` | Open Quick Translate with the selected text |
| `Ctrl+Alt+J` | `Ctrl+Option+J` | Take the selection as context. With nothing selected, open Quick Translate to type the context or the next reply |
| `Ctrl+C` twice (`80–800 ms`) | `Cmd+C` twice (`40–800 ms`) | Open Quick Translate |

On Wayland, `Ctrl+Alt+J` is off until you assign it. If your compositor has no global shortcuts portal, [bind a shortcut](/docs/quick-translate/wayland-and-macos) to `hakata --quick-translate`.

## Main window

| Windows / Linux | macOS | Action |
| --- | --- | --- |
| `Ctrl+Enter` | `Cmd+Enter` | Translate |
| `Ctrl+K` | `Cmd+K` | Go to the source box |
| `Ctrl+N` | `Cmd+N` | New translation |
| `Ctrl+Shift+V` | `Cmd+Shift+V` | Paste into the source box |
| `Ctrl+Shift+C` | `Cmd+Shift+C` | Copy the translation (`Ctrl+C` copies the selection) |
| `Ctrl+Shift+S` | `Cmd+Shift+S` | Swap languages |
| `Ctrl+B` | `Cmd+B` | Show or hide history |
| `Ctrl+1` … `Ctrl+9` | `Cmd+1` … `Cmd+9` | Select preset (number row or number pad) |
| `Ctrl+P` | `Cmd+P` | Next preset |
| `Ctrl+Shift+Q` | `Cmd+Shift+Q` | Open Quick Translate |
| `Ctrl+I` | `Cmd+I` | Key nuances, or variants for the selected phrase |
| `Ctrl+,` | `Cmd+,` | Settings |
| `Delete` | `Delete` | Delete the selected history entry |
| `Ctrl`+click **Listen** | `Cmd`+click **Listen** | Generate audio again |
| `Alt+S` (in lists) | `Option+S` | Add a language or model to favorites |
| `Ctrl+L` (in lists) | `Cmd+L` | Clear the search box |
| `Esc` | `Esc` | Close popups and lists, cancel a confirmation, stop a request, recording or playback |
| | `Cmd+W` | Close the window (or hide it to the menu bar, if set) |
| | `Cmd+Q` | Quit |

## Quick Translate

| Windows / Linux | macOS | Action |
| --- | --- | --- |
| `Ctrl+Enter` | `Cmd+Enter` | Translate |
| `Ctrl+Shift+Enter` | `Cmd+Shift+Enter` | Paste into the application, or copy if there is none |
| `Enter` (when not typing) | `Enter` | Same |
| `Ctrl+Shift+C` | `Cmd+Shift+C` | Copy the translation |
| `Ctrl+Shift+S` | `Cmd+Shift+S` | Swap languages |
| `Ctrl+O` | `Cmd+O` | Open in the main window |
| `Ctrl+K` | `Cmd+K` | Use the source text as context, or open context |
| `Ctrl+Shift+K` | `Cmd+Shift+K` | Add the source text to the context |
| `Ctrl+I` | `Cmd+I` | Key nuances or phrase variants |
| `Ctrl+0` | `Cmd+0` | Quick model, if set up |
| `Ctrl+1` / `2` / `3` | `Cmd+1` / `2` / `3` | Basic / Standard / Best |
| `Esc` | `Esc` | Stop, or close the popup |

## Settings window

| Windows / Linux | macOS | Action |
| --- | --- | --- |
| `Ctrl+F` | `Cmd+F` | Search settings |
| `Enter` | `Enter` | Save (when not in a list, number box, button, tab or multi-line field) |
| `Esc` | `Esc` | Close lists and popups, clear the search, cancel a confirmation or cloning, or close settings |
| | `Cmd+W` | Close settings (asks if there are unsaved changes) |
