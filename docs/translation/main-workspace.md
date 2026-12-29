---
title: Main Workspace
sidebar_position: 1
description: Explore the Hakata Main Window layout, header controls, Source and Translation panes, file drop, inline editing, back-translation, and footer actions.
---

# Main Workspace

The **Main Window** is Hakata's full-featured workspace for translating text, refining phrasing, inspecting nuances, and reviewing history. It is organized into five areas: the top **header**, the **History sidebar** on the left, the **language and options bar**, the **dual-pane workspace** in the center, and the **footer** at the bottom.

![Main window with five numbered areas](/img/docs/en/main.webp)

*1 header · 2 History sidebar · 3 language and options bar · 4 Source and Translation panes · 5 footer*

:::note[Text-only translation]
Hakata is a text and speech translator. There is **no** OCR or screenshot-region capture built into the application. To translate text from another app, copy or select it with [Quick Translate](/docs/quick-translate/overview-and-triggers), paste it (`Ctrl+Shift+V`), or drop a plain text file onto the window.
:::

## Header controls

Across the top of the Main Window, the header gives you quick access to session-level controls (using `Cmd` instead of `Ctrl` for in-app shortcuts on macOS):

- **Sidebar toggle (`Ctrl+B`):** Show or hide the [History sidebar](/docs/speech-and-history/history-and-costs) on the left. You can also drag the divider between the sidebar and the workspace to resize it between `150` and `420` px (default `210` px).
- **Model quick-switcher:** Click the model chip to temporarily override the provider and model for the current Main Window session without modifying your saved tier settings. See [Models & Quality Tiers](/docs/translation/models-and-tiers).
- **Profile switcher:** Displays the active [profile](/docs/speech-and-history/profiles) (such as `default`). Click it to switch profiles or jump to **Manage profiles…**.
- **Quick Translate (`Ctrl+Shift+Q`):** Opens the [Quick Translate](/docs/quick-translate/overview-and-triggers) floating popup.
- **Keyboard shortcuts:** Opens a quick reference popover listing the main workspace shortcuts. See [Keyboard Shortcuts](/docs/reference/keyboard-shortcuts).
- **Appearance (Theme):** Cycles the color theme between **Light**, **Dark**, and **Follow OS** (`System`).
- **Settings (`Ctrl+,`):** Opens the Settings window. When a newer release of Hakata is detected, this icon switches to an update indicator.

## Language & options bar

Directly below the header sit the **Source** and **Target** language pickers, the **Swap** button (`Ctrl+Shift+S`), the **Basic / Standard / Best** quality tier selector, the collapsible **More options** deck, and any active **Glossary** or **Preset** badges.

- For language selection and auto-detect rules, see [Languages & Auto-Detect Routing](/docs/translation/languages-and-routing).
- For quality tiers and model routing, see [Models & Quality Tiers](/docs/translation/models-and-tiers).
- For tone, audience, context, and presets, see [Translation Options & Presets](/docs/translation/options-and-presets).

## Dual-pane workspace

The center workspace splits **Source** (left) and **Translation** (right) with a draggable vertical splitter so you can resize either pane.

### Source pane

![Source pane buttons](/img/docs/en/toolbar-source.webp)

*1 Paste · 2 Microphone · 3 Clear*

Type or paste text directly into the **Source** editor (`Ctrl+K` focuses the source box from anywhere in the window). The Source pane header and editor include:

- **Detected language chip:** When Source is set to **Detect Language** (or when Hakata detects a script mismatch against the chosen source language), a clickable `Detected (<Language>)` chip appears next to the **Source** title. Click it to lock that language as the explicit Source language.
- **Paste (`Ctrl+Shift+V`):** Replaces the source text with the current clipboard text, clears any stale non-error status, and focuses the input box.
- **Microphone (Dictation):** Click to record speech (`16 kHz`, 16-bit mono PCM WAV, up to **5 minutes** per take), then click again to transcribe it into the source box via `/audio/transcriptions`. Transcribed text is appended to any existing source text rather than overwriting it. See [Speech & Dictation](/docs/speech-and-history/speech-and-dictation).
- **Clear (`Ctrl+N`):** Clears both the Source and Translation panes, cancels any in-flight run, resets the usage display, and focuses the source box.
- **Drag-and-drop file loading:** Drag plain text files directly onto the Main Window to load them into the Source pane.
  - **Size limit:** Files up to **1 MB** (`1,048,576` bytes) are accepted.
  - **One file at a time:** If you drop multiple files, Hakata loads the first file and notes how many additional files were skipped.
  - **Safety & format checks:** Folders, symbolic links (or files inside symlinked parent paths), empty files, and binary files containing `NUL` (`\0`) bytes are rejected with a status message. Dropping plain text directly is also supported.
- **Source transliteration:** For non-Latin scripts within the character limit (default `400` characters), an italicized Latin-letter reading appears beneath the source text. See [Long Texts & Transliteration](/docs/translation/long-texts-and-transliteration).
- **Phrase variants:** Highlighting a word or short phrase (up to `160` characters on a single line) reveals a floating **Variants** pill (also available from the right-click menu as **Phrase variants** or via `Ctrl+I`). See [Alternatives & Word Insights](/docs/translation/alternatives-and-insights).
- **SecretGuard banner:** If [SecretGuard](/docs/security-and-updates/secret-guard) detects an API key, token, private key, or credential, a warning banner pauses sending and lets you **Clear**, **Mask & translate**, **Translate safely** (local placeholder round-trip), or **Translate anyway**.

### Translation pane

As your provider responds, Hakata streams the translation live into the **Translation** pane while stripping invisible control or bidirectional override characters.

![Translation pane buttons](/img/docs/en/toolbar-translation.webp)

*1 Revert to original · 2 Changes from original · 3 Copy · 4 Favorite · 5 Listen · 6 Export audio · 7 Alternative translations · 8 Key nuances · 9 Back-translation. Buttons 1 and 2 appear after you change the translation.*

- **Inline editing:** Once streaming finishes (and no AI phrase rewrite is running), the Translation box becomes editable. Click directly inside the translation to adjust wording; edits are saved automatically to the current history entry when focus leaves the box or when you start another action.
- **Revert to original & Changes from original:** As soon as you edit the translation (or apply an alternative or Word Insight variant), two toolbar buttons appear:
  - **Revert to original:** Restores the provider's original translation (undoable with `Ctrl+Z`).
  - **Changes from original:** Opens an inline diff card highlighting additions and removals between the original output and your current text.
- **Copy (`Ctrl+Shift+C`):** Copies the full translation to the clipboard and briefly displays a `Copied` confirmation in the footer.
- **Favorite:** Stars or unstars the active history entry so it appears under the **Favorites** filter in the History sidebar and retains its cached audio.
- **Listen & Export audio:** Click the speaker button to synthesize and play the translation via `/audio/speech` (`Ctrl+Click` — or `Cmd+Click` on macOS — forces a fresh render instead of replaying from the local encrypted cache). Click the download icon to export the rendered audio as `.mp3`, `.wav`, `.ogg`, `.flac`, `.m4a`, `.aiff`, or `.webm`. See [Speech & Dictation](/docs/speech-and-history/speech-and-dictation).
- **Alternative translations:** Requests `1–5` alternative renderings with brief explanations and an optional diff view. See [Alternatives & Word Insights](/docs/translation/alternatives-and-insights).
- **Key nuances (Word insights):** Highlights nuanced words and phrases with inline underlines, hover previews, click-to-replace variants, AI-adjusted rewrites, and one-click Glossary rules. See [Alternatives & Word Insights](/docs/translation/alternatives-and-insights).
- **Back-translation:** Click the translate-back icon to translate the current output literally back into the source language so you can check for omissions or drift. The card includes a **Diff vs source** toggle (enabled by default) and a **Copy** button. Back-translation clears automatically if you manually edit the translation.
- **Outdated banner:** If you edit the source text, switch languages, change options/presets, or switch models/tiers after a translation finishes, an **Outdated - source or options changed** banner appears above the output with an **Update** button (`Ctrl+Enter`). Editing back to the exact previous source, languages, and options clears the banner automatically.

## Footer bar

The footer tracks progress, billing, and run actions:

- **Progress bar:** An indeterminate progress bar runs along the top edge of the footer during active translations, chunked passes, extras requests, dictation transcription, or audio rendering.
- **Character count:** Displays the live character count of the Source pane.
- **Usage / Cost chip:** Shows input (`↑`) and output (`↓`) tokens (marked `(approx.)` if the provider did not report usage) plus the estimated or provider-reported cost. Click the chip (or **Set token price**) to view or override the per-1M-token input and output rates for the active provider and model. See [History & Cost Tracking](/docs/speech-and-history/history-and-costs).
- **Long input indicator:** Appears when the source text exceeds your configured chunk threshold (`Long input - will translate in chunks`). See [Long Texts & Transliteration](/docs/translation/long-texts-and-transliteration).
- **Status line:** Shows run timing (for example, `Done in 1.2s`), chunk progress (`Translating (2/4)…`), or actionable errors. When a configuration issue can be fixed in Settings (such as an invalid API key or base URL), an **Open Settings** link appears right next to the status message.
- **Action buttons:**
  - **Retry:** Appears when a translation fails on a retryable error, letting you re-run immediately.
  - **New:** Clears both panes and focuses the Source box (`Ctrl+N`).
  - **Stop (`Esc`):** Shown while any request, recording, or playback is active; cancels the active task while preserving any streamed partial text (partial translations are kept in history when saved).
  - **Translate (`Ctrl+Enter`):** Starts translating the source text. Disabled when no provider is configured in **Settings → Providers**.
