---
title: Glossary
sidebar_position: 5
description: Enforce consistent terminology and keep brand names or technical terms untranslated per profile and language pair.
---

# Glossary

The **Glossary** lets you define per-profile terminology rules so specific words, product names, or domain terms are always translated consistently—or left completely untranslated. Whenever rules match your active language pair, a **Glossary · N** badge appears in the Main Window options bar.

## Rule types and options

Each glossary rule consists of:

- **Source term:** The word or phrase to match in the source text.
- **Rule kind:**
  - **Translate as:** Forces the source term to be translated as your fixed target wording.
  - **Do not translate:** Keeps the source term verbatim in the output (ideal for product names, identifiers, or brand terms).
- **From / To language pair:** Scope a rule to a specific **From** and **To** language (or leave either set to **Any language** so it applies across pairs).
- **Case-sensitive (`Aa`):** Disabled by default. When checked, the rule instructs the model to match exact letter casing; when unchecked, case differences are ignored.
- **Enabled checkbox:** Each row in the Glossary list has a checkbox so you can pause a rule without deleting it.

## Managing rules in Settings → Glossary

Open **Settings → Glossary** (`Ctrl+,`) to create and organize rules for the active profile (changes apply immediately):

1. In **Add or edit rule**, enter the **Source term**, choose **Translate as** or **Do not translate**, and fill in the **Fixed translation** if applicable.
2. Pick **From** and **To** languages (or leave as **Any language**) and check **Case-sensitive** if needed.
3. Click **Add rule** to append the rule.
4. To edit an existing rule, select it in the list above, modify its fields, and click **Update** (or **Clear** to reset the draft fields).
5. Use **Move up** / **Move down** to reorder rules, or click **Delete** followed by **Confirm?** to remove a rule.

## Quick-add from Word Insights

You do not have to open Settings to build a glossary while translating:

1. Hover or `Ctrl+Click` (`Cmd+Click` on macOS) an underlined phrase in the Translation pane—or select a phrase and press `Ctrl+I`—to open the **Word insights** popover.
2. Click the **`⋯` (More actions)** menu in the top-right of the popover.
3. Choose **Save to glossary** (and pick the variant you want to lock in) or **Keep word untranslated**.

Hakata immediately saves a rule scoped to your current source and target languages and updates the **Glossary** badge. Selecting the same rule again in that menu toggles it off.

## How Hakata applies glossary rules

- **Language-pair matching:** A rule applies when it is enabled, its **To** language matches the target language (or is `Any`), and its **From** language matches the source language (or is `Any`, or Source is `Detect Language`).
- **On-demand prompt inclusion:** When translating, Hakata checks which matching glossary terms actually appear in the source text—folding case and diacritics (so `счёт` matches `счет` and `Häuser` matches `Haus`) and checking inflected word forms—so only relevant rules are sent in the system prompt.

## Import & Export (JSON)

In **Settings → Glossary**, use the header buttons to back up or share terminology lists:

- **Export…:** Writes all glossary rules in the active profile to a JSON file.
- **Import…:** Reads a JSON array file and merges new rules into the active profile.
  - Up to **5,000 entries** and **2 MB** per import file.
  - Invalid entries, rules missing a source term (or missing a target term when set to `Translate as`), and duplicate IDs are skipped.
  - Source and target terms are capped at `512` characters; language codes are normalized (`*` and `auto` become `Any language`).
