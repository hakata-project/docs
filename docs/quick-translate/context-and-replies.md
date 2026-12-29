---
title: Context & Replies
sidebar_position: 2
description: Use Quick Translate's Context bar and Context hotkey to translate replies, match tone and gender across languages, and carry multi-turn conversations.
---

# Context & Replies

Short replies, chat messages, and UI labels are often ambiguous in isolation—a single sentence might need a formal tone, specific pronouns, or awareness of what the other person just asked. Quick Translate's **Context** feature lets you attach the surrounding message, email, or page as non-translated reference text so every subsequent translation matches the conversation's meaning, tone, and target language.

## The Context hotkey

The **Context hotkey** captures selected text from any app directly into Quick Translate's **Context** bar instead of translating it immediately:

- **Windows & Linux (X11):** `Ctrl+Alt+J` by default.
- **macOS:** `Ctrl+Option+J` by default.
- **Linux (native Wayland):** **Off** (empty) by default, because Wayland desktops prompt for user confirmation when a new global shortcut is registered. You can assign one anytime in **Settings → Quick Translate → Context shortcut**.

To customize or disable the Context hotkey, open **Settings → Quick Translate**, click **Record** next to **Context shortcut** (or click `×` to turn it off), and save.

### Two ways the Context hotkey behaves

1. **With text selected in another app:**
   - Captures the selection into Quick Translate's **Context** box and detects its language locally (shown as a badge next to **Context**).
   - Automatically **pins** the popup open so it stays visible while you switch back to read or reply, unless you unpin or clear the context.
   - Places the cursor in the empty **Source** box so you can start typing your reply right away.
2. **With nothing selected (or while Quick Translate is already active):**
   - Focuses Quick Translate and opens the **Context** bar so you can paste or type context manually, or write your next reply using the context already loaded.
   - If the Quick Translate popup is currently open and active with text in the **Source** box and no context yet, pressing the Context hotkey moves that source text into **Context**.

## Working with the Context bar

You can also manage context completely inside the Quick Translate popup—no global hotkey required:

| Control / Shortcut | Action |
| --- | --- |
| **`Ctrl+K`** (`Cmd+K` on macOS) | Moves the current **Source** text into **Context** (preserving its translation in the context translation pane if already translated). When Source is empty, opens and focuses the **Context** box. |
| **`+ Context`** button or **`Ctrl+Shift+K`** (`Cmd+Shift+K`) | Appends the current **Source** text to the end of the existing **Context** (or starts Context if none is set). |
| **Translate context** button | Translates the Context text itself right below the Context editor so you can read what the other person wrote before replying. |
| **Show / Hide context translation** toggle | Collapses or expands the translated context text once finished. |
| **Collapse / Expand chevron** | Collapses the Context row into a single-line summary while keeping it active for your translations. |
| **More context actions (`…`)** | Opens a menu with **Replace context with this text**, **Add translation to context**, **Undo** (restores the previous context), and **Translate context again**. |
| **Clear (`×`)** | Removes the Context text. If the popup was auto-pinned only because Context opened, clearing Context also unpins the popup. |

:::tip[Undo after clearing]
If you clear Context by mistake, click **Undo** in the footer status bar (or open the **`…`** menu → **Undo**) to restore the previous context text and language state.
:::

## Cross-language reply workflow

![Quick Translate with Context filled in and a reply being typed](/img/docs/en/context.webp)

*The context is in German, so the badge under your text shows that the reply will be translated into German.*

When **Context** is populated, Quick Translate switches into a reply-friendly mode designed for back-and-forth conversations:

1. **Capture the incoming message:** Select the chat message or email you received and press `Ctrl+Alt+J` (`Ctrl+Option+J` on macOS). Quick Translate opens pinned with the message in **Context** and displays its detected language chip (for example, `Japanese`).
2. **Read the incoming message (optional):** If you need a translation of the message itself, click the **Translate context** icon inside the Context bar. The translation streams right underneath the context text without leaving the reply workflow.
3. **Type your reply:** Write your reply in the **Source** box in your own language.
   - **Manual submit with Context:** While Context is active, Hakata does **not** auto-translate on every keystroke—typed text waits until you press `Ctrl+Enter` (`Cmd+Enter` on macOS) or click **Translate**. This prevents stale outputs from accidentally being copied or pasted while you are still composing.
   - **Smart reply routing:** If your input is in the popup's target language (for example, your Target is set to English and you type your reply in English while Context is in Japanese), Quick Translate automatically routes your reply into the **Context's language** (`Reply → Japanese` badge appears beneath the source box) unless you manually pick a different target language or a language routing rule overrides it.
4. **Translate & paste back:** Press `Ctrl+Enter` to translate, review the result, and press `Enter` or `Ctrl+Shift+Enter` (`Cmd+Shift+Enter` on macOS) to paste it into your chat or email window.
5. **Continue the thread:**
   - Because the popup stays pinned, the status bar prompts you with `Next: Ctrl+Alt+J` (when the Context hotkey is enabled).
   - To keep your own sent reply in the conversation history for your next turn, open the Context **`…`** menu and choose **Add translation to context**—this appends your translated reply onto the Context without clearing your view.
   - When the other person responds, simply highlight their new message and press `Ctrl+Alt+J` again to replace the context and continue.

### Using Context with headless "Translate and paste result"

If you prefer **On trigger: Translate and paste result** in **Settings → Quick Translate** (see [Overview & Triggers](/docs/quick-translate/overview-and-triggers)) while keeping a pinned popup open with **Context** loaded, headless triggers also send that pinned context along with your selection (`Translating (with context)…` → `Pasted (with context)`).

## Context length & SecretGuard limits

- **3,000-character tail limit:** To stay within the context window of smaller and local models (many Ollama configurations default to 4,096 tokens), Hakata sends at most the **last 3,000 characters** of the Context box. If your context exceeds 3,000 characters, a notice warns you that only the tail is sent.
- **SecretGuard in Context:** Context text is scanned locally by **SecretGuard** before being sent to a provider (unless skipped for local endpoints). Detected secrets in Context are masked automatically and noted in the Context bar (`Secrets masked in context (N)`). If a context contains uncheckable content that cannot be masked, Context is withheld and a warning notice is shown. See [SecretGuard](/docs/security-and-updates/secret-guard).
