---
title: Translation Options & Presets
sidebar_position: 4
description: Customize Formality, Complexity, Style, Speaker/Addressee gender, and Context, and manage reusable Presets with shortcuts and JSON import/export.
---

# Translation Options & Presets

In addition to language pairs and quality tiers, Hakata lets you steer tone, audience, vocabulary complexity, and situational context—and save combinations as reusable **Presets**.

## More options deck

Click **More options** in the Main Window options bar to expand or collapse the options deck. When collapsed, a numbered badge on the **More options** button shows how many options are currently set away from their defaults (hover the button for a summary tooltip). Click **Reset** inside the deck to return all tone, audience, context, and preset selections to their defaults.

![More options deck](/img/docs/en/options.webp)

| Option | Choices | What it does |
| --- | --- | --- |
| **Formality** | `Default` *(default)*, `Formal`, `Informal` | Controls polite/formal address vs. casual register. |
| **Complexity** | `Simple`, `Standard` *(default)*, `Complex` | Adjusts vocabulary simplicity vs. sophistication. |
| **Style** | `Natural` *(default)*, `Literal`, `Creative` | Balances idiomatic phrasing, close literal structure, or vivid voice. |
| **Speaker** | `unspecified` *(default)*, `male`, `female` | Marks grammatical gender for the speaker where the target language requires it. |
| **Addressee** | `unspecified` *(default)*, `male`, `female` | Marks grammatical gender for the person being spoken to. |
| **Context** | Free-form text | Notes about domain, setting, or intent (for example, *"Formal business email, or in-game chat…"*). **Never translated itself**—used only to disambiguate meaning, pronouns, and terminology. |

Next to **More options**, an active **Glossary · N** chip appears whenever your current language pair has matching rules in your profile's [Glossary](/docs/translation/glossary).

## Working with Presets

A **Preset** bundles **Context** together with **Formality**, **Complexity**, **Style**, **Speaker gender**, and **Addressee gender** under a memorable name (such as *Legal contract* or *In-game chat*). When no preset is active, the **Context** box edits your plain standalone context.

### Creating, updating, and switching presets

Inside the **More options** deck:

- **Select a preset:** Pick one from the **Preset** dropdown, press `Ctrl+1`…`9` (including numpad digits; `Cmd+1`…`9` on macOS) to jump directly to presets 1–9, or press `Ctrl+P` (`Cmd+P` on macOS) to cycle to the next preset. These shortcuts work even when the **More options** deck is collapsed—the active preset name appears as a pill beside the toggle.
- **Create or overwrite (`New…`):** Click **New…**, type a name, and click **Save as preset** (or press `Enter`). Saving under an existing preset name overwrites it.
- **Rename:** Select an existing preset, click **New…**, enter the new name, and click **Rename** (keeps the preset's internal ID so Quick Translate default-preset bindings stay intact).
- **Edit context in place:** When a preset is selected, typing in the **Context** box updates that preset's context directly.
- **Hand-edit tone options (`modified`):** If you change Formality, Complexity, Style, or either Gender while a preset is active, a **`modified`** badge appears. Click **Update** to save those changes into the preset, or **Restore** to revert to the preset's saved values.
- **Clear (`×`):** Deselects the active preset so you return to editing plain standalone context without deleting the preset.
- **Delete:** Click **Delete**, then click **Confirm?** within 4 seconds to remove the preset.

## Managing presets in Settings

Open **Settings → Presets** (`Ctrl+,`) to organize larger preset libraries:

- **Reorder:** Select a preset and click **Move up** or **Move down** to change its order (which also updates its `Ctrl+1`…`9` slot).
- **Create, rename, or delete:** Use the **Manage presets** card below the list.
- **Export…:** Saves all presets in the active profile as a JSON file.
- **Import…:** Merges presets from a JSON array file into the current profile.
  - Up to **500 entries** and **2 MB** per import file.
  - Nameless entries and entries whose ID or name already exists in the profile are skipped so existing presets are never silently overwritten.
  - Names are trimmed and capped at `128` characters; context strings are capped at `1,000` characters.
