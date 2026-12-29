---
title: Updates & Hakata Midnight
sidebar_position: 3
description: How updates work for each kind of install, checking downloads, and the Midnight beta.
---

# Updates & Hakata Midnight

## Settings → About

- **Check for updates** checks now. If there is a newer version, the **Update available** window opens and the **Settings** button shows an update mark.
- **Check for updates at launch** (on by default). You only hear about it if there is a newer version you haven't ignored.
- **Show what's new after an update** (on by default) shows the release notes once. It needs the previous setting to be on.

## What updates itself

| How you installed it | Updates |
| --- | --- |
| Windows installer (`Hakata-win-Setup.exe`) | By itself. If you run Hakata as Administrator, restart it normally first |
| macOS installer (`Hakata-osx-arm64-Setup.pkg`, `osx-x64-Setup.pkg`) | By itself |
| Linux AppImage | By itself if the file, its folder and `/var/tmp/velopack` are writable and you don't run it as `root`. Otherwise you get a link. Moving it to a folder such as `~/Applications` fixes this |
| Portable `.zip` or your own build | You get a link to the GitHub release page |

In the update window:

- **Download update** downloads it and checks its SHA-256.
- **Restart now** installs it.
- **Discard download** removes a downloaded update.
- **Ignore** stops reminders about this version.
- **Release page** opens GitHub.

## Checking a manual download

For the portable version and a read-only AppImage, check the file before replacing anything.

1. Download the file and `SHA256SUMS.txt` from [GitHub Releases](https://github.com/hakata-project/hakata/releases).
2. Compute the checksum and compare it with the line in `SHA256SUMS.txt`.

Windows (PowerShell):

```powershell
Get-FileHash .\Hakata-*-win-x64-portable.zip -Algorithm SHA256
```

Linux:

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
```

macOS:

```bash
shasum -a 256 Hakata-*-Portable.zip
```

3. Unpack a portable `.zip` over your Hakata folder. Settings and history are in the [profile folder](/docs/speech-and-history/profiles) and stay as they were.

## Hakata Midnight

Midnight is the beta channel, where new features arrive first. A Midnight build shows **MIDNIGHT BETA** in **Settings → About**.

To join, turn on **Receive Hakata Midnight (beta versions)** there and confirm. The beta uses the same settings and history as the stable version and may have bugs. The confirmation window shows where your data is, so you can back it up first. Hakata then checks for the latest Midnight build.

To leave, turn the switch off. A downloaded beta update is discarded. Then either wait for the next stable release with a higher version number, or click **Return to the stable version** to install the latest older stable release now.

:::warning[Back up before going back]
An older version may not understand newer settings. In that case it starts with default settings and you have to add providers and keys again. Copy your [profile folder](/docs/speech-and-history/profiles) first.
:::
