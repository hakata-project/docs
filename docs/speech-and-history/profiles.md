---
title: Profiles & Workspaces
sidebar_position: 3
description: Separate settings and history for different uses, where the files are, and profile passwords.
---

# Profiles

A profile has its own settings, API keys, glossary, presets, history and audio cache. You might keep one for work and one for yourself. Manage them in **Settings → Profiles**, or switch from the profile name at the top of the main window.

## Where the files are

| Platform | The `default` profile |
| --- | --- |
| Windows | `%AppData%\hakata\profiles\default\` |
| Linux | `~/.config/hakata/profiles/default/` |
| macOS | `~/Library/Application Support/hakata/profiles/default/` |

Other profiles are next to it in `profiles/<name>/`. A profile folder holds `settings.json`, `history.db`, `history.key`, `models-cache.json`, `sound-cache/` and `logs/`. The file `active-profile` next to `profiles/` records which profile opens by default.

### HAKATA_HOME

If the `HAKATA_HOME` variable is set, Hakata keeps everything in that one folder, without `profiles/` or `active-profile`. On Linux and macOS, Hakata won't start (exit code `3`) if other users or groups can write to the folder or you can't, because someone else could then replace your settings or key.

## Names

- 1 to 32 characters: Latin letters, digits, spaces, `_`, `.` and `-`.
- Must start with a letter or digit and can't end with a dot or space.
- `default` is taken, and Windows device names (`CON`, `PRN`, `AUX`, `NUL`, `COM1`–`COM9`, `LPT1`–`LPT9`, also with an extension) aren't allowed.
- Case is ignored on Windows and macOS but matters on Linux.

## Managing profiles

The list in **Settings → Profiles** marks profiles as **Current** (this window), **Open elsewhere**, **Startup default** and **Protected** (has a password).

- **New profile:** type a name and click the button or press `Enter`.
- **Switch here:** opens the profile in this window. Double-click, **Switch** on the row and the menu at the top do the same. If a translation or recording is running, you are asked first.
- **New window (`--profile <name>`):** opens it in another window. A profile can be open in only one window. From the command line, `hakata --profile <name>` (or `--profile=<name>`) does the same and doesn't change the default.
- **Focus window** (**Focus** on the row, Windows and Linux): brings a window with that profile to the front.
- **Open folder:** shows the profile folder.
- **Set as default:** this profile is preselected in the **Choose profile** window, which a normal launch shows when there are several profiles.
- **Clone…:** copies settings, providers, keys, tiers, options, presets and glossary into a new profile with a new encryption key. History and passwords are not copied. A profile that is open in another window can't be cloned, and a protected one asks for its password first.
- To rename, select a profile, edit **Workspace name** and click **Rename**. `default` and running profiles can't be renamed.

## Passwords

With a password, you can move the profile folder to another computer and unlock it there.

- **Set password…** and **Change password…** (asks for the current one).
- **Remove password**, confirmed with **Confirm remove**, returns the key to the [system's protection](/docs/security-and-updates/encryption-and-privacy).
- After 10 wrong passwords the profile stays locked until you restart Hakata.

:::caution
There is no password recovery. If you forget it, **Reset profile…** erases the profile's data so you can start over.
:::

## Reset and delete

- **Reset profile…** is for password-protected profiles that aren't running, including `default`. After a confirmation it erases settings, keys, audio and history.
- **Delete** (then **Confirm delete**) removes the folder and everything in it. You can't delete `default`, a running profile or the startup default (choose another default first).
- To delete several, select them with `Ctrl` (`Cmd` on macOS) or `Shift` and click **Delete selected (N)**, then **Confirm delete (N)**. Profiles that can't be deleted are skipped.
