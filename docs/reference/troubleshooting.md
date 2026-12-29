---
title: Troubleshooting
sidebar_position: 4
description: Diagnose and fix provider URL/HTTP errors, Linux Wayland shortcuts and audio issues, macOS permissions and Gatekeeper warnings, profile password lockouts, and diagnostic logs.
---

# Troubleshooting

## Provider & network errors

### 404 / "No such route at the provider"

Hakata derives `/chat/completions`, `/models`, `/audio/transcriptions`, and `/audio/speech` from each provider's **Base URL** (`ProviderUrls`):

- **Bare host** (for example, `http://localhost:11434`): Hakata automatically inserts `/v1` (`http://localhost:11434/v1/chat/completions`).
- **Pathed base URL** (for example, `https://generativelanguage.googleapis.com/v1beta/openai` or `https://gateway.example/v3/compat`): Hakata appends `/chat/completions` directly without adding `/v1`.
- **Full endpoint** ending in `/chat/completions`: used as-is for chat requests.
- **Audio endpoints on `/compat` URLs:** If your chat base URL ends with `/compat`, Hakata strips `/compat` before appending `/audio/transcriptions` or `/audio/speech`. If your speech provider uses a different path or host, set **Transcription URL** or **Sound URL** explicitly under **Settings → Speech**.
- **Query strings or fragments pasted in URLs:** Any `?…` query parameters, `#…` fragments, or embedded `user:pass@` credentials in a pasted Base URL or Speech override URL are automatically stripped before sending.

### Credentials blocked on `http://` or private/LAN addresses

By design, Hakata's `CredentialGuardedHandler` **refuses to send any request carrying credentials** (`Authorization` / API key, `X-Api-Key`, `Api-Key`, `Cookie`, or `X-Auth-Token`) to:

- Plain `http://` URLs, or
- Loopback (`localhost`, `127.0.0.1`, `[::1]`), private (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `fc00::/7`), link-local (`169.254.0.0/16`, `fe80::/10`), CGNAT (`100.64.0.0/10`), or reserved IP addresses (for direct connections, every resolved DNS address must be public; for proxied connections, the target URL must be `https://` and non-local).

**Fix:**

- For **local servers** (Ollama, LM Studio, local vLLM) over `http://localhost` or LAN: **leave the API key empty** (and remove any `Authorization` / `*key*` / `*token*` custom headers). Keyless requests use a separate keyless request path and are allowed over plain HTTP on localhost and LAN.
- For **remote or self-hosted servers with an API key**: serve the endpoint over **`https://`** on a public address (or put an HTTPS reverse proxy in front of it).

### HTTP proxy rejected or ignored for `localhost`

Under **Settings → Providers → Advanced network → HTTP proxy**:

- Supported schemes are `http://`, `https://`, `socks4://`, `socks4a://`, and `socks5://`.
- **Plain `http://user:pass@proxy:port` is rejected.** Hakata rejects plain `http://` proxy URLs that embed credentials in `UserInfo`. Use an `https://` or `socks5://` proxy URL if proxy authentication is required, or use an unauthenticated local proxy.
- **Localhost bypass:** Connections to `localhost`, `127.0.0.1`, `[::1]`, and `*.localhost` always bypass the configured proxy so local Ollama/LM Studio instances remain reachable directly.

### Timeouts, rate limits & stalled streams

- **HTTP 401 / 403:** Verify the API key in **Settings → Providers** (click **Test** on the provider card).
- **HTTP 429 (Rate limited):** Wait briefly, or switch to a different model or quality tier (**Basic** / **Standard** / **Best**).
- **Stream stalled (`60 s`) or timed out (`5 min`):** Hakata cuts an SSE stream if no data arrives for `60` seconds or if total stream time exceeds `5` minutes. For local models on slower hardware, lower **Split threshold for local models** under **Settings → Translation** (default `2,500` chars) so chunks finish faster.

---

## Linux & Wayland issues

### Global shortcuts, cursor placement & auto-paste on GNOME 49 / 50

Mutter on GNOME Wayland does not implement `wlr-layer-shell` or `data-control`. Without Hakata's companion extension, the popup cannot position itself near the cursor, stay above other windows, or use background double `Ctrl+C` and auto-paste.

**Fix:**

1. Open **Settings → Quick Translate**.
2. Click **Install integration** (this installs `hakata.desktop` and copies `hakata-shell-bridge@regularentropy.github.io` into `~/.local/share/gnome-shell/extensions` and enables it).
3. **Log out and log back in** so GNOME Shell loads the extension on startup.

### Global shortcuts & pinning on KDE Plasma 6 (Wayland)

- Global hotkeys (`org.freedesktop.portal.GlobalShortcuts`), double `Ctrl+C` (`data-control`), and auto-paste (`org.freedesktop.portal.RemoteDesktop`) work out of the box on Plasma 6.
- If your desktop environment ignores a requested shortcut change and keeps an earlier binding, change or clear the shortcut in your desktop's Global Shortcuts system settings.
- When you pin the Quick Translate popup for the first time on Plasma 6.1+, Hakata writes a KWin window rule (`hakata-quick-translate` in `~/.config/kwinrulesrc`) so the popup and status toast stay above fullscreen windows. You can remove it anytime under **System Settings → Window Rules**.

### Wayland compositors without Global Shortcuts or `data-control`

If your compositor does not expose `org.freedesktop.portal.GlobalShortcuts`:

1. Bind a custom shortcut in your compositor configuration to:

   ```bash
   hakata --quick-translate
   ```

   (Or the full path to your AppImage, e.g. `/path/to/Hakata.AppImage --quick-translate`, if `hakata` is not on `PATH`.)

2. If your compositor lacks `data-control` (or Wayland isolates window focus), Hakata shows **Translated & copied to clipboard** instead of pasting directly, and asks you to paste or type into the popup when selection capture is unavailable.

### Closing the window exits instead of minimizing to tray

On Linux X11/Wayland, Hakata probes for a `StatusNotifierWatcher` tray host. If your desktop lacks a system tray extension or indicator host, **Close to tray** is bypassed so closing the Main Window does not leave a headless background process you cannot reopen. Install or enable a StatusNotifier / AppIndicator tray host if you want tray minimization.

### Speech dictation or playback fails on Linux

Linux builds reach PulseAudio and PipeWire through ALSA and decode audio with `libsndfile`. Install both system packages if dictation or playback is unavailable:

```bash
# Debian / Ubuntu
sudo apt install libasound2 libsndfile1
```

*(Package names may vary slightly on Fedora, Arch, or newer Ubuntu `t64` releases such as `libasound2t64`.)*

---

## macOS issues

### "Hakata" cannot be opened / Gatekeeper warning

Prebuilt macOS releases are ad-hoc signed (`codesign --sign -`). On first launch:

1. Open **System Settings → Privacy & Security**.
2. Scroll to the blocked notice for **Hakata** and click **Open Anyway**.

### Quick Translate copies to clipboard instead of auto-pasting

Automatic selection capture and auto-paste into other apps require macOS **Accessibility** permission:

1. Open **Settings → Quick Translate** (or Step 3 of the Setup Wizard).
2. Click **Request access** or **Open System Settings** next to **Accessibility** and enable **Hakata** under **Privacy & Security → Accessibility**.
3. Click **Refresh** in Settings to verify the status reads **Granted**.

### Microphone dictation permission not prompting or denied

- Triggering the macOS Microphone permission dialog requires running the packaged **`.app` bundle** (which contains `NSMicrophoneUsageDescription` in `Info.plist`). Running a bare binary directly from `dotnet run` or outside the `.app` bundle cannot show the system prompt.
- If previously denied, open **System Settings → Privacy & Security → Microphone**, enable **Hakata**, and click **Refresh** in **Settings → Speech**.

### macOS Keychain locked or denied

Under **Settings → Security**, the **macOS Keychain encryption** card shows whether Keychain is `Granted`, `Denied`, or `Unavailable`:

- If Keychain is locked or access was denied, Hakata keeps any existing Keychain-sealed keys untouched in `settings.json` (never overwriting them with blanks) and falls back to owner-only `0600` file permissions for newly saved keys.
- Unlock your login keychain (or allow Hakata in Keychain Access) and restart Hakata to restore access to Keychain-sealed secrets.

---

## Profile password lockout & `HAKATA_HOME` errors

### Locked out after 10 wrong password attempts

Hakata allows **10 failed unlock attempts** per profile directory per process run to slow brute-force guessing. After 10 wrong attempts, unlocking is blocked with *"Too many failed attempts - restart the app to try again"* until you restart Hakata.

### Forgotten profile password

Profile passwords wrap the AES-256-GCM key with PBKDF2-SHA256 (`600,000` iterations) and **cannot be recovered**. If you forgot a profile password:

- Click **Reset profile…** on the unlock dialog (or in **Settings → Profiles** for a non-running profile) to erase that profile's settings, API keys, and history and start fresh, or switch to another profile.

### Exit code `3` when using `HAKATA_HOME` on Linux / macOS

If Hakata exits immediately with code **`3`** and prints `HAKATA_HOME ... is group/world-writable or not writable by this user`:

- Ensure the directory is owned by your user and remove group/other write permissions:

  ```bash
  chmod 700 "$HAKATA_HOME"
  ```

---

## Diagnostics & logs

Open **Settings → About → Diagnostics** to adjust logging or open the active profile's `logs/` directory (**Open logs**).

### Log levels

| Level | What is written |
| --- | --- |
| **Off** | Stops writing new entries to `hakata.log` and `requests.log` (existing files stay on disk until you delete them). |
| **Errors only** | Unhandled crashes and unexpected errors. |
| **Errors and warnings** | Errors plus recoverable failures that disabled a feature or failed a request. |
| **Normal** *(default)* | Startup diagnostics, updates, warnings, and errors in `hakata.log`. |
| **Maximum, with requests to models** | Debug entries in `hakata.log` **plus** full model prompts and responses in `requests.log`. |

### `hakata.log` vs `requests.log`

- **`hakata.log` (safe to share in bug reports):** Never records your translated text. API keys (`>= 8` characters), URL embedded credentials (`user:pass@`), URL query parameters, SecretGuard detections, and model-quoting error snippets are automatically scrubbed before writing.
- **`requests.log` (sensitive — handle carefully):** Written **only** when **Log level** is set to **Maximum, with requests to models**. It records raw chat requests and model responses (no audio) **unencrypted on disk**, even if the profile is password-protected, and remains in `logs/` after you lower the log level. Delete `requests.log` manually once you finish troubleshooting.
- **Rotation:** Whenever `hakata.log` or `requests.log` exceeds **5 MB**, Hakata renames it once to `.old` (`hakata.log.old` / `requests.log.old`) and starts a fresh file.

:::tip[Reporting a bug]
When opening an issue on [GitHub](https://github.com/hakata-project/hakata), include your OS/desktop environment, provider, model, language pair, and `hakata.log`. Check that you did not leave **Maximum** logging on if attaching files from `logs/`.
:::
