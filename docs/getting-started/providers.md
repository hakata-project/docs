---
title: Providers
sidebar_position: 3
description: Configure built-in and custom OpenAI-compatible providers, understand URL derivation and credential security rules, set per-1M-token pricing, and configure proxies or custom headers.
---

# Providers

Hakata does not lock you into a single vendor. It connects directly to any **OpenAI-compatible `/chat/completions` API** — cloud providers, inference aggregators, or self-hosted local servers. You can configure multiple providers side by side and assign different providers and models to each quality tier, Quick Translate, Word Insights, or Speech.

Manage your connections in **Settings → Providers** (`Ctrl+,` on Windows/Linux, `Cmd+,` on macOS).

![Providers tab in Settings](/img/docs/en/settings-providers.webp)

---

## Built-in presets

The **Quick add** bar in **Settings → Providers** (and Step 2 of the setup wizard) provides 7 presets defined directly in Hakata's provider catalog:

| Preset | Base URL | Suggested Model (when listed in `/models`) | API Key |
| --- | --- | --- | --- |
| **OpenAI** | `https://api.openai.com/v1` | `gpt-6.2-sol` | Required |
| **OpenRouter** | `https://openrouter.ai/api/v1` | `google/gemini-3.8-flash` | Required |
| **Gemini** | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.8-flash` | Required |
| **DeepSeek** | `https://api.deepseek.com/v1` | `deepseek-flash` | Required |
| **Ollama (Local)** | `http://localhost:11434/v1` | `gemma4:12b` | Optional |
| **LM Studio (Local)** | `http://localhost:1234/v1` | *(first model from `/models`)* | Optional |
| **Custom** | *(your endpoint URL)* | *(first model from `/models` or manual)* | Optional for local |

### How Hakata picks a default model

When you test a connection or load models from `/models`:

1. If the preset defines a suggested model ID and that ID exists in the provider's `/models` response (matched case-insensitively), Hakata selects it automatically.
2. Otherwise, Hakata picks the **first model** returned by `/models`.
3. You can always pick any other model from the dropdown or type any model ID your endpoint accepts — even if `/models` does not list it.

---

## Base URL derivation rules

Hakata derives chat, model-listing, and audio URLs consistently from the **Base URL** you enter:

- **Bare host (no path):** Automatically receives the OpenAI-style `/v1` prefix.
  - `http://localhost:11434` → `http://localhost:11434/v1/chat/completions` and `http://localhost:11434/v1/models`
- **Pathed base URL (or already ending in `/v1`):** Appends `/chat/completions` and `/models` directly without inserting another `/v1`.
  - `https://generativelanguage.googleapis.com/v1beta/openai` → `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions`
  - `https://gateway.example.com/v3/compat` → `https://gateway.example.com/v3/compat/chat/completions`
- **Full `/chat/completions` URL:** Accepted as-is for chat requests, and trimmed back to its compatibility base when querying `/models`.
- **Automatic sanitization:** Query strings (`?…`), fragments (`#…`), percent-encoded `?`/`#` sequences in the path, and embedded URL credentials (`user:pass@`) are stripped before any request is sent so pasted console tokens never leak into request URLs or logs.
- **Audio endpoints:** Unless overridden in **Settings → Speech**, `/audio/transcriptions` and `/audio/speech` follow the same rules (and automatically strip a trailing `/compat` segment if your chat base URL ends with `/compat`).

---

## Credential transport security (HTTPS & local IP protection)

Hakata enforces a strict transport guard (`CredentialGuardedHandler`) on every provider request before a connection is opened:

:::warning[Hard block on credentials over plain HTTP or private/LAN IPs]
Hakata **refuses** to send any request carrying credentials (`Authorization` / API key, `X-Api-Key`, `Api-Key`, `Cookie`, or `X-Auth-Token`) to:
- Any plain **`http://`** URL
- Any **loopback, private, link-local, CGNAT, or reserved LAN address**

For direct connections with credentials, the destination **must use `https://`** and resolve exclusively to **public IP addresses**. When routing through a configured proxy, the target URL must use **`https://`** and must not target a local host.
:::

**Using local or LAN servers without HTTPS:**
Leave the **API key** field empty (and do not add credential custom headers). Keyless requests use a separate keyless HTTP pool, so `http://localhost:11434/v1`, `http://127.0.0.1:1234/v1`, or a keyless LAN server work immediately. If your local/LAN gateway requires authentication, terminate TLS (`https://`) with a certificate trusted by your OS rather than sending keys over plain HTTP.

---

## Managing multiple providers

Each provider card in **Settings → Providers** supports:

- **Primary provider:** The first provider in the list automatically displays the **Primary** badge. Any tier (**Basic**, **Standard**, **Best**), **Quick Translate**, **Word Insights**, or **Speech** slot that does not explicitly select a provider falls back to the Primary provider.
- **Test connection:** Click the test-tube icon on a single provider card to probe only that provider, or click **Test** in the header to test every configured provider.
- **Per-1M-token pricing (cloud providers):** Enter **Input** (`↑`) and **Output** (`↓`) prices per 1M tokens so Hakata can track translation costs in the Main Window footer and History sidebar. If the provider publishes prices in its `/models` listing, Hakata populates them automatically; otherwise, use the **View pricing ↗** link (available on presets with pricing docs) or edit rates manually in Settings or the footer's usage chip flyout.
- **Additional models:** Expand **Additional models** on any provider card to add model IDs that the endpoint supports even if `/models` omits them. Listed IDs appear in tier pickers under **Settings → Models** and in the Main Window header quick-switcher.

---

## Advanced network (proxy & custom headers)

At the bottom of **Settings → Providers**, expand **Advanced network** to configure global network options shared across provider requests:

### HTTP proxy

Enter a proxy URL if your network requires one, or leave it empty for direct connections.

- **Supported schemes:** `http://`, `https://`, `socks4://`, `socks4a://`, and `socks5://` (for example, `http://127.0.0.1:8080` or `socks5://127.0.0.1:1080`).
- **Credentials in proxy URLs:** Plain `http://user:pass@host:port` proxy URLs with embedded credentials are **rejected** by validation.
- **Loopback bypass:** Traffic to `localhost`, `127.0.0.1`, `[::1]`, and `*.localhost` automatically bypasses the proxy so local Ollama and LM Studio servers stay reachable.
- **Environment variables:** When Hakata's proxy field is empty, ambient OS/environment proxy variables (such as `HTTPS_PROXY`) are intentionally ignored so credentialed sockets always pass through Hakata's destination validation.

### Custom headers

Add extra HTTP headers sent on provider requests (for example, `HTTP-Referer` and `X-Title` for OpenRouter attribution).

- Framing, transport, and host headers (`Host`, `Content-Length`, `Content-Type`, `Transfer-Encoding`, `Connection`, `Keep-Alive`, `Upgrade`, `TE`, `Trailer`, `Proxy-Authorization`, `Proxy-Connection`, and `Authorization`) cannot be set as custom headers.
- Header names containing `key` or `token` have their values automatically scrubbed from Hakata's diagnostic logs.

---

## Related guides

- Assign providers and models to quality tiers in [Models & Tiers](/docs/translation/models-and-tiers).
- Configure dictation and read-aloud endpoints in [Speech & Dictation](/docs/speech-and-history/speech-and-dictation).
- Learn how API keys are encrypted on disk in [Encryption & Privacy](/docs/security-and-updates/encryption-and-privacy).
- Fix HTTP or model-loading errors in [Troubleshooting](/docs/reference/troubleshooting).
