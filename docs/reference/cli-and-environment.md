---
title: CLI Flags, Environment & File Locations
sidebar_position: 3
description: Command-line flags, HAKATA_HOME, and where Hakata keeps its files.
---

# Command line and files

## Flags

| Flag | What it does |
| --- | --- |
| `--profile <name>`<br />`--profile=<name>` | Opens that profile in its own window, or focuses it. The default profile doesn't change. An unknown name opens the active profile. Ignored with `HAKATA_HOME` |
| `--quick-translate` | Opens Quick Translate. If the profile is already running, passes the request to it and exits with `0` |
| `--tray`<br />`--minimized`<br />`--hidden` | Starts in the tray or menu bar, if a provider is set up. The tray icon is shown for this run even if it is turned off |

A profile can run only once. Launching it again brings its window forward (or opens Quick Translate with `--quick-translate`). With two or more profiles, a start without `--profile` asks which one to open in the **Choose profile** window. `--quick-translate` skips it if the startup default is already running.

## HAKATA_HOME

This variable makes Hakata keep its data in one folder of your choice:

```bash
HAKATA_HOME=/path/to/my-hakata-data hakata
```

`settings.json`, `history.db`, `history.key`, `logs/` and the rest go straight into that folder, without `profiles/`. `--profile` and the profile chooser are not available.

On Linux and macOS, if the folder exists and is writable by the group or others, or not writable by you, Hakata prints an error and exits with code `3`. Otherwise another user could replace `settings.json` or `history.key`.

## Where the data is

| Platform | Base folder | The `default` profile |
| --- | --- | --- |
| Windows | `%AppData%\hakata\` | `%AppData%\hakata\profiles\default\` |
| Linux | `~/.config/hakata/` | `~/.config/hakata/profiles/default/` |
| macOS | `~/Library/Application Support/hakata/` | `~/Library/Application Support/hakata/profiles/default/` |

The base folder holds `active-profile` and `profiles/<name>/`. **Settings → Profiles → Open folder** opens a profile's folder.

## Files in a profile folder

| File | Contents |
| --- | --- |
| `settings.json` | Settings, providers, API keys, presets, glossary. Encrypted |
| `history.db` | Up to 200 history entries and the total cost. Encrypted |
| `history.key` | The profile's encryption key, [protected](/docs/security-and-updates/encryption-and-privacy) by the system or your password |
| `models-cache.json` | Cached model lists, kept for 24 hours. Encrypted when the profile key is unlocked |
| `sound-cache/` | Read-aloud audio. Encrypted. Favorites and the newest entries are kept (`20` by default) |
| `logs/` | `hakata.log` and, if turned on, `requests.log`. See [Troubleshooting](/docs/reference/troubleshooting) |
| `app.lock` | Linux and macOS only, keeps a second copy from starting |
