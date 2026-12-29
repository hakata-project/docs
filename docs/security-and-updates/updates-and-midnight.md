---
title: Updates & Hakata Midnight
sidebar_position: 3
description: How automatic in-place updates, portable release checks with SHA256SUMS.txt verification, and the Hakata Midnight beta channel work.
---

# Updates & Hakata Midnight

Hakata can check for new releases automatically and, on supported installations, download and apply updates in place without reinstalling manually.

## Update settings

Open **Settings → About** to manage updates:

- **Check for updates**: Runs an immediate check against the release feed and compares it with your running build. When a newer version is found, the **Update available** window opens and the **Settings** button in the main header displays an update indicator.
- **Check for updates at launch** *(enabled by default)*: Quietly checks for a newer release when Hakata starts. Nothing pops up unless a newer version is available (and has not been ignored).
- **Show what's new after an update** *(enabled by default)*: Opens the **What's new** release notes window once on the first launch after updating to a newer version. Requires **Check for updates at launch** to be enabled.

## Automatic vs. manual updates

Whether Hakata updates in place or links you to GitHub depends on how you installed it:

| Distribution | Update behavior | Notes |
| --- | --- | --- |
| **Windows Setup** (`Hakata-win-Setup.exe`) | **Automatic in-place update** | Downloads via Velopack with SHA-256 verification, then restarts to apply. If launched elevated as Administrator, relaunch normally without admin rights to stage/apply updates. |
| **macOS Installer** (`Hakata-osx-arm64-Setup.pkg` / `osx-x64-Setup.pkg`) | **Automatic in-place update** | Downloads and applies updates in place via Velopack. |
| **Linux AppImage** (`Hakata.AppImage`, writable & non-root) | **Automatic in-place update** | Works when the AppImage and its parent directory are writable, `/var/tmp/velopack` is writable, and Hakata is not running as `root`. |
| **Portable `.zip`** (Windows & macOS) or **source builds** | **Link-only check** | Opens the verified HTTPS GitHub release page so you can download and verify the archive manually. |
| **Read-only / root Linux AppImage** | **Link-only check** | Shown when the AppImage sits in a read-only location, is launched as `root`, or `/var/tmp/velopack` is unwritable. Move the AppImage to a writable folder (such as `~/Applications`) to enable automatic updates. |

### Update window actions

When an automatic update is available:

- **Download update**: Downloads the release package and verifies its SHA-256 hash before staging it.
- **Restart now**: Appears once the download is staged. Exits Hakata, applies the update, and relaunches the new version.
- **Discard download**: Removes a staged update before restart if you decide not to apply it.
- **Ignore**: Silences launch notifications for that specific version tag until a newer release is published.
- **Release page**: Opens the GitHub release page in your browser.

### Verifying portable & manual downloads (`SHA256SUMS.txt`)

For **Portable `.zip`** builds and read-only Linux AppImages, always verify the download against `SHA256SUMS.txt` on the GitHub release page before replacing your files:

1. Download both the release file (`.zip` or `.AppImage`) and `SHA256SUMS.txt` from the [GitHub Releases](https://github.com/hakata-project/hakata/releases) page.
2. Compute the SHA-256 checksum of the downloaded file and confirm it matches the entry in `SHA256SUMS.txt`:
   - **Windows (PowerShell):** `Get-FileHash .\Hakata-*-win-x64-portable.zip -Algorithm SHA256`
   - **Linux:** `sha256sum -c SHA256SUMS.txt --ignore-missing`
   - **macOS:** `shasum -a 256 Hakata-*-Portable.zip` (compare the output against `SHA256SUMS.txt`)
3. For portable `.zip` builds, unpack the verified archive over your existing Hakata folder. Your settings, API keys, and history live in your [profile folder](/docs/speech-and-history/profiles) and are preserved.

## Hakata Midnight (beta versions)

**Hakata Midnight** is the beta release channel where new features arrive early before reaching stable releases. Running a Midnight build displays a **MIDNIGHT BETA** badge in **Settings → About**.

### Enabling Hakata Midnight

1. Open **Settings → About**.
2. Turn on **Receive Hakata Midnight (beta versions)**.
3. Confirm the prompt. Hakata reminds you that beta builds may contain bugs, share the same settings and history as the stable version, and shows your data folder path so you can make a backup copy first.

As soon as you confirm, Hakata saves the beta channel preference and checks for the latest Midnight release.

### Returning to the stable version

You can leave the beta channel at any time in **Settings → About**:

1. Turn off **Receive Hakata Midnight (beta versions)**. Any pending downloaded beta update is discarded immediately.
2. Choose one of two paths:
   - **Wait for the next stable release**: Keep using your current version until the next stable build with a higher version number arrives as a standard update.
   - **Return to the stable version**: Click **Return to the stable version** (shown whenever you are on a Midnight build with the beta toggle turned off) to look up the latest older stable release and downgrade immediately.

:::warning[Back up your profile folder before downgrading]
An older stable release does not include Midnight-only features and may be unable to read newer settings fields—in which case it starts with default settings and requires re-entering providers and API keys. **Back up your profile data folder** before clicking **Return to the stable version** (see [Profiles](/docs/speech-and-history/profiles) for folder locations).
:::
