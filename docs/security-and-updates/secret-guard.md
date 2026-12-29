---
title: SecretGuard
sidebar_position: 1
description: How Hakata checks text for keys and passwords before sending it, and what you can do when it finds one.
---

# SecretGuard

SecretGuard looks for keys, tokens and passwords you may have pasted by accident. It checks the text on your computer before it goes to a translation model or a cloud speech service.

## What is checked

The settings are in **Settings → Security → Secret & token protection**. Both switches are on by default.

- **Protect secrets in Quick Translate:** the [popup](/docs/quick-translate/overview-and-triggers), **Translate and paste result** and [context](/docs/quick-translate/context-and-replies).
- **Protect secrets in main window & TTS:** translations in the main window; **Alternatives**, **Word insights**, **Back-translation** and **Adjust phrase with AI** (both the source and the translation are checked); read-aloud and audio export. Audio already saved on disk plays without any request.

## Sensitivity

**Detection sensitivity** has three levels.

| Level | What it finds |
| --- | --- |
| **Standard** (default) | API keys (OpenAI, Anthropic, OpenRouter, Gemini/Google, Hugging Face, Groq and others), `Bearer` / `Authorization` headers, JWT, JWE, PASETO and session tokens and cookies, private keys (PEM, OpenSSH, PGP, PuTTY, Age), Fernet, Vault, SaaS and package registry tokens, database connection strings, `curl` credential options, URLs with `user:pass@` or secret parameters, `.npmrc`, `.netrc` and Docker auth entries, values next to words like password, token or key (in several languages), and long random strings |
| **Strict** | All of the above, plus payment card numbers (with a Luhn check), crypto wallet private keys (Bitcoin WIF, `0x` + 64 hex digits with context), and stricter thresholds for suspicious strings |
| **Off** | No checks, anywhere |

Obvious placeholders such as `<YOUR_API_KEY>`, `changeme`, `REDACTED` or `sk-xxxx…`, and ordinary code, are ignored.

## When something is found

Translation stops and a warning shows the kind of secret and a masked preview, such as `sk-p…7890`. Passwords, cards and private keys show as `••••`.

![SecretGuard warning with its four buttons](/img/docs/en/secret.webp)

| Button | What happens | Saved in history |
| --- | --- | --- |
| **Clear** | The source box is emptied | No |
| **Translate safely** | Each secret is replaced with a random placeholder (`⟪SECRET_<nonce>_N⟫`), the model gets only the placeholders, and Hakata puts your values back into the translation | Never |
| **Mask & translate** | Secrets in the source box are replaced with `[REDACTED]` for good, then translated | Yes, without the secrets |
| **Translate anyway** | This exact text is sent as it is, this time | Never |

**Translate safely** and **Mask & translate** are not offered if there is nothing but secrets in the text, or if the check didn't finish (the text is over 262,144 characters or a rule timed out).

Translations made with **Translate anyway** or **Translate safely** are never written to history, so secrets don't end up in `history.db`. Token counts and costs are still added up.

### Secrets in context

In Quick Translate, secrets found in [context](/docs/quick-translate/context-and-replies) are replaced with `[REDACTED]` before sending, and you see `Secrets masked in context (N).`. If the context can't be fully checked, it isn't sent.

## Local providers

**Skip secret check for local providers** (off by default) lets text through when the provider is on this computer (`localhost`, `*.localhost`, `127.0.0.1`, `[::1]`), for example Ollama or LM Studio.

The check stays on if any part of the request goes elsewhere. For example, detection or transliteration on a cloud **Basic** model keeps it on.
