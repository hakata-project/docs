---
title: Glossary
sidebar_position: 5
description: Fixed translations for terms, and words that should not be translated.
---

# Glossary

The glossary makes sure certain words are always translated the same way, or not translated at all. It belongs to the profile. When rules match the current languages, a **Glossary · N** label appears in the main window.

## Rules

| Field | Meaning |
| --- | --- |
| **Source term** | The word or phrase to look for |
| Kind | **Translate as** (your translation) or **Do not translate** (kept as is, for product names and identifiers) |
| **From** / **To** | Which languages the rule applies to. **Any language** matches all |
| **Case-sensitive** (`Aa`) | Tells the model to apply the rule to this exact letter case only. Off by default |
| Checkbox | Turns the rule off without deleting it |

## Settings → Glossary

1. Enter the **Source term**, choose **Translate as** or **Do not translate**, and fill in **Fixed translation** if needed.
2. Pick the languages.
3. Click **Add rule**.

To edit a rule, select it, change the fields and click **Update** (**Clear** empties the fields). **Move up** and **Move down** change the order. **Delete**, then **Confirm?**, removes a rule. Changes apply immediately.

## Adding from the translation

1. Hover over an underlined phrase and `Ctrl`+click it (`Cmd` on macOS), or select a phrase and press `Ctrl+I`.
2. Open the `⋯` menu in the popup.
3. Choose **Save to glossary** (and the variant) or **Keep word untranslated**.

The rule is saved for the current language pair. Choosing the same item again removes it.

## When a rule applies

The rule must be enabled, its **To** language must be the target language or **Any**, and its **From** language must be the source language or **Any** (with **Detect Language**, any **From** fits).

Only the terms that appear in your text are sent to the model. The search ignores case and diacritics (`счёт` matches `счет`, `Häuser` matches `Haus`) and finds other word forms.

## Import and export

**Export…** writes all rules of the profile to a JSON file. **Import…** adds rules from such a file:

- up to 5,000 entries and 2 MB per file;
- invalid entries, rules without a source term (or without a target for **Translate as**) and repeated IDs are skipped;
- terms are cut to 512 characters, and the language codes `*` and `auto` become **Any language**.
