---
title: Translation Options & Presets
sidebar_position: 4
description: Formality, complexity, style, gender and context, and saving them as presets.
---

# Options & presets

Click **More options** in the main window to set how the text should be translated. When the panel is closed, a number on the button shows how many options differ from the defaults. **Reset** inside the panel clears them all, including the preset.

![More options deck](/img/docs/en/options.webp)

| Option | Values (default first) | What it changes |
| --- | --- | --- |
| **Formality** | `Default`, `Formal`, `Informal` | Polite or casual address |
| **Complexity** | `Standard`, `Simple`, `Complex` | How simple the vocabulary is |
| **Style** | `Natural`, `Literal`, `Creative` | Natural phrasing, close to the original, or expressive |
| **Speaker** | `unspecified`, `male`, `female` | The speaker's gender, where the language marks it |
| **Addressee** | `unspecified`, `male`, `female` | The listener's gender |
| **Context** | any text | What the text is about or for, such as "formal business email" or "in-game chat". It isn't translated |

A **Glossary · N** label appears next to the button when your [glossary](/docs/translation/glossary) has rules for the current languages.

## Presets

A preset saves all six settings above under a name, for example "Legal contract".

- Pick it from the **Preset** list, or press `Ctrl+1`…`9` (number pad works too, `Cmd` on macOS). `Ctrl+P` (`Cmd+P`) goes to the next one. The shortcuts work with the panel closed, and the preset name is shown next to the button.
- **New…** creates one: type a name and click **Save as preset** or press `Enter`. An existing name is overwritten.
- To rename, select the preset, click **New…**, type the new name and click **Rename**. Quick Translate stays linked to it.
- With a preset selected, typing in **Context** changes the preset's context right away.
- If you change the other options, a **modified** label appears. **Update** saves the change into the preset, **Restore** brings back the saved values.
- `×` deselects the preset without deleting it.
- **Delete**, then **Confirm?** within 4 seconds, removes it.

## Settings → Presets

Here you can reorder presets with **Move up** and **Move down** (the order sets the `Ctrl+1`…`9` numbers), and create, rename or delete them under **Manage presets**.

**Export…** saves all presets of the profile to a JSON file. **Import…** adds presets from such a file:

- up to 500 entries and 2 MB per file;
- entries without a name, or whose ID or name already exists, are skipped, so nothing is overwritten;
- names are cut to 128 characters and context to 1,000.
