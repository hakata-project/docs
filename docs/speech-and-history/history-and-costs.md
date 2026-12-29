---
title: History & Cost Tracking
sidebar_position: 2
description: Search, filter, favorite, and manage up to 200 encrypted history entries, and track token usage and spending across providers and speech endpoints.
---

# History & Cost Tracking

Hakata records recent translations locally per [profile](/docs/speech-and-history/profiles) in an encrypted database, and tracks token usage and estimated spending across text translations and speech calls.

---

## History sidebar

Toggle the History sidebar from the menu button in the main window header or by pressing **`Ctrl+B`** (`Cmd+B` on macOS).

![History sidebar](/img/docs/en/history.webp)

### Resizing the sidebar

- Drag the vertical splitter between the History sidebar and the main workspace, **or**
- Set an exact width in **Settings → General → Sidebar width** (range **`150–420` px**, default **`210` px**, with a **Reset** button).

### Filtering, searching, and restoring

- **All / Favorites filter:** Switch between **All** and **Favorites** at the top of the sidebar. Each tab displays its current entry count.
- **Live search:** Type in **Search history** to filter entries immediately. Search matches words across the source text, translated text, model/route label, and saved extras (alternatives and word insights). Multiple space-separated terms are all required to match. Press `Esc` or click the clear button inside the search box to reset the filter.
- **Restoring an entry:** Click any entry in the list to load its source text, translation, language pair, options, and saved extras back into the workspace without making a new API request.
- **Favorites:** Click the star icon on any sidebar row, click the **Favorite** button in the sidebar footer, or click the star icon in the translation pane toolbar for the active entry.

### Selecting, copying, and deleting

- **Multi-select:** Hold `Ctrl` (`Cmd` on macOS) and click to toggle individual entries, or hold `Shift` and click to select a range. Press `Esc` to clear the selection.
- **Context menu:** Right-click an entry (or a multi-selection) to **Copy translation**, **Copy source**, **Favorite / Unfavorite**, or **Delete selected**.
- **Two-click delete confirmation:** Deleting cannot be undone. Pressing **`Delete`** on selected rows or clicking **Delete** / **Delete selected** arms the action (**Confirm?** / **Confirm delete?**); click once more (or press **`Delete`** again) to remove the selected entries. Pressing `Esc` or changing selection cancels the armed confirmation.
- **Clear all history:** Clicking **Clear** in the sidebar footer arms **Clear all (N)?**; click again to remove every entry in the current profile's history.

---

## Storage limits and saved extras

- **200-entry cap:** Each profile stores up to **200** history entries. When a new translation pushes the list past 200 entries, the oldest entry is evicted (FIFO).
- **Encrypted snapshot:** History lives in an in-memory SQLite database and is written atomically to `history.db` encrypted with **AES-256-GCM** on every change. See [Encryption & Privacy](/docs/security-and-updates/encryption-and-privacy) for details.
- **Keep alternatives & insights:** Enabled by default under **Settings → General → Keep alternatives & insights**. When on, generated [alternatives and word insights](/docs/translation/alternatives-and-insights) (along with edits made with insight variants) are stored on the history entry so restoring it later shows them without sending another request. Turn this off to keep extras on screen for the current session only.
- **SecretGuard exclusions:** Translations executed using [SecretGuard](/docs/security-and-updates/secret-guard)'s **Translate anyway** or **Translate safely** options are **never written to history**.

---

## Token usage & cost tracking

### Live Usage / Cost chip

After a translation finishes, the main window footer displays the **Usage / Cost** chip (for example `↑142 ↓168 tokens · ~$0.0004`):

- `↑` shows input (prompt) tokens; `↓` shows output (completion) tokens.
- If a provider does not include token counts in its response, Hakata estimates roughly 4 characters per token and appends **`(approx.)`**.
- Extra actions on the same translation — language detection, transliteration, alternatives, word insights, back-translation, dictation, and read-aloud — add their usage or cost onto the active history entry.

### Automatic and manual pricing

1. **Provider-reported cost:** If an API response returns a billed cost directly in its usage payload, Hakata uses that exact amount.
2. **Published `/models` catalog pricing:** For cloud providers that publish per-model prices in `/models` (such as OpenRouter), Hakata automatically fills in Input and Output per-1M-token rates when the model is loaded or selected (unless you have already entered custom rates for that model).
3. **Manual per-1M-token rates:** For cloud providers that do not publish prices in `/models`, you can enter **Request** (`↑`) and **Response** (`↓`) prices per 1M tokens in either place:
   - **Settings → Providers**, under the provider card's **Price per 1M tokens** section (includes a **View pricing ↗** link when available for that preset).
   - **Main footer Usage / Cost chip:** Click the chip (or **Set token price** when no price is configured) to open the **Price per 1M tokens** flyout for the active provider and model. Updating prices there immediately recalculates the cost shown for the current live run.
4. **Speech pricing:** Configure manual fallback rates for **Price per minute** (Speech to text) and **Price per 1M characters** (Text to sound) in **Settings → Speech**.

![Price per 1M tokens flyout](/img/docs/en/price.webp)

*The token price flyout that opens from the footer chip (item 3 above).*

:::tip
Setting both input and output prices to `0` keeps token counts visible in the footer while hiding zero-dollar cost labels.
:::

### Total spent summary

At the bottom of the History sidebar, Hakata displays your entry count and **Total spent** (`N entries · ~$X.XXXX spent`) whenever total spending is greater than zero.

- Total spent sums the cost of all stored entries, any pending usage not yet attached to an entry (such as dictation before translating, or cancelled/failed partial runs), **and** an internal `UnlistedCost` counter.
- When entries are **deleted**, **cleared**, or **evicted** past the 200-entry cap—or when a translation is excluded from history by SecretGuard—their recorded cost is added to `UnlistedCost` so your running **Total spent** remains accurate.
