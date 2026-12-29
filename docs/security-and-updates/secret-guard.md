---
title: SecretGuard
sidebar_position: 1
description: How SecretGuard scans text locally before any network request, what Standard and Strict modes detect, how Translate safely and Mask & translate work, and why secret-flagged runs stay out of history.
---

# SecretGuard

**SecretGuard** is Hakata's built-in, zero-network secret scanner. Before text is sent to a translation model or a cloud text-to-speech provider, SecretGuard inspects it locally in memory for accidentally pasted API keys, authentication tokens, private keys, database credentials, and passwords.

Because the scan runs completely offline on your device, flagged secrets never touch the network unless you explicitly choose to send them.

## Where SecretGuard runs

SecretGuard settings live in **Settings → Security** under **Secret & token protection**:

- **Protect secrets in Quick Translate** *(enabled by default)*: Scans text entered or captured in the [Quick Translate](/docs/quick-translate/overview-and-triggers) popup, headless *Translate and paste result* runs, and [Quick Translate Context](/docs/quick-translate/context-and-replies).
- **Protect secrets in main window & TTS** *(enabled by default)*: Covers:
  - Main-window translations.
  - Follow-up **Extras** requests (**Alternatives**, **Word insights**, **Back-translation**, and **Adjust phrase with AI**), checking both the source text and the translated output before sending.
  - Cloud **Text to sound** (read-aloud) playback and audio export. Cached audio clips already on disk still play locally without triggering a network request.

## Sensitivity levels

Use **Detection sensitivity** in **Settings → Security** to control how aggressively SecretGuard flags patterns:

| Level | What it detects |
| --- | --- |
| **Standard** *(default)* | AI/ML and cloud API keys (OpenAI, Anthropic, OpenRouter, Gemini/Google, Hugging Face, Groq, and more), `Bearer` / `Authorization` headers, JWT/JWE/PASETO/session tokens and cookies, private key blocks (PEM, OpenSSH, PGP, PuTTY, Age), Fernet/Vault/SaaS/package-registry tokens, database connection strings, `curl` credential flags, URLs with embedded `user:pass@` or secret query parameters, `.npmrc` / `.netrc` / Docker auth entries, contextual secrets near multilingual password/token/key keywords, and standalone high-entropy opaque tokens. |
| **Strict** | Everything in **Standard**, plus payment card numbers (validated with a Luhn checksum), cryptocurrency wallet private keys (Bitcoin WIF and contextual `0x` 64-hex keys), and tighter length/entropy thresholds for contextual and standalone opaque tokens. |
| **Off** | Disables SecretGuard across all windows and cloud speech requests. |

To reduce false alarms in technical documentation or example snippets, SecretGuard automatically ignores common placeholder values (such as `<YOUR_API_KEY>`, `changeme`, `REDACTED`, or `sk-xxxx…`) and typical code expressions.

## When a secret is detected

When SecretGuard matches a secret in the Main Window or Quick Translate popup, automatic and manual translation pause and a warning banner appears showing the category and a redacted preview (for example, `sk-p…7890` or `••••` for passwords, cards, and private keys).

![SecretGuard warning with its four buttons](/img/docs/en/secret.webp)

You have four actions:

| Action | Behavior | Saved to history? |
| --- | --- | --- |
| **Clear** | Clears the source box so nothing is sent. | No |
| **Translate safely** | Replaces each detected secret locally with a unique random-nonce placeholder (`⟪SECRET_<nonce>_N⟫`), sends only the placeholder text to the provider, and restores your original secrets locally in the translation output. | **Never** |
| **Mask & translate** | Permanently replaces detected secrets in the source box with `[REDACTED]`, then runs a normal translation on the redacted text. | Yes *(secrets already removed)* |
| **Translate anyway** | Unblocks the current exact text for this run and sends it unmasked to the provider. | **Never** |

:::info[When masking actions are unavailable]
**Translate safely** and **Mask & translate** require translatable text outside the detected secrets. If your input consists *only* of secrets—or if a scan could not finish (for example, input longer than 262,144 characters or a rule timeout)—only **Clear** and **Translate anyway** are shown.
:::

### How Quick Translate handles secrets in Context

When you use **Context** in Quick Translate, SecretGuard automatically masks any detected secrets inside the context text with `[REDACTED]` before sending it with your query and shows a notice (`Secrets masked in context (N).`). If the context cannot be completely scanned (for example, because it exceeds the scan cap), Hakata withholds the context rather than risking a leak.

## Local provider bypass

In **Settings → Security**, you can enable **Skip secret check for local providers** *(off by default)*.

When enabled, SecretGuard allows unblocked translation and speech requests whenever the active provider URL points to a loopback address (`localhost`, `*.localhost`, `127.0.0.1`, `[::1]`)—such as local **Ollama** or **LM Studio** instances—because your text does not leave your machine.

If a translation flow can still send text to a non-local provider (for example, when language detection or transliteration uses a cloud **Basic** tier route), SecretGuard remains active unless every route involved in that request is local.

## History protection guarantee

Even when you bypass SecretGuard with **Translate anyway** or use round-trip placeholders with **Translate safely**, Hakata **never writes those translations to your local history database** (`history.db`). This rule is always active and ensures unmasked or locally restored credentials do not end up stored alongside your translation history. Token usage and spend totals still update as normal.

See [Encryption & Privacy](/docs/security-and-updates/encryption-and-privacy) for how Hakata protects stored settings, API keys, history, and network requests.
