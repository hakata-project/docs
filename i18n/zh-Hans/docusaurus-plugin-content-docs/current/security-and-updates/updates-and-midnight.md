---
title: 更新与 Hakata Midnight
sidebar_position: 3
description: 了解自动就地更新、配合 SHA256SUMS.txt 校验的便携版更新检查以及 Hakata Midnight 测试版通道的工作方式。
---

# 更新与 Hakata Midnight

Hakata 可自动检查新版本，并在受支持的安装方式上直接下载并就地应用更新，无需手动重新安装。

## 更新设置

打开 **设置 → 关于** 管理更新选项：

- **检查更新：** 立即向发布源查询并与当前运行版本对比。若发现新版本，会打开 **发现新版本** 窗口，且主窗口顶部栏的 **设置** 按钮会显示更新指示图标。
- **启动时检查更新** *（默认开启）*：在 Hakata 启动时静默检查是否有新版本。除非确实存在更新的版本（且未被忽略），否则不会弹出任何打扰提示。
- **更新后显示新功能** *（默认开启）*：升级到新版本后的首次启动时打开一次 **更新内容** 发行说明窗口。需要同时开启 **启动时检查更新**。

## 自动更新与手动更新

Hakata 是就地更新还是仅提供 GitHub 链接，取决于您的安装方式：

| 分发版本 | 更新行为 | 说明 |
| --- | --- | --- |
| **Windows 安装版**（`Hakata-win-Setup.exe`） | **自动就地更新** | 通过 Velopack 下载并进行 SHA-256 校验，随后重启应用更新。若当前以管理员身份提权运行，请改用普通权限重新启动以暂存并应用更新。 |
| **macOS 安装版**（`Hakata-osx-arm64-Setup.pkg` / `osx-x64-Setup.pkg`） | **自动就地更新** | 通过 Velopack 下载并就地应用更新。 |
| **Linux AppImage**（`Hakata.AppImage`，可写且非 root） | **自动就地更新** | 当 AppImage 及其所在目录可写、`/var/tmp/velopack` 可写且未以 `root` 身份运行时生效。 |
| **便携版 `.zip`**（Windows 与 macOS）或 **源码构建** | **仅提供链接检查** | 打开经过验证的 HTTPS GitHub 发布页面，方便您手动下载并校验压缩包。 |
| **只读或 root 运行的 Linux AppImage** | **仅提供链接检查** | 当 AppImage 位于只读目录、以 `root` 身份运行或 `/var/tmp/velopack` 不可写时显示。将 AppImage 移至可写文件夹（如 `~/Applications`）即可启用自动更新。 |

### 更新窗口操作

当有可用的自动更新时：

- **下载更新：** 下载发布包并在暂存前校验其 SHA-256 哈希值。
- **立即重启：** 下载暂存完成后显示。退出 Hakata、应用更新并重新启动新版本。
- **丢弃下载：** 若决定暂不应用，可在重启前删除已暂存的更新包。
- **忽略：** 静默忽略该特定版本标签的启动通知，直到有更新的版本发布。
- **发布页面：** 在浏览器中打开 GitHub 发布页面。

### 校验便携版与手动下载包（`SHA256SUMS.txt`）

对于**便携版 `.zip`** 构建和只读 Linux AppImage，在覆盖旧文件前请务必先对照 GitHub 发布页面上的 `SHA256SUMS.txt` 进行校验：

1. 从 [GitHub Releases](https://github.com/hakata-project/hakata/releases) 页面同时下载发布文件（`.zip` 或 `.AppImage`）和 `SHA256SUMS.txt`。
2. 计算已下载文件的 SHA-256 校验和，并确认其与 `SHA256SUMS.txt` 中的条目一致：
   - **Windows (PowerShell)：** `Get-FileHash .\Hakata-*-win-x64-portable.zip -Algorithm SHA256`
   - **Linux：** `sha256sum -c SHA256SUMS.txt --ignore-missing`
   - **macOS：** `shasum -a 256 Hakata-*-Portable.zip`（将输出与 `SHA256SUMS.txt` 对比）
3. 对于便携版 `.zip` 构建，将校验通过的压缩包解压覆盖到现有 Hakata 文件夹即可。您的设置、API 密钥和历史记录保存在[配置文件文件夹](/docs/speech-and-history/profiles)中，不会丢失。

## Hakata Midnight（测试版）

**Hakata Midnight** 是提前体验新功能的测试版发布通道，新特性会在进入稳定版之前率先在此发布。运行 Midnight 构建时，**设置 → 关于** 会显示 **MIDNIGHT BETA** 徽章。

### 启用 Hakata Midnight

1. 打开 **设置 → 关于**。
2. 开启 **接收 Hakata Midnight（测试版）**。
3. 确认提示框。Hakata 会提醒您测试版可能存在问题，并与稳定版共用同一份设置和历史记录，同时显示您的数据文件夹路径，方便您先备份。

确认后，Hakata 会立即保存测试版通道偏好并检查最新的 Midnight 版本。

### 返回稳定版

您随时可以在 **设置 → 关于** 中退出测试版通道：

1. 关闭 **接收 Hakata Midnight（测试版）**。任何已下载待应用的测试版更新都会立即丢弃。
2. 随后有两条路径可选：
   - **等待下一个稳定版发布：** 继续使用当前版本，直到版本号更高的下一个稳定版作为常规更新推送。
   - **返回稳定版：** 点击 **返回稳定版**（当您处于 Midnight 构建且已关闭测试版开关时显示），系统会查找最新的更早稳定版本并立即回退。

:::warning[回退版本前请备份配置文件文件夹]
较早的稳定版本不包含仅在 Midnight 中提供的新特性，可能无法读取新增的设置字段——在这种情况下，它将以默认设置启动，需要您重新输入提供商和 API 密钥。点击 **返回稳定版** 之前，**请先备份您的配置文件数据文件夹**（路径位置见[配置文件与工作区](/docs/speech-and-history/profiles)）。
:::
