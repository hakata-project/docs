---
title: Profiles & Workspaces
sidebar_position: 3
description: Isolate settings, API keys, glossaries, presets, and history in separate profiles, switch in-place or run side by side, clone settings, and protect profiles with passwords.
---

# Profiles & Workspaces

**Profiles** let you keep completely separate Hakata workspaces—for example, separating work and personal API keys, glossaries, presets, cached audio, and translation history. Manage profiles in **Settings → Profiles** or switch quickly from the **Profile switcher** menu in the main window header.

---

## Where profile data is stored

By default, Hakata stores its active-profile pointer (`active-profile`) and all profile folders under a platform-specific base directory:

| Platform | Default `default` profile path |
| --- | --- |
| **Windows** | `%AppData%\hakata\profiles\default\` |
| **Linux** | `~/.config/hakata/profiles/default/` |
| **macOS** | `~/Library/Application Support/hakata/profiles/default/` |

Additional profiles live beside `default` under `<base>/profiles/<name>/`. Each profile folder contains its own `settings.json`, `history.db`, `history.key`, `models-cache.json`, `sound-cache/`, and `logs/`.

### `HAKATA_HOME` directory mode

Setting the **`HAKATA_HOME`** environment variable switches Hakata into single-directory mode:

- Hakata uses the path in `HAKATA_HOME` directly as the active data directory (with no `profiles/` layer or `active-profile` pointer).
- **Unix security check:** On Linux and macOS, Hakata refuses to start (exit code **`3`**) if the `HAKATA_HOME` directory is group- or world-writable, or is not writable by the current user, preventing another local user from replacing `settings.json` or `history.key`.

---

## Profile naming rules

Custom profile names become directory names on disk and must satisfy all of the following rules on every platform:

- **Length and characters:** **1–32 characters** matching `^[A-Za-z0-9][A-Za-z0-9 _.-]{0,31}$` (must start with an ASCII letter or digit; remaining characters may include letters, digits, spaces, `_`, `.`, or `-`).
- **Trailing characters:** Cannot end with a period (`.`) or a space.
- **Reserved names:** Cannot be `default` (reserved for the built-in profile) and cannot use Windows reserved device names (`CON`, `PRN`, `AUX`, `NUL`, `COM1`–`COM9`, `LPT1`–`LPT9`, checked on the trimmed portion before the first `.`).
- **Case sensitivity:** Profile names are compared case-insensitively on Windows and macOS, and case-sensitively on Linux.

---

## Managing profiles

Open **Settings → Profiles** to create, inspect, and manage workspaces. The list displays badges for **Current** (active in this window), **Open elsewhere** (running in another window), **Startup default** (opened on a plain launch), and a lock icon (**Protected**) for password-protected profiles.

### Create and switch

- **New profile:** Type a valid workspace name and click **New profile** (or press `Enter`).
- **Switch here:** Loads the selected profile directly inside the current window without restarting Hakata. You can also double-click a profile row, click the row's **Switch** button, or use the header **Profile switcher**. If a translation or voice recording is currently running, Hakata asks before cancelling it.
- **New window (`--profile <name>`):** Launches the selected profile in a separate Hakata window so multiple profiles can run side by side. Each profile enforces a single-instance lock—only one window can open a given profile at a time. You can also launch a specific profile from the command line with `hakata --profile <name>` (or `--profile=<name>`), which does not change your startup default.
- **Focus window:** When a profile is marked **Open elsewhere** (on Windows and Linux), clicking **Focus window** (or **Focus** on its row) brings that window to the front.
- **Open folder:** Opens the selected profile's directory in your system file manager.
- **Set as default:** Sets the selected profile as the **Startup default** recorded in `active-profile` so plain launches open it automatically.

### Clone settings

Click **Clone…** on any profile (as long as it is not open in another window) to copy its settings—including providers, API keys, tiers, options, presets, and glossary rules—into a new profile:

- The cloned profile receives a **fresh encryption key**.
- **History and passwords are never copied.**
- If the source profile is password-protected, Hakata prompts you to unlock it first before cloning its settings.

### Rename

Select a non-running custom profile, edit **Workspace name**, and click **Rename** (or press `Enter`). If the renamed profile was the startup default, the `active-profile` pointer updates automatically. The built-in `default` profile and any currently running profile cannot be renamed.

### Profile passwords

Protect a profile with a password so its settings, API keys, and history can be unlocked cleanly even if you move the profile folder to another machine:

- **Set password…:** Wraps the profile's 32-byte `history.key` with **PBKDF2-SHA256 (600,000 iterations)** and **AES-256-GCM**.
- **Change password…:** Verifies the current password and re-wraps the encryption key with a new password.
- **Remove password:** Uses a two-click confirmation (**Confirm remove**), verifies the current password, and returns the key file to machine-local protection (Windows DPAPI, macOS Keychain, or `0600` on Linux).
- **Unlock lockout:** Entering a wrong password tracks failed attempts per profile directory and locks unlocking for that profile after **10 failed attempts** until Hakata is restarted.

:::caution
Profile passwords cannot be recovered. If you forget a profile's password, you can switch to another profile or use **Reset profile…** to erase its encrypted data and start fresh.
:::

### Reset and delete

- **Reset profile…:** Available for any non-running password-protected profile (including `default`). After a confirmation dialog, it erases all settings, API keys, cached audio, and history inside that profile folder so the workspace can be used again.
- **Delete:** Available for custom profiles that are not currently running and are not the **Startup default** (set another profile as default first if needed). Deleting uses a two-click confirmation (**Confirm delete**) and permanently removes the profile folder and all of its data.
- **Bulk delete:** Hold `Ctrl` (`Cmd` on macOS) or `Shift` in the profile list to select multiple profiles, then click **Delete selected (N)** followed by **Confirm delete (N)**. Built-in `default`, running profiles, and the startup default are automatically skipped.
