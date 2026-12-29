---
title: Context & Replies
sidebar_position: 2
description: How to give Quick Translate the message you are replying to.
---

# Context & replies

A short reply or a button label is easy to mistranslate on its own. You can give Quick Translate the message, email or page it belongs to as context. The context itself isn't translated, but it affects the tone, meaning and target language of what you translate next.

## Context hotkey

Select text in any application and press `Ctrl+Alt+J` (`Ctrl+Option+J` on macOS).

On Linux with native Wayland the hotkey is off by default, because the desktop asks you to confirm every new global shortcut. To assign, change or turn it off, go to **Settings → Quick Translate → Context shortcut**: click **Record**, or `×`, and save.

With text selected, the popup opens with that text in **Context**, its language shown next to the heading. The popup is pinned so you can switch away and read, and the cursor is in the empty source box, ready for your reply.

With nothing selected, or when Quick Translate is already in front, the context field just opens. You can paste or type into it, or write a reply using the context that is already there. If the popup is active, has source text and has no context yet, the hotkey moves the source text into context.

## Working with context in the popup

| Control | Action |
| --- | --- |
| `Ctrl+K` (`Cmd+K` on macOS) | Moves the source text into context, keeping its translation if there is one. With an empty source box, opens the context field |
| **+ Context** or `Ctrl+Shift+K` (`Cmd+Shift+K`) | Adds the source text to the end of the context |
| **Translate context** | Translates the context and shows it below, so you can read what was written to you |
| Show / hide context translation | Hides or shows that translation |
| Arrow | Collapses the context to one line. It stays in use |
| `…` | **Replace context with this text**, **Add translation to context**, **Undo**, **Translate context again** |
| `×` | Removes the context. If the popup was pinned only because of context, it is unpinned |

:::tip[Cleared by mistake?]
Click **Undo** in the status bar at the bottom, or in the `…` menu.
:::

## Replying in another language

![Quick Translate with Context filled in and a reply being typed](/img/docs/en/context.webp)

*The context is in German, so the label under your text shows that the reply will be translated into German.*

1. Select the message you received and press `Ctrl+Alt+J` (`Ctrl+Option+J` on macOS).
2. If you need to read it in your language, click **Translate context**.
3. Type your reply. While there is context, nothing is translated as you type, so you can't paste a half-finished translation by accident.
4. Press `Ctrl+Enter` (`Cmd+Enter` on macOS) or **Translate**.
5. Check the result and paste it with `Enter` or `Ctrl+Shift+Enter` (`Cmd+Shift+Enter`).

If you write in the language that is set as your target (say the target is English, you write in English and the context is Japanese), Hakata translates into the language of the context and shows `Reply → Japanese` under the source box. Picking another target yourself, or a language routing rule, overrides this.

The popup stays pinned, and the status bar reminds you with `Next: Ctrl+Alt+J` if the hotkey is on. To keep your reply in the context for the next turn, choose `…` → **Add translation to context**. When the answer arrives, select it and press the context hotkey again to replace the context.

### With Translate and paste result

If the [trigger action](/docs/quick-translate/overview-and-triggers) is **Translate and paste result** and a pinned popup holds context, that context is sent along with your selection. The toast shows `Translating (with context)…` and then `Pasted (with context)`.

## Limits

Only the last 3,000 characters of the context are sent, so that small and local models can cope (many Ollama setups have 4,096 tokens). You see a notice when the context is longer.

[SecretGuard](/docs/security-and-updates/secret-guard) checks the context too, unless you skip checks for local providers. Secrets found there are masked and you see `Secrets masked in context (N)`. If the context can't be checked, it isn't sent and you see a warning.
