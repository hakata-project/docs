---
title: Long Texts & Transliteration
sidebar_position: 7
description: Understand how Hakata splits long documents across context-aware chunks and generates non-Latin transliteration lines.
---

# Long Texts & Transliteration

Hakata includes built-in safeguards for long documents that exceed a model's comfortable context window, as well as automatic Latin-script transliteration for non-Latin languages.

## Long texts (auto-splitting)

When an input exceeds your configured character threshold, Hakata displays **`Long input - will translate in chunks`** in the Main Window footer and automatically splits the text into manageable parts.

### How chunking preserves context

1. **Boundary-aware splitting:** Hakata prefers clean breaks in order—**paragraph breaks**, then **line breaks**, then **sentence endings** (Latin/Cyrillic `. ! ? …` and CJK `。 ！ ？`), then **word boundaries**, and finally safe character boundaries (never splitting UTF-16 surrogate pairs). Original separators (blank lines, newlines, spaces) are preserved and stitched back verbatim.
2. **Balanced chunk size:** Target max chunk length is `60%` of the active threshold (clamped between `500` characters and the threshold), leaving room for instructions, context, and the translated output.
3. **Rolling context across parts:** For chunk 2 and onward, Hakata passes up to **`400` characters** of the preceding source tail and **`400` characters** of the preceding translation tail inside a `preceding_context` reference block (not translated itself) so terminology, pronouns, and tone stay consistent across the document.
4. **Resuming interrupted runs:** During a multi-chunk translation, the footer shows progress (`Translating (2/5)…`). If you cancel (`Esc`) or a later chunk fails, completed chunks remain visible (and are saved to history when history saving is active). Retrying the exact same run resumes from the chunks already completed instead of re-paying for earlier chunks.

### Configuring thresholds (`Settings → Translation → Long texts`)

| Setting | Default | Description |
| --- | --- | --- |
| **Auto-split long texts** | Enabled | Turn off to always send the entire input in a single request. |
| **Split threshold** | `20,000` chars | Character count above which cloud or remote models split inputs (`500`–`1,000,000`). |
| **Split threshold for local models** | `2,500` chars | Applies when the active provider is a local endpoint (such as `localhost` / loopback) and is smaller than the general threshold. Useful because servers like Ollama often default to a `4,096`-token context window; raise this if your local model has a larger context configured. |

## Transliteration

When enabled, Hakata requests a readable Latin-letter romanisation (such as Hepburn for Japanese, Pinyin with tones for Chinese, or Revised Romanization for Korean) after the translation completes.

- **Zero extra cost on Latin pairs:** Hakata checks character scripts locally before sending anything. If neither the source nor the translation contains non-Latin script characters (Cyrillic, Arabic, Greek, Hebrew, CJK, kana, Hangul, Indic, Thai, Georgian, Ethiopic, etc.; accented Latin letters do not trigger it), the transliteration request is skipped completely.
- **Model routing:** Transliteration runs on your **Basic** tier route (unless you have selected a session model override in the Main Window header), falling back to the active translation route if Basic fails.
- **Cached in history:** Transliteration lines are saved with the history entry so restoring an entry displays them again without another API call.

### Configuring transliteration (`Settings → Translation → Transliteration`)

| Setting | Default | Description |
| --- | --- | --- |
| **Show transliteration** | Enabled | Generates Latin-letter romanisation for non-Latin scripts. |
| **Character limit** | `400` chars | Maximum source length (in characters) to transliterate; set to `0` to turn transliteration off. Long texts skip transliteration to avoid visual clutter and extra cost. |
| **Also under original text** | Enabled | Shows an italicized romanisation line beneath the Source pane in addition to the Translation pane. Turn off to keep the Source pane uncluttered and romanise only the translation. |
