---
title: 安装指南
sidebar_position: 1
description: Hakata 在 Windows、Linux（AppImage、X11、Wayland）和 macOS 上的系统要求与安装说明。
---

# 安装指南

Hakata 为 **Windows**、**Linux** 和 **macOS** 提供自包含的桌面端构建版本。所有预构建安装包均无需您单独安装 .NET 运行时。

:::info[官方分发渠道]
预构建版本仅在 [GitHub Releases](https://github.com/hakata-project/hakata/releases/latest) 发布。Hakata 目前**不**维护官方的 `winget`、`scoop` 或 Homebrew 软件源。
:::

## 系统要求

| 平台 | 操作系统要求 | 架构 | 音频与桌面说明 |
| --- | --- | --- | --- |
| **Windows** | Windows 10 或更高版本 | `x64` | 开箱即用，支持原生 Windows 音频和全局热键 |
| **Linux** | 现代 Linux 发行版 | `x64` | 支持 X11 与原生 Wayland；语音功能需要 `libasound2` 和 `libsndfile1` |
| **macOS** | macOS 15 或更高版本 | Apple Silicon (`arm64`) 与 Intel (`x64`) | 原生 CoreAudio；临时签名（ad-hoc）构建在首次启动时需要在“隐私与安全性”中一次性批准 |

您还需要至少一个 **OpenAI 兼容的 `/chat/completions` 端点**——可以是云端 API（如 OpenAI、OpenRouter、Gemini 或 DeepSeek），也可以是本地服务（如 Ollama 或 LM Studio）。支持的预设和 URL 规则请参见[提供商](/docs/getting-started/providers)。

---

## Windows

1. 从[最新发布页面](https://github.com/hakata-project/hakata/releases/latest)下载以下任一 Windows 安装包：
   - **`Hakata-win-Setup.exe`** *（推荐）* — 基于 Velopack 的安装程序，可将 Hakata 安装到您的用户目录并支持**自动就地更新**，无需管理员权限。
   - **`Hakata-<version>-win-x64-portable.zip`** — 便携版压缩包，内含 `.portable` 标记文件且不含 `Update.exe`。除非通过 `HAKATA_HOME` 重定向，否则设置和历史记录仍按配置文件保存在标准位置。
2. 运行 `Hakata-win-Setup.exe`（或解压便携版 `.zip` 后启动 `hakata.exe`）。

:::tip[便携版更新行为]
便携版默认仍会检查新版本，但无法就地自我更新。发现更新时，Hakata 会打开版本发布页面，提示您先对照 `SHA256SUMS.txt` 校验新压缩包，再解压覆盖现有文件夹。详情请参见[更新与 Hakata Midnight](/docs/security-and-updates/updates-and-midnight)。
:::

---

## Linux

Hakata 为 `x64` 架构的 Linux 提供自包含的 **AppImage**（`Hakata.AppImage`），同时支持 **X11** 与**原生 Wayland**。

1. 从[最新发布页面](https://github.com/hakata-project/hakata/releases/latest)下载 `Hakata.AppImage`。
2. 赋予可执行权限并启动：

   ```bash
   chmod +x Hakata.AppImage
   ./Hakata.AppImage
   ```

### 语音依赖（`libasound2` 与 `libsndfile1`）

在 Linux 上使用语音听写与朗读播放时，Hakata 会通过 ALSA 将音频路由到 PulseAudio 或 PipeWire，并使用 `libsndfile` 解码压缩音频格式。请确保已安装以下两个系统软件包：

- **Debian / Ubuntu / Linux Mint：**
  ```bash
  sudo apt update && sudo apt install -y libasound2 libsndfile1
  ```
- **Fedora / 基于 RHEL 的发行版：**
  ```bash
  sudo dnf install alsa-lib libsndfile
  ```
- **Arch Linux：**
  ```bash
  sudo pacman -S alsa-lib libsndfile
  ```

### AppImage 自动更新

满足以下条件时，`Hakata.AppImage` 支持自动就地更新：

- AppImage 存放在归当前用户所有的**可写目录**中（例如 `~/Applications/Hakata.AppImage`）。
- 您**未**以 `root` 身份运行 Hakata。

若 AppImage 位于只读目录或以 `root` 身份启动，Hakata 会回退为仅提供指向 GitHub Releases 页面的更新通知。

### X11 与 Wayland 说明

- **X11 会话**（如 Linux Mint Cinnamon 或标准 Xorg 桌面）：全局热键（`Ctrl+Alt+T`、`Ctrl+Alt+J`）与双击 `Ctrl+C` 可直接使用。
- **KDE Plasma 6（Wayland）：** 全局热键（通过 `org.freedesktop.portal.GlobalShortcuts`）、双击 `Ctrl+C`、自动粘贴（`org.freedesktop.portal.RemoteDesktop`）、指针旁弹窗定位及固定窗口功能均可开箱即用。首次固定弹窗时，系统会在 `~/.config/kwinrulesrc` 中写入一条 KWin 窗口规则（`hakata-quick-translate`），使弹窗保持在全屏窗口之上。
- **GNOME 49 与 50（Wayland）：** 打开 **设置 → 快速翻译**（或配置向导第 3 步），点击 **安装桌面集成**，然后**注销并重新登录**。此操作会安装内置的 GNOME Shell 桥接扩展（`hakata-shell-bridge@regularentropy.github.io`）和 `hakata.desktop`。
- **其他 Wayland 合成器：** 如果您的合成器未提供 Global Shortcuts 门户或剪贴板 `data-control` 协议，请直接在合成器中将快捷键绑定到 `hakata --quick-translate`（若 `hakata` 不在 `PATH` 中，请使用 AppImage 的完整路径，例如 `/path/to/Hakata.AppImage --quick-translate`）。

有关平台专属行为、权限与故障排查的完整说明，请阅读 [Wayland 与 macOS 配置](/docs/quick-translate/wayland-and-macos)。

---

## macOS

macOS 预构建版本支持 **macOS 15 或更高版本**，提供 **Apple Silicon**（`osx-arm64`）与 **Intel**（`osx-x64`）两种架构。

1. 从[最新发布页面](https://github.com/hakata-project/hakata/releases/latest)下载适用于您 Mac 的安装包：
   - **Apple Silicon：** `Hakata-osx-arm64-Setup.pkg`（或 `Hakata-osx-arm64-Portable.zip`）
   - **Intel：** `Hakata-osx-x64-Setup.pkg`（或 `Hakata-osx-x64-Portable.zip`）
2. 运行 `.pkg` 安装包（或解压 `-Portable.zip` 压缩包并将 `Hakata.app` 移至**应用程序**文件夹）。

### 首次启动与临时签名

Hakata 的 macOS 发布二进制文件采用**临时签名（ad-hoc signed）**，未使用 Apple Developer ID 证书公证。首次启动时，macOS Gatekeeper 可能会阻止直接打开应用：

1. 尝试打开一次 `Hakata`。
2. 打开 **系统设置 → 隐私与安全性**，向下滚动至“安全性”部分，点击 Hakata 提示旁的 **仍要打开**。

### 音频与可选 macOS 权限

- **音频：** Hakata 原生使用 macOS **CoreAudio**，无需额外安装音频组件。
- **辅助功能（可选）：** 仅当您希望快速翻译自动获取选中文本并将译文直接粘贴到其他应用时才需要开启。未授予**辅助功能**权限时，Hakata 会将译文复制到剪贴板。
- **麦克风（可选）：** 用于从原文工具栏进行语音听写。仅在运行打包后的 `.app` 应用包（其 `Info.plist` 中包含 `NSMicrophoneUsageDescription`）时，macOS 才会弹出系统麦克风权限请求。

您可以在[首次配置](/docs/getting-started/first-run-setup)向导第 3 步检查或授予这两项权限，也可以稍后在 **设置 → 快速翻译** 和 **设置 → 语音** 中配置。

---

## 下一步

- 通过[首次配置](/docs/getting-started/first-run-setup)完成引导式初始化。
- 在[提供商](/docs/getting-started/providers)中了解内置预设、URL 推导规则及本地/云端安全策略。
- 希望自行编译 Hakata？请查看[从源码构建](/docs/getting-started/building-from-source)。
