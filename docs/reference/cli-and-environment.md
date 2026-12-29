---
title: CLI Flags, Environment & File Locations
sidebar_position: 3
description: Command-line flags, the HAKATA_HOME environment variable, default profile data paths across Windows, Linux, and macOS, and files inside a profile folder.
---

# CLI Flags, Environment & File Locations

## Command-line flags

Hakata accepts the following command-line flags when launched from a terminal, desktop shortcut, or Wayland compositor keybinding:

| Flag | Description |
| --- | --- |
| `--profile <name>`<br />`--profile=<name>` | Launch or focus the specified profile in its own window without changing the startup `active-profile` pointer. Multiple profiles can run side by side (one instance per profile). If `<name>` does not exist, Hakata falls back to the active profile. Ignored when `HAKATA_HOME` is set. |
| `--quick-translate` | Trigger Quick Translate immediately (or signal the running instance for the target profile to open Quick Translate and exit `0`). Designed for Linux Wayland compositors without the Global Shortcuts portal. |
| `--tray`<br />`--minimized`<br />`--hidden` | Start minimized in the system tray / macOS menu bar for this launch (if at least one provider is configured). Forces the tray icon to appear for the session even if **Show tray icon** is turned off. |

### Single-instance behavior

Hakata enforces **one running instance per profile directory** (using a named kernel mutex on Windows and an exclusive `app.lock` file on Linux/macOS):

- Launching a profile that is already running brings its existing window to the front (or triggers Quick Translate if `--quick-translate` was passed) and exits.
- If multiple profiles exist and the default/active profile is already open, launching Hakata without `--profile` opens the **Choose profile** dialog so you can open or focus another workspace.

---

## Environment variables

### `HAKATA_HOME` (Directory mode)

Setting `HAKATA_HOME` switches Hakata into **directory mode**:

```bash
HAKATA_HOME=/path/to/my-hakata-data hakata
```

In directory mode:

- Hakata uses the `HAKATA_HOME` path **directly** as the active profile data folder (`settings.json`, `history.db`, `history.key`, `logs/`, etc.) rather than nesting `profiles/<name>/` underneath it.
- `--profile` and the multi-profile picker are disabled for that process.
- **Unix permission guard (exit code `3`):** On Linux and macOS, if an existing `HAKATA_HOME` directory is group-writable, world-writable, or not writable by the current user, Hakata refuses to start, prints an error to `stderr`, and exits with code **`3`**. This prevents another local user from replacing `settings.json` or `history.key` inside a shared directory.

---

## Profile data locations

By default, Hakata stores an `active-profile` pointer file in the base directory and places every workspace (including `default`) under `profiles/<name>/`.

| Platform | Default `default` Profile Path | Base Directory |
| --- | --- | --- |
| **Windows** | `%AppData%\hakata\profiles\default\` | `%AppData%\hakata\` |
| **Linux** | `~/.config/hakata/profiles/default/` | `~/.config/hakata/` |
| **macOS** | `~/Library/Application Support/hakata/profiles/default/` | `~/Library/Application Support/hakata/` |

You can open any profile's folder directly from **Settings → Profiles → Open folder**.

---

## Files inside a profile folder

| File / Folder | Purpose & Encryption |
| --- | --- |
| `settings.json` | Profile settings, providers, encrypted API keys, presets, and glossary rules. Encrypted at rest with **AES-256-GCM** using `history.key`. |
| `history.db` | AES-256-GCM encrypted SQLite snapshot holding up to **200** history entries and cumulative spend totals. |
| `history.key` | Per-profile 32-byte data encryption key (wrapped with Windows DPAPI, macOS Keychain + AES-256-GCM, owner-only `0600` file on Linux, or `pwd:v2:` PBKDF2-SHA256 when password-protected). |
| `models-cache.json` | Bounded cache (24-hour TTL) of fetched `/models` and audio model catalogs, encrypted when a profile key is unlocked. |
| `sound-cache/` | AES-256-GCM encrypted read-aloud audio clips named with HMAC content hashes (retains favorites plus the newest `N` entries, default `20`). |
| `logs/` | Diagnostic logs (`hakata.log` and optional `requests.log`). See [Troubleshooting](/docs/reference/troubleshooting) for log levels and scrubbing behavior. |
| `app.lock` | Single-instance advisory file lock on Linux and macOS (absent on Windows). |
