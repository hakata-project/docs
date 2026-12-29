---
title: Alternatives & Word Insights
sidebar_position: 6
description: Other versions of the whole translation, and other wordings for single words and phrases.
---

# Alternatives & Word Insights

Once a text is translated, you can ask for other versions of all of it (**Alternative translations**) or of single words (**Key nuances**, also called Word insights).

## Alternative translations

Click **Alternative translations** in the translation toolbar. The translation has to be finished and not outdated.

![Alternative translations card](/img/docs/en/alternatives.webp)

- The number of versions (1 to 5, 3 by default) is set in **Settings → Translation → Alternatives count**.
- The card describes the style of the source and explains what each version does differently.
- **Diff** highlights words added or removed compared with the model's original translation.
- **Apply** replaces the translation (the row shows **In use**, `Ctrl+Z` undoes it). The copy icon copies one version.
- **+ More** adds more versions without repeats.

Loaded versions are saved in history, so reopening an entry costs no tokens (**Settings → General → Keep alternatives & insights**, on by default).

## Key nuances

Word insights underlines words and phrases where the choice matters (nuance, idiom, register) and offers replacements in the right grammatical form.

Click the lightbulb in the translation toolbar, or press `Ctrl+I` (`Cmd+I` on macOS) with nothing selected. A dot on the lightbulb means they are already loaded (highlighted if you have applied changes).

To have them load by themselves for short texts (up to 400 characters), turn on **Auto-load word insights** in **Settings → Translation**. Hakata also offers this once after your first word replacement (*"Underline such words automatically?"*).

### Underlined phrases

![Popover with variants for one word](/img/docs/en/word-popover.webp)

Hold the pointer over an underlined phrase to see its variants. The popup closes shortly after you move away, unless you move onto it. `Ctrl`+click (`Cmd`+click) pins it, and you can drag it by the handle (double-click the handle to reset).

| Key | Action |
| --- | --- |
| Pointer or arrows over a variant | Preview in the text, nothing changes yet |
| Click, `1`–`9` or `Enter` | Apply the variant |
| `Up` / `Down` | Move between variants |
| `Left` / `Right` | Previous or next word |
| `Backspace` | Restore the original word (also the **Revert** button) |
| `Esc` | Close |

If the same word occurs several times and it isn't clear which one you mean, all are highlighted and you click the right one.

### Any word or phrase

1. Select up to 160 characters on one line, in the source or the translation.
2. Click the **Variants** button under the selection, choose **Phrase variants** on right-click, or press `Ctrl+I`.

If the phrase is already loaded, the button shows `Variants (N)` and opens at once without using tokens. Otherwise the model is asked about that phrase.

`Ctrl+I` with the cursor inside an underlined phrase opens its popup. With nothing selected and the cursor elsewhere, it opens or closes the **Key nuances** card.

### The ⋯ menu

- **Save to glossary:** saves a variant as a **Translate as** rule.
- **Keep word untranslated:** adds a **Do not translate** rule to the [glossary](/docs/translation/glossary).
- **Copy:** copies a variant.
- **More formal**, **More casual**, **Shorter:** asks for variants of that kind. **+ More** asks for general ones.
- **Adjust phrase with AI:** after applying a variant, the model fixes the grammar around it (gender, articles, capitals, word order).
- **All nuances (N)** / **Refresh:** opens the full card, or scans the translation again.

### Key nuances card

![Key nuances overview card](/img/docs/en/nuances.webp)

The card under the translation lists every analyzed word with the source term, the original and current wording, labels, a note and variants. Click the source term or the current phrase to find it in the text. Click a variant to apply it, the tune icon to open the popup, or **Revert** to restore the word.

## Settings

Under **Settings → Translation**:

| Setting | Default | Notes |
| --- | --- | --- |
| **Auto-load word insights** | Off | Underlines words in short texts in the main window |
| **Max source length for auto-load** | `400` | Longer texts are skipped. `0` turns auto-load off |
| **Provider / Model / Reasoning effort** | Same as translation | A separate model for Word Insights, used in the main window and Quick Translate. **Adjust phrase with AI** always uses the translation model |
| **Maximum words to analyze** | `4` (1 to 6) | Words per scan |
| **Variants per word** | `3` (2 to 5) | |
| **Explanation language** | **UI language** | Or **Source language**, **Target language**, **English**. Also applies to alternative translations |
