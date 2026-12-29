---
title: Troubleshooting
sidebar_position: 4
description: Provider errors, Linux and macOS problems, profile passwords and logs.
---

# Troubleshooting

## Providers and network

### 404 / "No such route at the provider"

Check the **Base URL**. Hakata [builds addresses from it](/docs/getting-started/providers): without a path it adds `/v1`, with a path it appends `/chat/completions`, `/models` and the audio routes directly. For an address ending in `/compat`, that part is dropped for speech. If speech is on another path or server, set **Transcription URL** or **Sound URL** in **Settings → Speech**.

### A key is refused for `http://` or a local address

Hakata [does not send keys](/docs/getting-started/providers#api-keys-and-https) over `http://` or to these addresses: loopback (`localhost`, `127.0.0.1`, `[::1]`), private (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `fc00::/7`), link-local (`169.254.0.0/16`, `fe80::/10`), CGNAT (`100.64.0.0/10`) and other reserved ones.

- A local server (Ollama, LM Studio, vLLM): leave **API key** empty and remove `Authorization`, `*key*` and `*token*` headers.
- A remote server with a key: serve it over `https://` on a public address, for example behind a reverse proxy.

### Proxy rejected, or not used for localhost

The proxy can be `http://`, `https://`, `socks4://`, `socks4a://` or `socks5://`. An `http://` proxy with a login and password in the address is rejected. If you need authentication, use `https://` or `socks5://`. Requests to `localhost`, `127.0.0.1`, `[::1]` and `*.localhost` never go through the proxy.

### 401, 429, timeouts

- **401 / 403:** check the key with **Test** on the provider card.
- **429:** too many requests. Wait, or switch to another model or tier.
- **Stopped after 60 s without data, or after 5 min in total:** for a slow local model, lower **Split threshold for local models** in **Settings → Translation** (`2,500` by default).

## Linux and Wayland

### GNOME: popup in the wrong place, no auto-paste, double Ctrl+C doesn't work

GNOME needs Hakata's extension. In **Settings → Quick Translate** click **Install integration**, then log out and back in. See [GNOME 49 and 50](/docs/quick-translate/wayland-and-macos).

### KDE: the shortcut doesn't change

If KDE keeps the old shortcut, change or clear it in the system's global shortcut settings. To undo the window rule that keeps the popup above fullscreen windows, delete `hakata-quick-translate` in **System Settings → Window Rules**.

### No global shortcuts portal or `data-control`

Without the portal, add a shortcut in your compositor that runs:

```bash
hakata --quick-translate
```

(or `/path/to/Hakata.AppImage --quick-translate` if `hakata` is not on `PATH`). Without `data-control`, you may see **Translated & copied to clipboard** instead of pasting, and have to paste or type text into the popup yourself.

### Closing the window quits the app

Your desktop has no tray (no `StatusNotifierWatcher`), so Hakata ignores **Close to tray** rather than leave a process you can't reach. Install a StatusNotifier / AppIndicator tray extension.

### Dictation or playback doesn't work

Install the audio libraries:

```bash
# Debian / Ubuntu
sudo apt install libasound2 libsndfile1
```

Package names differ a little on Fedora, Arch and newer Ubuntu (`libasound2t64`).

## macOS

### "Hakata" cannot be opened

The builds are ad-hoc signed. Go to **System Settings → Privacy & Security** and click **Open Anyway** next to the message about Hakata.

### The translation is copied but not pasted

Grant Accessibility: open **Settings → Quick Translate**, click **Request access** or **Open System Settings** next to **Accessibility**, turn Hakata on, then click **Refresh**. The status should be **Granted**.

### No microphone prompt, or access denied

macOS only asks when you run the packaged `.app`, not `dotnet run` or a bare binary. If you refused earlier, enable Hakata in **System Settings → Privacy & Security → Microphone** and click **Refresh** in **Settings → Speech**.

### Keychain locked or denied

**Settings → Security** shows the status. Keys already saved stay untouched, and new ones are protected only by file permissions (`0600`). Unlock the login keychain (or allow Hakata in Keychain Access) and restart Hakata.

## Profiles

### "Too many failed attempts - restart the app to try again"

The profile locks after 10 wrong passwords. Restart Hakata.

### Forgotten password

It can't be recovered. **Reset profile…** (in the unlock window, or **Settings → Profiles** if the profile isn't running) erases its settings, keys and history. You can also just switch to another profile.

### Exit code 3 with HAKATA_HOME

The message is `HAKATA_HOME ... is group/world-writable or not writable by this user`. Make yourself the owner of the folder and remove others' access:

```bash
chmod 700 "$HAKATA_HOME"
```

## Logs

**Settings → About → Diagnostics** sets the level and has **Open logs**.

| Level | What is written |
| --- | --- |
| **Off** | Nothing new. Old files stay |
| **Errors only** | Crashes and unexpected errors |
| **Errors and warnings** | Also failures that turned off a feature or broke a request |
| **Normal** (default) | Also startup information and updates |
| **Maximum, with requests to models** | Debug entries, plus requests and responses in `requests.log` |

`hakata.log` is safe to attach to a bug report: it has no translated text, and API keys of 8 characters or more, login data and parameters in addresses, secrets found by SecretGuard and error messages quoting the model are removed.

`requests.log` contains your texts and the model's answers unencrypted, even in a password-protected profile. It stays after you lower the level, so delete it when you're done.

A log over 5 MB is renamed to `.old` and a new one is started.

:::tip[Reporting a bug]
In a [GitHub](https://github.com/hakata-project/hakata) issue, give your OS and desktop, provider, model, language pair and `hakata.log`. If you attach files from `logs/`, check that `requests.log` isn't among them.
:::
