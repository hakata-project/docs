---
title: Encryption & Privacy
sidebar_position: 2
description: What is encrypted on disk, how the key is protected, what goes over the network and what ends up in logs.
---

# Encryption & privacy

## What is encrypted

Each profile has its own random 256-bit key in `history.key`. With it, Hakata encrypts these files in the [profile folder](/docs/speech-and-history/profiles) using AES-256-GCM:

| File | Contents |
| --- | --- |
| `settings.json` | All settings: addresses, API keys, headers, presets, glossary. On Windows and macOS, API keys are additionally protected by the system |
| `history.db` | History. No unencrypted temporary files are written |
| `models-cache.json` | Model lists from providers |
| `sound-cache/` | Saved audio. File names don't reveal the text |

Logs are not encrypted (see below).

## How the key is protected

Without a profile password, the system protects the key.

| Platform | Protection | What it means |
| --- | --- | --- |
| Windows | DPAPI (current user) | Only your Windows account on this computer can open it |
| macOS | Login Keychain | **Settings → Security** shows its status. If the Keychain is locked or refuses access, keys already saved stay as they are and new ones are only protected by file permissions (`0600`) |
| Linux | File permissions | The key in `history.key` is not encrypted. Only your user can read it (`0600`, folders `0700`), but a copy of the profile folder can be opened on another computer |

## Passwords and moving to another computer

On Windows and macOS, a profile without a password can't be opened on another computer. To move it, or to keep out others who use your account, set a password in **Settings → Profiles**.

The password protects `history.key` (PBKDF2-SHA256, 600,000 iterations, AES-256-GCM). Setting or changing it rewrites only that file. A protected profile can be copied between Windows, macOS and Linux and opened with the same password.

After 10 wrong attempts the profile stays locked until you restart Hakata. A forgotten password can't be recovered; **Reset profile…** erases the data so you can start over.

## Network

Hakata has no analytics, telemetry or crash reports. It connects only to:

- the providers you set up (translation, model lists, speech);
- GitHub, to check for updates and get release notes. Turn this off in **Settings → About**.

Requests with a key are [only sent over HTTPS to public addresses](/docs/getting-started/providers#api-keys-and-https). Redirects are not followed, so your text and headers can't be passed on to another server. Anything after `?` or `#` and any `user:pass@` is removed from provider addresses.

## Logs

Logs are in `<profile>/logs/`. **Settings → About → Diagnostics** sets the level and has **Open logs**. On Linux and macOS the files are `0600`. At 5 MB a log is rotated, keeping one `.old` file.

The levels are **Off**, **Errors only**, **Errors and warnings**, **Normal** (default) and **Maximum, with requests to models**. `hakata.log` never contains your texts, and keys, login data in addresses and secrets found by SecretGuard are removed. You can attach it to a bug report.

:::warning[requests.log is not encrypted]
At **Maximum, with requests to models**, Hakata also writes every request and response (without audio) to `requests.log` as plain text, even in a password-protected profile. The file stays after you lower the level. Delete it yourself.
:::

## What encryption doesn't cover

Copied files are unreadable to others only if the key is protected by Windows, the macOS Keychain or a profile password. On Linux without a password, it isn't. Encryption also can't protect against malware running under your own account. Turn on full-disk encryption too (BitLocker, FileVault or LUKS).
