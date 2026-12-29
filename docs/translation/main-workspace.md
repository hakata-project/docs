---
title: Main Workspace
sidebar_position: 1
description: What is where in the main window, from the header and source box to the translation toolbar and footer.
---

# Main window

![Main window with five numbered areas](/img/docs/en/main.webp)

*1 header · 2 History sidebar · 3 language and options bar · 4 Source and Translation panes · 5 footer*

Hakata translates text and speech. It can't recognize text in pictures or screenshots. To translate text from another application, copy it and paste (`Ctrl+Shift+V`), use [Quick Translate](/docs/quick-translate/overview-and-triggers), or drop a text file onto the window.

On macOS, use `Cmd` instead of `Ctrl` in the shortcuts below.

## Header

| Control | What it does |
| --- | --- |
| Sidebar button (`Ctrl+B`) | Shows or hides [History](/docs/speech-and-history/history-and-costs). Drag the divider to set its width from `150` to `420` px (`210` by default) |
| Model button | Uses [another model](/docs/translation/models-and-tiers) for now, without changing your settings |
| Profile name | Switches [profiles](/docs/speech-and-history/profiles) or opens **Manage profiles…** |
| Quick Translate (`Ctrl+Shift+Q`) | Opens the [popup](/docs/quick-translate/overview-and-triggers) |
| Keyboard shortcuts | Lists the main [shortcuts](/docs/reference/keyboard-shortcuts) |
| Theme | Switches between **Light**, **Dark** and **Follow OS** |
| **Settings** (`Ctrl+,`) | Opens settings. The icon changes when a new version is out |

## Language and options bar

Below the header are the [source and target languages](/docs/translation/languages-and-routing), the swap button (`Ctrl+Shift+S`), the [quality tier](/docs/translation/models-and-tiers) (**Basic / Standard / Best**), [**More options**](/docs/translation/options-and-presets) and labels for the active glossary and preset.

## Source pane

![Source pane buttons](/img/docs/en/toolbar-source.webp)

*1 Paste · 2 Microphone · 3 Clear*

`Ctrl+K` puts the cursor in the source box from anywhere in the window. Drag the divider between the two panes to resize them.

- **Paste** (`Ctrl+Shift+V`) replaces the source text with the clipboard.
- **Microphone** records up to 5 minutes (`16 kHz`, 16-bit mono WAV). Click again to get the text, which is added after what is already in the box. See [Speech & Dictation](/docs/speech-and-history/speech-and-dictation).
- **Clear** (`Ctrl+N`) empties both panes, stops the running request and resets the usage counter.

You can drop a plain text file of up to 1 MB (`1,048,576` bytes) onto the window, or drop text itself. If you drop several files, the first is loaded and you are told how many were skipped. Folders, symbolic links (or files inside linked folders), empty files and binary files (with `NUL` bytes) are refused.

The source box can also show:

- `Detected (<Language>)` next to the title, when the language is detected or the script doesn't match the chosen language. Click it to fix that language.
- A [Latin transliteration](/docs/translation/long-texts-and-transliteration) under text in another script, up to 400 characters by default.
- A **Variants** button when you select a word or short phrase (one line, up to 160 characters). Also **Phrase variants** on right-click, or `Ctrl+I`. See [Alternatives & Word Insights](/docs/translation/alternatives-and-insights).
- A [SecretGuard](/docs/security-and-updates/secret-guard) warning, if the text contains a key, token or password. You choose **Clear**, **Mask & translate**, **Translate safely** or **Translate anyway**.

## Translation pane

The translation appears as the model sends it. Invisible control characters and text-direction overrides are removed.

![Translation pane buttons](/img/docs/en/toolbar-translation.webp)

*1 Revert to original · 2 Changes from original · 3 Copy · 4 Favorite · 5 Listen · 6 Export audio · 7 Alternative translations · 8 Key nuances · 9 Back-translation. Buttons 1 and 2 appear after you change the translation.*

Once the translation is finished, you can edit it right in the box. The changes are saved to history when you leave the box or start another action.

| Button | What it does |
| --- | --- |
| **Revert to original** | Brings back the model's translation (`Ctrl+Z` undoes this) |
| **Changes from original** | Shows what you added and removed |
| Copy (`Ctrl+Shift+C`) | Copies the translation |
| Favorite | Marks the history entry so it shows under **Favorites** and keeps its audio |
| Listen | Reads the translation aloud. `Ctrl`+click generates the audio again instead of using the saved copy |
| Export audio | Saves it as `.mp3`, `.wav`, `.ogg`, `.flac`, `.m4a`, `.aiff` or `.webm` |
| **Alternative translations** | Asks for 1 to 5 [other versions](/docs/translation/alternatives-and-insights) |
| **Key nuances** | Underlines words with [other possible wordings](/docs/translation/alternatives-and-insights) |
| Back-translation | Translates the result back so you can spot omissions. **Diff vs source** is on by default. Editing the translation removes the card |

If you change the text, languages, options or model after translating, you see **Outdated - source or options changed** with an **Update** button (`Ctrl+Enter`). The message goes away if you put everything back.

## Footer

The footer shows the character count, progress and errors. For errors you can fix in settings, such as a wrong key or address, there is an **Open Settings** link.

The usage label shows input (`↑`) and output (`↓`) tokens and the cost. `(approx.)` means the provider didn't report usage. Click it (or **Set token price**) to see or change the [prices](/docs/speech-and-history/history-and-costs).

`Long input - will translate in chunks` means the text will be [split into parts](/docs/translation/long-texts-and-transliteration).

Buttons:

- **Translate** (`Ctrl+Enter`). Disabled until you add a provider.
- **Stop** (`Esc`) stops a request, recording or playback. Text already received is kept.
- **Retry** appears after an error that may not repeat.
- **New** (`Ctrl+N`) clears both panes.
