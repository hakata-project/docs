---
title: Speech & Dictation
sidebar_position: 1
description: Dictation, read-aloud, audio export, the audio cache and platform requirements.
---

# Speech & dictation

Hakata can turn speech into source text and read translations aloud. Both need OpenAI-compatible audio endpoints, set up in **Settings → Speech**.

## Dictation

1. Click the **Microphone** button above the source box. The status line shows `Recording - m:ss - click mic to stop and transcribe`.
2. Click it again to stop and send the recording. `Esc` discards it instead.

The recognized text is added after what is already in the box.

A recording is at most 5 minutes (`16 kHz`, 16-bit mono WAV, about 1.9 MB per minute). At 5 minutes it stops and is sent by itself.

The address is `/audio/transcriptions` on the speech provider's **Base URL** ([the usual rules](/docs/getting-started/providers) apply, and a trailing `/compat` is dropped). If your provider has no such address, set **Transcription URL**. Your key and custom headers are only sent to it if its scheme, host and port match the Base URL.

The recording is sent as `multipart/form-data`. If the server answers `400`, `404` or `415`, Hakata retries with JSON and base64 audio.

### Settings → Speech → Speech to text

| Setting | Notes |
| --- | --- |
| **Provider** | Shown if you have several. Otherwise the primary provider |
| **Model** | For example `whisper-1`. Empty means the provider's default |
| **Transcription URL** | Full address, if it differs from the usual one |
| **Price per minute** | Used to count costs when the provider doesn't report them |

## Read-aloud

Click **Listen** in the main window or in [Quick Translate](/docs/quick-translate/overview-and-triggers). Click **Stop** or press `Esc` to stop. `Ctrl`+click (`Cmd`+click) generates the audio again instead of using the saved copy.

The address is `/audio/speech` on the provider's **Base URL** (without a trailing `/compat`), or **Sound URL** if set. The response can be audio, or JSON with `b64_json` or an `https://` link to the file (up to 32 MB; the link is checked before downloading).

If [SecretGuard](/docs/security-and-updates/secret-guard) is on and finds a secret in the translation, it isn't sent to the speech service.

### Settings → Speech → Text to sound

| Setting | Notes |
| --- | --- |
| **Provider** | The primary provider if empty |
| **Model** | Empty means the provider's default |
| **Voice** | Voices the provider lists for the model (or the OpenAI names if it lists none), your own ID, or empty |
| **Sound URL** | Full address, if it differs from the usual one |
| **Price per 1M characters** | Used to count costs when the provider doesn't report them |
| **Cache generated audio** | On by default. Playing or exporting again doesn't call the API |
| **Cached history entries** | How many recent entries keep their audio, `0` to `200`, `20` by default. Favorites always keep it |

## Saving audio to a file

Click **Export audio** next to **Listen** in the main window. If there is a saved copy for the same text, provider, address, model and voice, it is exported without a new request. Otherwise the audio is generated, its cost added to the history entry, and you are asked where to save it.

The extension follows what the server returns: `.mp3` (also if the type isn't given), `.wav`, `.ogg` (including Opus), `.flac`, `.m4a` (including AAC), `.aiff` or `.webm`.

## Audio cache

Saved audio is in `sound-cache/` in your [profile folder](/docs/speech-and-history/profiles). It is encrypted with AES-256-GCM, and the file names don't reveal the text. Old clips are removed as history changes. Turning **Cache generated audio** off empties the cache.

## Platforms

- Windows: works out of the box on Windows 10 and newer.
- Linux: needs `libasound2` and `libsndfile1`. Sound goes through ALSA to PulseAudio or PipeWire.
- macOS: needs microphone access for dictation. The **macOS microphone permission** card at the top of **Settings → Speech** shows the status and has **Request access** and **Open System Settings** buttons. macOS only asks when you run the packaged `.app`.
