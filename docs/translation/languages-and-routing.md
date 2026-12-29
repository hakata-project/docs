---
title: Languages & Auto-Detect Routing
sidebar_position: 2
description: Search 155 languages and regional variants, pin favorites, swap pairs, and configure auto-detect language routing rules.
---

# Languages & Auto-Detect Routing

Hakata includes **155 language and regional variant entries** (such as `Chinese (Simplified)`, `Chinese (Traditional)`, `English (UK)`, `English (US)`, `French (Canada)`, `Portuguese (Brazil)`, and `Spanish`) plus **Detect Language** (`auto`) for the source picker.

## Language pickers

Both the **Source** and **Target** dropdowns in the [Main Window](/docs/translation/main-workspace) are searchable pickers:

- **Search by name or code:** Open either picker and start typing a language name (for example, `Japanese`) or an ISO code (`ja`, `zh_tw`, `pt_br`).
- **Clear search (`Ctrl+L`):** Press `Ctrl+L` (or click the clear button inside the search box) to reset the filter.
- **Pin favorites (`Alt+S`):** Click the star icon on any language row—or highlight a row and press `Alt+S`—to pin or unpin it as a favorite.
- **Smart ordering:** Both pickers list **Detect Language** (Source only), followed by your **pinned favorites** in the order you starred them, then languages ranked by **how often you use them in history**, and finally all remaining languages alphabetically.

### Swapping languages

Click the **Swap** button between the pickers—or press `Ctrl+Shift+S` (`Cmd+Shift+S` on macOS)—to reverse the translation direction:

- If both Source and Target are concrete languages, they swap places.
- If Source is set to **Detect Language** and Hakata has already detected a source language for the current text (shown in the `Detected (<Language>)` chip), swapping moves that detected language into **Target** and moves the previous Target language into **Source**.

## Automatic language detection

When Source is set to **Detect Language** (or when you paste text in a different script while an explicit source language is selected):

1. **Zero-token local detection:** Hakata first inspects Unicode script families, letter trigrams, and common words locally on your device using zero API tokens. For longer texts, it also checks script compatibility against your selected source language.
2. **Model fallback (`Basic` tier):** If the local detector is unsure (for example, very short or ambiguous Latin-script input), Hakata sends a compact sample to your **Basic** tier model (or to the header's active session model override, if you set one) to identify the language. Long inputs are sampled across **5 evenly spaced 100-character slices** from start to end so headers, links, or footers in another language do not skew detection.
3. **Click to lock:** After detection, the `Detected (<Language>)` chip appears in the Source header. Click it whenever you want to lock that language as the explicit Source selection.

### Same-language handling

If you try to translate when Source and Target resolve to the same language:

- **Explicit source mismatch:** If your input text is clearly written in a different script from the Source language you left selected (for example, Source is set to `English` but you paste Japanese text), Hakata automatically switches to auto-detection. If the detected language turns out to match your Target language, Hakata flips the Target language to your previous Source language so you still get a useful translation.
- **Already in target language:** In the Main Window, if the source text is already in the Target language and no routing rule applies, Hakata notifies you (`Already in <Language> — choose a different target language`) without wasting a translation request. In [Quick Translate](/docs/quick-translate/overview-and-triggers), it can automatically switch to your configured **Fallback language** instead.

## Auto-detect language routing rules

**Auto-detect language routing rules** let you define automatic target languages based on what language Hakata detects—for example, *"Whenever the input is Japanese, translate to English; whenever it is any other language, translate to Japanese."*

![Language routing rules in Settings](/img/docs/en/settings-routing.webp)

Configure them in **Settings → Translation → Language routing rules**:

1. Toggle **Apply in Quick Translate** and/or **Apply in main window** depending on where you want rules to run (both are enabled by default).
2. Click **Add rule** to add a row.
3. Choose the **Source** language (any specific language, or **`*` Any other language** as a catch-all wildcard) and the **Target** language.
4. Use the checkbox on each row to temporarily enable or pause a rule without deleting it, or click the remove button (`×`) to delete it.

### How rules match

When Source is set to **Detect Language** (or auto-switched on script mismatch) and the active surface's toggle is enabled, Hakata evaluates enabled rules in this priority order:

1. **Exact ISO match** (for example, `zh_tw` → `en`).
2. **Language family match** — a generic base code such as `zh`, `en`, `pt`, or `no` matches regional variants (`zh_cn`, `en_gb`, `pt_br`, `nb`/`nn`), while distinct variant-to-variant pairs (such as `zh_cn` → `zh_tw`) remain allowed.
3. **Wildcard (`*` Any other language)** — applies when no specific rule matches, as long as the detected source language is not already in the rule's target language family.

:::tip[Overriding a rule for one translation]
In the Main Window, if you manually pick a different **Target** language (or swap languages) for the text currently in the Source box, Hakata respects your manual choice for that text instead of re-applying the routing rule.
:::
