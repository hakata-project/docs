---
title: 安装指南
sidebar_position: 1
description: 在 Windows、Linux 和 macOS 上安装 Hakata 需要什么、怎么装。
---

# 安装指南

请从 [GitHub Releases](https://github.com/hakata-project/hakata/releases/latest) 下载 Hakata。这是唯一的官方来源：`winget`、`scoop` 和 Homebrew 上没有官方软件包。不需要安装 .NET。

要翻译内容，还需要一个[提供商](/docs/getting-started/providers)：可以是 OpenAI、OpenRouter、Gemini、DeepSeek 这样的云端 API，也可以是 Ollama 或 LM Studio 这样的本地服务。

## 系统要求

| 平台 | 版本 | 架构 | 说明 |
| --- | --- | --- | --- |
| Windows | Windows 10 或更高 | `x64` | 音频和全局热键无需额外设置 |
| Linux | 较新的发行版 | `x64` | X11 或 Wayland。语音功能需要 `libasound2` 和 `libsndfile1` |
| macOS | macOS 15 或更高 | Apple Silicon（`arm64`）或 Intel（`x64`） | 需要在“隐私与安全性”中允许一次 |

## Windows

1. 下载下面任意一个文件：
   - `Hakata-win-Setup.exe`（推荐）。它把 Hakata 装到你的用户目录，不需要管理员权限，并且能自动更新。
   - `Hakata-<version>-win-x64-portable.zip`。便携版。设置和历史记录仍按配置文件保存在默认位置，除非用 `HAKATA_HOME` 改到别处。
2. 运行安装程序，或解压压缩包后启动 `hakata.exe`。

:::tip[更新便携版]
便携版会检查新版本，但不能自己安装。它会打开发布页面。请用 `SHA256SUMS.txt` 校验新的压缩包，再解压覆盖现有文件夹。见[更新](/docs/security-and-updates/updates-and-midnight)。
:::

## Linux

1. 下载 `Hakata.AppImage`。
2. 加上可执行权限后运行：

   ```bash
   chmod +x Hakata.AppImage
   ./Hakata.AppImage
   ```

### 语音功能需要的软件包

听写和朗读需要两个系统库。声音经 ALSA 送到 PulseAudio 或 PipeWire，压缩格式由 `libsndfile` 解码。

Debian、Ubuntu、Linux Mint：

```bash
sudo apt update && sudo apt install -y libasound2 libsndfile1
```

Fedora 和 RHEL 系发行版：

```bash
sudo dnf install alsa-lib libsndfile
```

Arch Linux：

```bash
sudo pacman -S alsa-lib libsndfile
```

### AppImage 更新

如果 AppImage 放在你有写权限的文件夹里（例如 `~/Applications/Hakata.AppImage`），并且不是以 `root` 身份运行，它可以自动更新。否则 Hakata 只会提示有新版本，并给出 GitHub Releases 的链接。

### X11 和 Wayland

- X11（Linux Mint Cinnamon、普通 Xorg 桌面）：`Ctrl+Alt+T`、`Ctrl+Alt+J` 和双击 `Ctrl+C` 直接可用。
- Wayland 上的 KDE Plasma 6：全局热键、双击 `Ctrl+C`、自动粘贴、光标旁弹窗和固定窗口都可用。首次固定弹窗时，Hakata 会添加一条 KWin 窗口规则（`~/.config/kwinrulesrc` 中的 `hakata-quick-translate`），让弹窗保持在全屏窗口之上。
- Wayland 上的 GNOME 49 和 50：打开 **设置 → 快速翻译**（或配置向导第 3 步），点击 **安装桌面集成**，然后注销再重新登录。这会安装 GNOME Shell 扩展 `hakata-shell-bridge@regularentropy.github.io` 和 `hakata.desktop`。
- 其他 Wayland 合成器：如果你的合成器没有 Global Shortcuts 门户或 `data-control`，请在合成器里添加一个运行 `hakata --quick-translate` 的快捷键。如果 `hakata` 不在 `PATH` 中，请写完整路径，例如 `/path/to/Hakata.AppImage --quick-translate`。

更多细节见 [Wayland 与 macOS](/docs/quick-translate/wayland-and-macos)。

## macOS

1. 下载适合你这台 Mac 的安装包：
   - Apple Silicon：`Hakata-osx-arm64-Setup.pkg` 或 `Hakata-osx-arm64-Portable.zip`
   - Intel：`Hakata-osx-x64-Setup.pkg` 或 `Hakata-osx-x64-Portable.zip`
2. 运行 `.pkg` 安装包，或者解压 `.zip` 后把 `Hakata.app` 移到**应用程序**文件夹。

### 首次启动

macOS 版本使用临时签名（ad-hoc），没有经过 Apple 公证，所以 Gatekeeper 可能拒绝打开应用：

1. 先尝试打开一次 Hakata。
2. 进入 **系统设置 → 隐私与安全性**，滚动到“安全性”部分，点击 Hakata 提示旁边的 **仍要打开**。

### 权限

声音功能开箱即用。有两项可选权限：

- 辅助功能：让快速翻译能读取选中的文本，并把译文粘贴到其他应用里。没有它时，译文会复制到剪贴板。
- 麦克风：听写需要。只有运行打包好的 `.app` 时，macOS 才会请求这项权限。

这两项权限可以在[配置向导](/docs/getting-started/first-run-setup)第 3 步授予，也可以之后在 **设置 → 快速翻译** 和 **设置 → 语音** 中授予。
