---
title: Wayland & macOS Setup
sidebar_position: 3
description: Configure Quick Translate on Linux Wayland (KDE Plasma 6, GNOME 49/50, and other compositors) and macOS Accessibility permissions.
---

# Wayland & macOS Setup

Unlike Windows and Linux X11—where applications can freely read global pointer coordinates, monitor clipboard changes, and inject keystrokes—**native Linux Wayland** and **macOS** isolate windows and restrict cross-app input for security. Hakata adapts cleanly to each environment using native portals, lightweight desktop bridges, and explicit OS permissions.

---

## Linux Wayland

Hakata runs natively on Wayland and detects your compositor's capabilities automatically:

- **Global hotkeys** use the XDG Desktop Portal (`org.freedesktop.portal.GlobalShortcuts`).
- **Double `Ctrl+C` and selection capture** use the Wayland `data-control` protocol where supported by the compositor.
- **Auto-paste** uses either the GNOME Shell extension or `org.freedesktop.portal.RemoteDesktop`.

:::info[Context hotkey default on Wayland]
On native Wayland sessions, the **Context hotkey** starts **Off** (empty) by default because Wayland portals prompt the user whenever a new global shortcut is registered. Open **Settings → Quick Translate** and click **Record** on **Context shortcut** when you are ready to bind it.
:::

### KDE Plasma 6

On **KDE Plasma 6** (Wayland), core triggers work out of the box and Hakata ships a built-in **KWin script** (`integrations/kwin-script/`) to handle window behaviors that Wayland does not expose to regular apps:

- **Global hotkeys & double `Ctrl+C`:** Supported natively via `org.freedesktop.portal.GlobalShortcuts` and Wayland `data-control`.
- **Popup placement, pinning & focus tracking:** Hakata's KWin bridge positions the Quick Translate popup near your mouse cursor, applies **keep above** (`pin`), and tracks the originating active window so auto-paste only types into the window where you triggered Quick Translate.
- **Auto-paste via RemoteDesktop portal:** Auto-paste uses `org.freedesktop.portal.RemoteDesktop` (`persist_mode = 2`). The **first time** you paste into another app on Plasma, KDE displays a one-time permission dialog; once granted, Hakata stores the `remote-desktop.token` in your profile folder and subsequent pastes run silently. Hakata sends the physical keycode for `V`, so `Ctrl+V` works even when a non-Latin keyboard layout (such as Russian or Japanese) is active.
- **First-pin fullscreen rule (Plasma 6.1+):** KWin normally keeps "always on top" windows underneath active fullscreen apps. On Plasma 6.1 and later, the first time you **pin** the Quick Translate popup, Hakata uses `kwriteconfig6` to add a window rule (`hakata-quick-translate` in `~/.config/kwinrulesrc`) titled **"Hakata: Quick Translate above fullscreen windows"** so both the pinned popup and the status toast remain visible above fullscreen windows. You can review or delete this rule anytime in KDE **System Settings → Window Rules**.

:::tip[Portal registration on KDE]
If your desktop environment requires a `.desktop` entry for `org.freedesktop.portal.GlobalShortcuts`, open **Settings → Quick Translate** and click **Install integration** under **Wayland desktop integration**.
:::

### GNOME 49 and 50

GNOME's compositor (**Mutter**) does not implement `wlr-layer-shell` or `data-control`, so without a companion extension Mutter blocks apps from reading selections in the background, positioning popups at the pointer, keeping popups on top, or pasting into other apps.

Hakata bundles the **Hakata Shell Bridge** GNOME extension (`hakata-shell-bridge@regularentropy.github.io`, supporting **GNOME Shell 49 and 50**):

1. Open **Settings → Quick Translate**.
2. In the **Wayland desktop integration** row, click **Install integration**.
   - This installs `hakata.desktop` and the app icon under `~/.local/share/applications/` and `~/.local/share/icons/`, copies the bundled extension to `~/.local/share/gnome-shell/extensions/hakata-shell-bridge@regularentropy.github.io`, and enables it.
3. **Log out of your GNOME session and log back in.** GNOME Shell only scans for newly installed extensions at login.

Once enabled, the extension provides:
- Popup placement next to the cursor (and keeping it positioned as its height grows).
- Keeping the pinned popup and status toast above other windows.
- Background selection capture and double `Ctrl+C` monitoring (respecting password-manager `x-kde-passwordManagerHint` secret hints).
- Targeted auto-paste (`Ctrl+V` using the physical `V` key when a non-Latin layout is active) into the exact window you triggered from.

Hakata automatically refreshes its managed copy of the extension on startup after app updates (unless you replaced it with a symlink for development). To uninstall both the desktop entry and the extension, click **Remove** in **Settings → Quick Translate**.

:::note[Security trade-off of the GNOME extension]
The extension exposes a minimal D-Bus service (`io.github.regularentropy.Hakata.Shell`) on your user session bus. Window-management methods can only affect Hakata's own windows, while selection-reading and `Ctrl+V` paste calls are accessible to other local processes running as your user. If you do not use Quick Translate on GNOME Wayland, leave the integration uninstalled or disabled.
:::

### Other Wayland compositors & desktop integration

- **Compositors with `data-control` (such as wlroots-based compositors):** Double `Ctrl+C` and selection capture work through `data-control`, and auto-paste uses `org.freedesktop.portal.RemoteDesktop` when available.
- **Compositors without `org.freedesktop.portal.GlobalShortcuts`:** Settings → Quick Translate displays a notice when the Global Shortcuts portal is unavailable. Bind a shortcut in your compositor or window manager configuration directly to:

  ```sh
  hakata --quick-translate
  ```

  Running `hakata --quick-translate` (or the full path to your AppImage, e.g. `/path/to/Hakata.AppImage --quick-translate`, if `hakata` is not on `PATH`) signals the already-running Hakata instance for your active profile (with zero startup delay) to capture text and open Quick Translate.
- **Desktop integration status:** Under **Settings → Quick Translate**, Hakata shows whether `hakata.desktop` is **Not installed**, **Installed** (managed by Hakata and auto-refreshed if you move the AppImage), or **External** (an existing unmanaged `.desktop` file that Hakata will not overwrite or remove).

---

## macOS Permissions

On macOS, Quick Translate's **global hotkeys** (`Ctrl+Option+T` and `Ctrl+Option+J` by default) and **Double `Cmd+C`** (`40–800 ms`) work immediately without extra permissions—Hakata registers global hotkeys through macOS Carbon (`RegisterEventHotKey`) and monitors pasteboard change counts directly.

However, macOS **Accessibility** permission is required if you want Hakata to interact with other applications automatically:

| Capability | Without Accessibility | With Accessibility Granted |
| --- | --- | --- |
| **Global hotkey & Double `Cmd+C`** | Works | Works |
| **Automatic selection capture on hotkey** | Opens popup empty (paste or type manually, or use Double `Cmd+C`) | Automatically copies and captures your selection without leaving the app (restoring your prior clipboard afterward) |
| **Paste into `<App>` / headless auto-paste** | Falls back to **clipboard copy** (`Translated & copied (enable Accessibility to auto-paste)`) | Types `Cmd+V` into the originating app automatically |

### How to grant Accessibility permission

You can grant Accessibility during Step 3 of the onboarding wizard or anytime later in Settings:

1. Open **Settings → Quick Translate**.
2. At the top under **macOS permissions → Accessibility**, check the current status badge (**Not requested**, **Denied**, **Restricted**, or **Granted**).
3. Click **Request access** (or **Open System Settings** to jump straight to **System Settings → Privacy & Security → Accessibility**).
4. Enable **Hakata** in the macOS Accessibility list.
5. Return to Hakata—Settings refreshes permissions automatically when the window re-activates, or you can click **Refresh** in the **macOS permissions** header.

:::note[Voice dictation permission]
Microphone access for voice dictation is configured separately in **Settings → Speech** (and requires running the packaged `Hakata.app` bundle rather than an unpackaged binary). See [Speech & Dictation](/docs/speech-and-history/speech-and-dictation).
:::
