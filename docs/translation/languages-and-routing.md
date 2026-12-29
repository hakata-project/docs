---
title: Languages & Auto-Detect Routing
sidebar_position: 2
description: Choosing languages, automatic detection, and rules that pick the target language for you.
---

# Languages

Hakata has 155 languages and regional variants, such as `English (UK)`, `English (US)`, `Chinese (Simplified)`, `Chinese (Traditional)` or `Portuguese (Brazil)`. The source list also has **Detect Language**.

## Language lists

Type a name (`Japanese`) or code (`ja`, `zh_tw`, `pt_br`) to search. `Ctrl+L` or the button in the search box clears it.

Click the star, or highlight a language and press `Alt+S`, to make it a favorite. The list shows **Detect Language** first (source only), then favorites in the order you added them, then languages you use most in history, then the rest alphabetically.

## Swapping

The **Swap** button or `Ctrl+Shift+S` (`Cmd+Shift+S` on macOS) swaps source and target. With **Detect Language** selected and a language already detected, that language becomes the target and the old target becomes the source.

## Detection

Hakata first tries to detect the language on your computer, by the script, letter combinations and common words. This costs no tokens.

If that isn't enough (very short or ambiguous Latin text), a short sample goes to the **Basic** tier model, or to the model picked in the header. For long texts the sample is five pieces of 100 characters spread over the whole text, so a header or footer in another language doesn't mislead it.

The result appears as `Detected (<Language>)`. Click it to fix that language.

### Source and target match

- If your text is clearly in a different script from the source language you chose (say the source is `English` and you paste Japanese), detection turns on. If the detected language is the target, the previous source becomes the target.
- If the text is already in the target language and no routing rule applies, the main window tells you so, asks you to choose another target language and sends nothing. [Quick Translate](/docs/quick-translate/overview-and-triggers) switches to your fallback language instead.

## Routing rules

A rule sets the target language depending on the detected source. For example, Japanese goes to English and everything else goes to Japanese.

![Language routing rules in Settings](/img/docs/en/settings-routing.webp)

They are in **Settings → Translation → Language routing rules**.

1. Choose where the rules apply with **Apply in Quick Translate** and **Apply in main window**. Both are on by default.
2. Click **Add rule**.
3. Choose the source (a language, or `*` **Any other language**) and the target.

The checkbox on a row turns the rule off without deleting it. `×` deletes it.

Rules work when the source is **Detect Language** or detection turned on because of the script. They are checked in this order:

1. Exact code, for example `zh_tw` → `en`.
2. Language family. `zh`, `en`, `pt` or `no` also covers its variants (`zh_cn`, `en_gb`, `pt_br`, `nb`, `nn`). Rules from one variant to another, such as `zh_cn` → `zh_tw`, work too.
3. `*`, if nothing else matched and the detected language isn't already in the family of that rule's target.

:::tip[Once in a different language]
If you pick another target (or swap) in the main window, the rule doesn't override your choice for the text that is currently in the box.
:::
