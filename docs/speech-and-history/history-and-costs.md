---
title: History & Cost Tracking
sidebar_position: 2
description: The History sidebar and how tokens and costs are counted.
---

# History & costs

Each [profile](/docs/speech-and-history/profiles) keeps its recent translations in an [encrypted](/docs/security-and-updates/encryption-and-privacy) database on your computer and counts what they cost.

## History sidebar

Open or close it with the button at the top of the main window or `Ctrl+B` (`Cmd+B` on macOS).

![History sidebar](/img/docs/en/history.webp)

Drag its edge to change the width, or set it in **Settings → General → Sidebar width** (`150` to `420` px, `210` by default, with **Reset**).

- **All** and **Favorites** switch the list and show how many entries each has.
- **Search history** looks in the source, translation, model name, alternatives and word insights. All the words you type must match. `Esc` clears it.
- Click an entry to load it back, with languages, options, alternatives and insights. Nothing is sent.
- The star on an entry, **Favorite** at the bottom of the sidebar or the star in the translation toolbar adds it to favorites.

### Selecting and deleting

`Ctrl`+click (`Cmd` on macOS) selects several entries, `Shift`+click a range, `Esc` clears the selection. Right-click for **Copy translation**, **Copy source**, **Favorite / Unfavorite** and **Delete selected**.

Deleting can't be undone, so it takes two steps: press `Delete` or click **Delete** / **Delete selected**, then confirm with another click or `Delete` (**Confirm?** / **Confirm delete?**). **Clear** at the bottom removes all history of the profile after you click **Clear all (N)?**.

## What is stored

Up to 200 entries. A new one pushes out the oldest.

With **Settings → General → Keep alternatives & insights** (on by default), alternatives, word insights and your changes to them are saved with the entry. When off, they are shown for the current session but not saved.

Translations made with [SecretGuard](/docs/security-and-updates/secret-guard)'s **Translate anyway** or **Translate safely** are not saved.

## Tokens and costs

After a translation the footer shows something like `↑142 ↓168 tokens · ~$0.0004`: input and output tokens and the cost. If the provider doesn't report tokens, they are estimated at about 4 characters each and marked `(approx.)`. Detection, transliteration, alternatives, insights, back-translation, dictation and read-aloud are added to the same entry.

The price comes from:

1. the cost in the API response, if there is one;
2. otherwise the prices in `/models` (OpenRouter, for example), unless you entered your own for that model;
3. otherwise the prices you enter per 1M tokens: **Request** (`↑`) and **Response** (`↓`).

You can enter them in **Settings → Providers → Price per 1M tokens** (some presets have **View pricing ↗**) or by clicking the cost in the footer (**Set token price** if none is set). Changing them there recalculates the current translation. Speech prices are set in **Settings → Speech**.

![Price per 1M tokens flyout](/img/docs/en/price.webp)

*The token price popup opened from the footer.*

:::tip
Set both prices to `0` to see tokens without the cost.
:::

## Total spent

The bottom of the sidebar shows `N entries · ~$X.XXXX spent` when the total is above zero. It includes entries you have deleted or that were pushed out, translations SecretGuard kept out of history, and requests that haven't made it into an entry, such as dictation before translating or a cancelled run.
