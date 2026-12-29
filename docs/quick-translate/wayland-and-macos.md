---
title: Wayland & macOS Setup
sidebar_position: 3
description: Extra setup for Quick Translate on Linux Wayland and macOS.
---

# Wayland & macOS setup

On Windows and Linux X11, Quick Translate works without any setup. Wayland and macOS don't let applications read from or type into each other freely, so some features need permissions or an extra component.

## Linux Wayland

Hakata runs natively on Wayland and checks what your compositor supports. Global hotkeys go through `org.freedesktop.portal.GlobalShortcuts`, double `Ctrl+C` and reading the selection through `data-control`, and auto-paste through the GNOME extension or `org.freedesktop.portal.RemoteDesktop`.

:::info[Context hotkey]
It is off by default on Wayland. To turn it on, open **Settings → Quick Translate** and click **Record** next to **Context shortcut**.
:::

### KDE Plasma 6

Hotkeys and double `Ctrl+C` work right away. A bundled KWin script places the popup near the cursor, keeps it on top when pinned and remembers which window you came from, so auto-paste only types into that window.

The first time Hakata pastes into another application, KDE asks for permission. After that it doesn't ask again (the token is saved as `remote-desktop.token` in the profile folder). Pasting works with a non-Latin keyboard layout too.

By default KWin keeps even "always on top" windows under fullscreen apps. On Plasma 6.1 and later, the first time you pin the popup, Hakata adds the window rule **Hakata: Quick Translate above fullscreen windows** (`hakata-quick-translate` in `~/.config/kwinrulesrc`). You can delete it in **System Settings → Window Rules**.

:::tip[Global shortcuts don't register]
If your desktop requires a `.desktop` file for global shortcuts, click **Install integration** under **Wayland desktop integration** in **Settings → Quick Translate**.
:::

### GNOME 49 and 50

GNOME on Wayland won't let an application read the selection in the background, place a popup at the cursor, keep it on top or paste into other windows. Hakata includes a GNOME Shell extension, `hakata-shell-bridge@regularentropy.github.io`, that does these things.

1. Open **Settings → Quick Translate**.
2. In the **Wayland desktop integration** row, click **Install integration**.
3. Log out and log back in. GNOME only notices new extensions at login.

The button installs `hakata.desktop` and the icon into `~/.local/share/applications/` and `~/.local/share/icons/`, copies the extension into `~/.local/share/gnome-shell/extensions/` and enables it.

With the extension, the popup appears near the cursor, a pinned popup and the toast stay on top, double `Ctrl+C` works (text that a password manager marks as secret is skipped), and auto-paste goes into the window you came from.

Hakata updates the extension when the app is updated, unless you replaced it with a symlink. **Remove** in the same settings row uninstalls the extension and the `.desktop` file.

:::warning[What the extension exposes]
It runs a D-Bus service, `io.github.regularentropy.Hakata.Shell`, on your session bus. Its window methods only affect Hakata's own windows, but any program running as your user can call it to read the selection or send `Ctrl+V`. If you don't use Quick Translate on GNOME, don't install it.
:::

### Other compositors

If the compositor supports `data-control` (wlroots-based ones, for example), double `Ctrl+C` and reading the selection work. Auto-paste needs `org.freedesktop.portal.RemoteDesktop`.

If there is no global shortcuts portal, **Settings → Quick Translate** says so. Add a shortcut in your compositor that runs:

```sh
hakata --quick-translate
```

If `hakata` is not on your `PATH`, use the full path, for example `/path/to/Hakata.AppImage --quick-translate`. The command passes the request to the Hakata that is already running, so there is no startup delay.

### Desktop file status

**Settings → Quick Translate** shows the state of `hakata.desktop`:

- **Not installed**
- **Installed:** created by Hakata and updated if you move the AppImage
- **External:** someone else's file, which Hakata won't overwrite or delete

## macOS

The global hotkeys and double `Cmd+C` (`40–800 ms`) need no permissions. To grab the selection and paste into other apps, Hakata needs Accessibility.

| Action | Without Accessibility | With Accessibility |
| --- | --- | --- |
| Global hotkey and double `Cmd+C` | Work | Work |
| Grabbing the selection on the hotkey | The popup opens empty. Paste or type the text, or use double `Cmd+C` | The selection is copied for you, then the clipboard is restored |
| Pasting the translation | Copied to the clipboard, with `Translated & copied (enable Accessibility to auto-paste)` | Pasted into the app |

To grant it (this is also offered in step 3 of the setup wizard):

1. Open **Settings → Quick Translate**.
2. Under **macOS permissions → Accessibility**, check the status: **Not requested**, **Denied**, **Restricted** or **Granted**.
3. Click **Request access**, or **Open System Settings** to go to **Privacy & Security → Accessibility**.
4. Turn Hakata on in the list.
5. Go back to Hakata. The status updates by itself, or click **Refresh**.

Microphone access for dictation is separate and is set up in **Settings → Speech**. It only works with the packaged `Hakata.app`. See [Speech & Dictation](/docs/speech-and-history/speech-and-dictation).
