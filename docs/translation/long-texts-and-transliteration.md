---
title: Long Texts & Transliteration
sidebar_position: 7
description: How long texts are split into parts, and Latin transliteration for other scripts.
---

# Long texts & transliteration

## Long texts

A text longer than the threshold is translated in parts. The footer says `Long input - will translate in chunks`, then shows progress, such as `Translating (2/5)…`.

The text is split between paragraphs if possible, otherwise between lines, sentences or words. Blank lines and spacing stay as they were. Each part is at most 60% of the threshold (but not under 500 characters). From the second part on, the model also sees the last 400 characters of the previous part and of its translation, so that terms and tone stay the same.

If you press `Esc` or a part fails, the finished parts stay (and are saved to history if history is on). Running the same translation again continues from there, so you don't pay for them twice.

### Settings → Translation → Long texts

| Setting | Default | Notes |
| --- | --- | --- |
| **Auto-split long texts** | On | Off sends the whole text in one request |
| **Split threshold** | `20,000` characters | For remote models, `500` to `1,000,000` |
| **Split threshold for local models** | `2,500` characters | For servers on this computer. The smaller of the two thresholds applies. Ollama often has a 4,096-token context; raise the value if yours is bigger |

## Transliteration

After translating, Hakata can show how the text reads in Latin letters: Hepburn for Japanese, Pinyin with tones for Chinese, Revised Romanization for Korean, and so on.

It is only requested when the source or translation has letters from another script (Cyrillic, Arabic, Greek, Hebrew, CJK, kana, Hangul, Indic, Thai, Georgian, Ethiopic and others). Latin letters with accents don't count.

The **Basic** tier model is used (or the one picked in the header), and if it fails, the translation model. The result is saved in history.

### Settings → Translation → Transliteration

| Setting | Default | Notes |
| --- | --- | --- |
| **Show transliteration** | On | |
| **Character limit** | `400` | Longer texts are not transliterated. `0` turns it off |
| **Also under original text** | On | Off shows it only for the translation |
