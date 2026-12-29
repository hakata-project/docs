---
title: Speech & Dictation
sidebar_position: 1
description: Dictate source text with your microphone, listen to translations read aloud, export audio files, manage the encrypted sound cache, and configure platform audio requirements.
---

# Speech & Dictation

Hakata connects to OpenAI-compatible audio endpoints for both **Speech to text** (voice dictation into the source pane) and **Text to sound** (reading translations aloud and exporting audio files). Configure both sections in **Settings → Speech**.

---

## Speech to text (Dictation)

Dictate directly into the source box using the **Microphone** button in the source pane toolbar.

### How a dictation take works

1. Click the **Microphone** button in the source toolbar to start recording. The status bar displays a live elapsed timer (`Recording - m:ss - click mic to stop and transcribe`).
2. Click the button again (**Stop**) to end the take and upload the audio for transcription. Press `Esc` while recording to discard the take without uploading.
3. Hakata appends the recognized text to whatever is already in the source box (separated by a space), rather than overwriting existing text.

### Audio format and recording cap

- **Capture format:** **16 kHz, 16-bit, mono PCM WAV** (~1.9 MB per minute).
- **Maximum duration:** **5 minutes** per take. If a take reaches 5 minutes, Hakata stops recording automatically and immediately uploads it for transcription.

### Transcription endpoint and fallback

- By default, Hakata derives the transcription endpoint as `/audio/transcriptions` from the selected Speech provider's **Base URL** (following the standard [provider URL rules](/docs/getting-started/providers), and stripping a trailing `/compat` segment if present).
- If your chat provider does not host a transcription route, set a custom **Transcription URL** in **Settings → Speech**. Credentials and custom headers are only sent to a custom URL if it shares the same scheme, host, and port as the selected provider's Base URL.
- Hakata uploads the recording as a `multipart/form-data` request (`file` + optional `model`). If the server responds with `400`, `404`, or `415`, Hakata automatically retries with a JSON body containing a base64 `data:audio/wav;base64,...` payload.

### Speech-to-text settings

Open **Settings → Speech → Speech to text**:

| Setting | Behavior |
| --- | --- |
| **Provider** | Provider used for `/audio/transcriptions`. Shown when multiple providers are configured; otherwise uses your primary provider. |
| **Model** | Optional speech-to-text model ID (for example `whisper-1`). Leave empty to let the provider pick its default. |
| **Transcription URL** | Optional full URL override when `/audio/transcriptions` lives on a different path or host. |
| **Price per minute** | Manual fallback rate (`$`) per minute of audio, used when the provider does not report a cost or publish a per-minute catalog rate. |

---

## Text to sound (Read-aloud)

Play back translated output from the **Listen** button in the main translation pane toolbar or the **Listen** button in the [Quick Translate](/docs/quick-translate/overview-and-triggers) popup.

- **Start / Stop:** Click **Listen** to render and play the translation. Click **Stop** (or press `Esc`) to stop playback immediately.
- **Bypass cache:** Hold `Ctrl` and click **Listen** (`Cmd+Click` on macOS) to force a fresh render from the provider even when a cached clip exists.
- **Endpoint:** Derives `/audio/speech` from the selected Text-to-sound provider's **Base URL** (stripping `/compat` if present), or uses the **Sound URL** override in **Settings → Speech**.
- **Response formats:** Supports raw audio responses as well as JSON envelopes containing `b64_json` or an `https://` download URL (validated by Hakata's link guard and capped at 32 MB).
- **SecretGuard protection:** If [SecretGuard](/docs/security-and-updates/secret-guard) is active for the main window or Quick Translate, cloud text-to-speech is paused whenever a potential secret or credential is detected in the translation text.

### Text-to-sound settings

Open **Settings → Speech → Text to sound**:

| Setting | Behavior |
| --- | --- |
| **Provider** | Provider used for `/audio/speech`. Defaults to your primary provider when unset. |
| **Model** | Optional TTS model ID. Leave empty to let the provider use its default. |
| **Voice** | Pick from voices published by the provider for the selected model (or standard OpenAI voice names when no TTS catalog is published), type a custom voice ID, or leave empty for the provider's default voice. |
| **Sound URL** | Optional full URL override for `/audio/speech`. |
| **Price per 1M characters** | Manual fallback rate (`$`) per 1 million characters synthesized, used when the provider omits both usage cost and a published catalog rate. |
| **Cache generated audio** | Enabled by default. Saves rendered audio locally so repeated playback or export does not make another API call. |
| **Cached history entries** | Number of recent history entries whose audio clips are kept on disk (`0–200`, default **`20`**). Favorited entries always keep their cached audio regardless of age. |

---

## Export audio

Click the **Export audio** (download) button next to **Listen** in the main window's translation toolbar to save the spoken translation as an audio file.

- If **Cache generated audio** is enabled and a clip for the current translation, provider, endpoint, model, and voice is already cached, Hakata exports the cached clip without issuing a new API request.
- Otherwise, Hakata synthesizes the audio, bills its cost to the active history entry, caches it (if caching is enabled), and opens a save dialog.
- The suggested file extension is chosen automatically from the response MIME type:

| MIME type | Saved extension |
| --- | --- |
| `audio/mpeg`, `audio/mp3` (or unspecified) | `.mp3` |
| `audio/wav`, `audio/x-wav`, `audio/wave` | `.wav` |
| `audio/ogg`, `audio/opus` | `.ogg` |
| `audio/flac` | `.flac` |
| `audio/mp4`, `audio/m4a`, `audio/aac` | `.m4a` |
| `audio/aiff`, `audio/x-aiff` | `.aiff` |
| `audio/webm` | `.webm` |

---

## Encrypted audio cache

When **Cache generated audio** is enabled in **Settings → Speech**, Hakata stores rendered clips in the `sound-cache/` subfolder inside your active [profile directory](/docs/speech-and-history/profiles).

- **Encrypted at rest:** Every cached clip is encrypted with **AES-256-GCM** using a key derived from the profile's encryption key (including password-protected profiles).
- **Private filenames:** Clips are named `<entryId>-<hmac>.audio`, where `<hmac>` is a keyed HMAC-SHA256 of the render parameters (base URL, endpoint URL, model, voice, and text), so filenames do not leak text or verifiable hashes.
- **Retention policy:** Hakata automatically prunes cached clips whenever history changes or settings are adjusted, keeping clips for the newest **N** history entries (default **`20`**, configurable **`0–200`**) plus **all favorited entries**. Turning **Cache generated audio** off clears the cache and stops storing new clips.

---

## Platform audio notes

- **Windows:** Uses WinMM for microphone capture and playback, and Media Foundation / ACM codecs for decoding. Works out of the box on Windows 10 and newer.
- **Linux:** Uses ALSA (`NAudio.Alsa`) and `libsndfile` (`NAudio.SoundFile`) to route audio through ALSA/PulseAudio/PipeWire and decode formats such as MP3, Ogg/Opus, FLAC, and WAV. Make sure **`libasound2`** and **`libsndfile1`** are installed on your system.
- **macOS:** Uses native **CoreAudio** (`AudioQueue` for recording and playback, `ExtAudioFile` for decoding).
  - **Microphone permission:** Dictation requires macOS **Microphone** access. You can inspect its status, click **Request access**, or open **System Settings → Privacy & Security → Microphone** directly from the **macOS microphone permission** card at the top of **Settings → Speech**.
  - **Packaged `.app` requirement:** macOS only allows triggering the Microphone permission prompt when Hakata is launched from its packaged `.app` bundle (which includes `NSMicrophoneUsageDescription` in `Info.plist`).
