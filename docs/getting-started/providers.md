---
title: Providers
sidebar_position: 3
description: Adding providers, how the Base URL is used, why API keys need HTTPS, prices, proxy and custom headers.
---

# Providers

A provider is the server Hakata sends your text to: a cloud API, an aggregator, or a local server such as Ollama. It has to speak the OpenAI-compatible `/chat/completions` API.

Add providers in **Settings → Providers** (`Ctrl+,`, or `Cmd+,` on macOS). You can have several and choose a different provider and model for each quality tier, Quick Translate, Word Insights and speech.

![Providers tab in Settings](/img/docs/en/settings-providers.webp)

## Built-in presets

The **Quick add** bar, also shown in step 2 of the setup wizard, fills in the address for you.

| Preset | Base URL | Suggested model | API key |
| --- | --- | --- | --- |
| OpenAI | `https://api.openai.com/v1` | `gpt-6.2-sol` | Required |
| OpenRouter | `https://openrouter.ai/api/v1` | `google/gemini-3.8-flash` | Required |
| Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.8-flash` | Required |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-flash` | Required |
| Ollama (Local) | `http://localhost:11434/v1` | `gemma4:12b` | Optional |
| LM Studio (Local) | `http://localhost:1234/v1` | first in the list | Optional |
| Custom | your address | first in the list, or type it | Optional for local servers |

When you test the connection or load models, Hakata selects the suggested model if the provider's `/models` list has it (letter case doesn't matter). If not, it takes the first model in the list. You can choose another one, or type any model ID your server accepts, even one that isn't listed.

## Base URL

Hakata builds the chat, model list and speech addresses from the **Base URL**.

| You enter | Chat requests go to |
| --- | --- |
| `http://localhost:11434` | `http://localhost:11434/v1/chat/completions` |
| `https://generativelanguage.googleapis.com/v1beta/openai` | `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions` |
| `https://gateway.example.com/v3/compat` | `https://gateway.example.com/v3/compat/chat/completions` |

If the address has no path, `/v1` is added. If it has one, only `/chat/completions` or `/models` is appended. A full `.../chat/completions` address also works: it is used as is for chat and shortened to load models.

Everything after `?` or `#`, including percent-encoded ones in the path, and any `user:pass@` part is removed before sending. A token pasted along with the address won't end up in requests or logs.

Speech uses `/audio/transcriptions` and `/audio/speech`, built the same way, except that a trailing `/compat` is dropped. To use a different address, set it in **Settings → Speech**.

## API keys and HTTPS

:::warning[Keys are not sent over plain HTTP or to local addresses]
A request counts as carrying credentials if it has an API key or an `Authorization`, `X-Api-Key`, `Api-Key`, `Cookie` or `X-Auth-Token` header. Hakata will not send such a request to:

- an `http://` address;
- this computer or a private network (loopback, LAN, link-local, CGNAT and other reserved ranges), even over `https://`.

Without a proxy, the address must use `https://` and resolve only to public IP addresses. With a proxy, it must use `https://` and must not point to a local host.
:::

For a local server, leave **API key** empty and add no headers with credentials. Then `http://localhost:11434/v1`, `http://127.0.0.1:1234/v1` or a server on your LAN works right away. If your local server insists on a key, a direct connection to it will not work, so turn authentication off for Hakata.

## Several providers

The first provider in the list is marked **Primary**. Any quality tier, Quick Translate, Word Insights or speech setting without a provider of its own uses it.

The test tube icon on a provider card checks that provider. **Test** at the top checks all of them.

If the endpoint supports a model that `/models` doesn't list, add its ID under **Additional models** on the provider card. It will appear in **Settings → Models** and in the model switcher at the top of the main window.

## Prices

For cloud providers you can enter **Request** (`↑`) and **Response** (`↓`) prices per 1M tokens. Hakata uses them to show what translations cost, at the bottom of the main window and in History.

If `/models` includes prices, they are filled in automatically. Otherwise enter them in Settings or in the usage popup at the bottom of the window. Some presets have a **View pricing ↗** link to the provider's price list.

## Proxy and custom headers

Both are under **Advanced network** at the bottom of **Settings → Providers** and apply to all providers.

### HTTP proxy

Leave the field empty for a direct connection. Hakata then ignores system proxy variables such as `HTTPS_PROXY`.

The proxy address can start with `http://`, `https://`, `socks4://`, `socks4a://` or `socks5://`, for example `socks5://127.0.0.1:1080`. An `http://` proxy with a login and password in the address (`http://user:pass@host:port`) is rejected.

Requests to `localhost`, `127.0.0.1`, `[::1]` and `*.localhost` skip the proxy, so local Ollama and LM Studio stay reachable.

### Custom headers

These headers are added to every provider request. OpenRouter, for example, uses `HTTP-Referer` and `X-Title` to identify the app.

You can't set `Host`, `Content-Length`, `Content-Type`, `Transfer-Encoding`, `Connection`, `Keep-Alive`, `Upgrade`, `TE`, `Trailer`, `Proxy-Authorization`, `Proxy-Connection` or `Authorization`. If a header name contains `key` or `token`, its value is hidden in the logs.
