---
title: Welcome & Overview
sidebar_position: 1
description: What Hakata is, what it can do, and which systems it runs on.
---

# Welcome to Hakata

Hakata is a desktop text translator for Windows, Linux and macOS. It has no translation engine of its own. You connect it to a model through an OpenAI-compatible `/chat/completions` API: a cloud service you already pay for, or a model running on your own computer.

Start with [Installation](/docs/getting-started/installation), then go through the [first-run setup](/docs/getting-started/first-run-setup).

## Main window

Type or paste text, pick the languages (155 of them, with auto-detection) and translate. You can also drop a plain text file of up to 1 MB into the source box. Long texts are translated in parts.

There are three quality tiers, Basic, Standard and Best, and each can use its own provider and model. Formality, style, speaker gender, context and a glossary control how the text is translated, and a set of options can be saved as a preset.

Once you have a translation, you can ask for up to five alternatives, click an underlined phrase to see other wordings, edit the result by hand, or translate it back to check the meaning. See [Main workspace](/docs/translation/main-workspace).

## Quick Translate

Select text in any application and press `Ctrl+Alt+T` (`Ctrl+Option+T` on macOS) or copy it twice. Depending on your settings, Hakata shows the translation in a small window near the cursor or pastes it over the selection.

`Ctrl+Alt+J` (`Ctrl+Option+J` on macOS) takes the selection as context instead. Select the message you are replying to, and your reply is translated with a matching tone and into the right language. See [Quick Translate](/docs/quick-translate/overview-and-triggers).

## Speech

If you set up speech endpoints, you can dictate the source text, listen to translations and save them as audio files. See [Speech & dictation](/docs/speech-and-history/speech-and-dictation).

## Privacy

Your text goes to the providers you set up. Apart from them, Hakata contacts only GitHub, to check for updates and to load release notes. You can turn both off in **Settings → About**.

Before sending text, [SecretGuard](/docs/security-and-updates/secret-guard) looks for API keys, tokens, private keys, passwords and similar. If it finds one, it stops and asks you what to do.

Settings, API keys, history and cached audio are [encrypted on disk](/docs/security-and-updates/encryption-and-privacy). Hakata also [refuses to send an API key](/docs/getting-started/providers#api-keys-and-https) over plain `http://` or to a local network address.

## Profiles and costs

Each [profile](/docs/speech-and-history/profiles) has its own settings, keys, glossaries, presets and history. Hakata keeps up to 200 history entries and counts the [tokens and cost](/docs/speech-and-history/history-and-costs) of each translation.

## Supported platforms

| Platform | Requirements | Download | Notes |
| --- | --- | --- | --- |
| Windows | Windows 10 or newer, `x64` | `Hakata-win-Setup.exe` or portable `.zip` | The installer version updates itself and needs no admin rights |
| Linux | `x64`, X11 or Wayland | `Hakata.AppImage` | Speech needs `libasound2` and `libsndfile1`. KDE Plasma 6 and GNOME 49/50 are supported on Wayland |
| macOS | macOS 15 or newer, Apple Silicon or Intel | `.pkg` or `-Portable.zip` | On first launch you may have to allow the app in Privacy & Security |

You don't need to install .NET for these builds. You can also [build from source](/docs/getting-started/building-from-source). The source code is under AGPL-3.0-or-later, and the project site is [gethakata.com](https://gethakata.com).
