---
title: Alternatives & Word Insights
sidebar_position: 6
description: Compare alternative translations, inspect inline Word Insights, preview and swap phrase nuances, rewrite surrounding grammar with AI, and save terms to your glossary.
---

# Alternatives & Word Insights

After a translation finishes, Hakata gives you two extra ways to explore wording without re-typing your prompt: **Alternative translations** (whole-text variations) and **Key nuances / Word insights** (phrase-level variants, explanations, and smart substitutions).

## Alternative translations

Click the **Alternative translations** button in the Translation pane toolbar to request distinct phrasings of the entire text (requires a finished, non-outdated translation).

![Alternative translations card](/img/docs/en/alternatives.webp)

- **Count (`1–5`, default `3`):** Set how many alternatives to request each time in **Settings → Translation → Alternatives count**.
- **Source style note & explanations:** The card summarizes the style of the source text and gives a brief explanation of what changed in each alternative.
- **Diff toggle:** Turn on **Diff** in the card header to highlight words added or removed relative to the original translation.
- **Apply & Copy:** Click **Apply** on any row to replace the translation (the active row displays **In use** and is undoable with `Ctrl+Z`), or click the copy icon to copy a single alternative.
- **`+ More`:** Requests another batch of non-duplicate alternatives and appends them to the list.
- **History preservation:** By default (**Settings → General → Keep alternatives & insights**), loaded alternatives are stored with the history entry so restoring it later brings them back at zero extra tokens.

## Key nuances (Word insights)

**Word insights** highlights words or phrases that carry nuance, idiom, or register choices and gives you instant, grammatically inflected replacements.

### Automatic vs. on-demand loading

- **Key nuances button (`Ctrl+I`):** Click the lightbulb icon in the Translation toolbar—or press `Ctrl+I` (`Cmd+I` on macOS) with no text selected—to scan the full translation and open the **Key nuances** overview card. When insights are already cached for the current translation, a small status dot appears on the lightbulb icon (highlighted when you have applied edits).
- **Auto-load (off by default):** You can enable **Auto-load word insights** in **Settings → Translation** so short translations (up to `400` characters by default) are quietly scanned and underlined in the background. After you manually swap a word variant for the first time, Hakata also offers once via an inline prompt (*"Underline such words automatically?"*) to turn this on.

### Working with underlined phrases & the popover

![Popover with variants for one word](/img/docs/en/word-popover.webp)

When Word Insights are loaded, key phrases in the Translation pane are underlined:

- **Hover preview:** Rest the pointer over an underlined phrase (`260 ms` delay) to open the floating nuance popover. Moving away closes it after `400 ms`, unless you move onto the card or interact with it.
- **Pin the popover (`Ctrl+Click`):** Hold `Ctrl` (`Cmd` on macOS) and click an underlined phrase to pin the popover open. You can drag the popover by its handle (double-click the handle to reset position).
- **Hovering / keyboard preview:** Moving over or arrowing through variants previews the substitution live in the Translation pane without altering your undo history until you apply one.
- **Click or press `1`–`9` / `Enter`:** Applies the selected variant in place. If the identical word appears multiple times in the translation and wasn't disambiguated yet, Hakata highlights all occurrences and asks you to click the exact one to replace.
- **Revert (`Backspace`):** Restores that single word back to its original translated wording (also available via the **Revert** button in the popover footer or overview card).
- **Other popover keys:** `Up`/`Down` moves between variants, `Left`/`Right` steps to the previous or next loaded word, and `Esc` closes the popover.

### Selecting any word or phrase (`Variants` pill & `Ctrl+I`)

Want alternatives for a specific word or phrase that wasn't underlined?

1. Select any word or short phrase (up to **`160` characters**, single line) in either the **Source** or **Translation** pane.
2. Click the floating **`Variants`** pill that appears under your selection, right-click and choose **Phrase variants**, or press `Ctrl+I` (`Cmd+I` on macOS).
3. If the phrase is already cached in loaded insights, the pill shows `Variants (N)` and opens instantaneously at `0` extra tokens; otherwise Hakata queries your insights model for that exact span.

:::note[Same-pane selection vs. `Ctrl+I`]
Pressing `Ctrl+I` with your caret inside an already-underlined phrase opens that phrase's popover at `0` extra tokens. Pressing `Ctrl+I` with a custom selection inspects that selection. Pressing `Ctrl+I` elsewhere toggles the **Key nuances** overview card.
:::

### More actions (`⋯` menu) in the popover

Click **`⋯`** in the top-right corner of the nuance popover for deeper actions:

- **Save to glossary:** Pin any variant as a permanent `Translate as` rule for the current language pair.
- **Copy:** Copy an individual variant to the clipboard.
- **Keep word untranslated:** Add a `Do not translate` rule for the source term to your [Glossary](/docs/translation/glossary).
- **More formal / More casual / Shorter:** Request additional steered variants (or click **`+ More`** in the popover footer for general alternatives).
- **Adjust phrase with AI:** Available after you apply a variant—asks the translation model to adjust surrounding grammar, gender, articles, capitalization, or word order around the swapped phrase.
- **All nuances (`N`) / Refresh:** Switch to the full **Key nuances** overview card or re-scan the translation.

### Key nuances overview card

![Key nuances overview card](/img/docs/en/nuances.webp)

When open at the bottom of the Translation pane, the **Key nuances** card lists every analyzed word with its source term, original vs. current wording, nuance category badge, glossary badge, contextual note, and clickable variant chips:

- Click the **source term** to highlight and jump to it in the Source pane.
- Click the **current phrase chip** to highlight and jump to it in the Translation pane.
- Click any **variant chip** to apply it, click the **tune** icon to open that word in the popover, or click **Revert** to restore that word.

## Settings → Translation → Word insights

Customize Word Insights behavior under **Settings → Translation**:

| Setting | Default | Details |
| --- | --- | --- |
| **Auto-load word insights** | Off | Quietly underline key nuances in short Main Window translations. |
| **Max source length for auto-load** | `400` chars | Skips auto-load on longer inputs (`0` disables). |
| **Provider / Model / Reasoning effort** | Same as the translation | Optional dedicated route for Word Insights in both Main Window and Quick Translate. Note that **Adjust phrase with AI** always uses the translation model. |
| **Maximum words to analyze** | `4` (`1–6`) | How many nuanced words or phrases to extract per full scan. |
| **Variants per word** | `3` (`2–5`) | How many variants to suggest per word or phrase. |
| **Explanation language** | `UI language` | Language for categories, notes, and explanations across **Word insights** and **Alternative translations**: `UI language`, `Source language`, `Target language`, or `English`. |
