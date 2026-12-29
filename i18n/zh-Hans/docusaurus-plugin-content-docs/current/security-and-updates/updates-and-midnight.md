---
title: 更新与 Hakata Midnight
sidebar_position: 3
description: 各种安装方式如何更新、如何校验下载的文件，以及 Midnight 测试版。
---

# 更新与 Hakata Midnight

## 设置 → 关于

- **检查更新** 立即检查。如果有新版本，会打开 **发现新版本** 窗口，**设置** 按钮上出现更新标记。
- **启动时检查更新**（默认开启）。只有存在你没有忽略过的新版本时才会提示。
- **更新后显示新功能**（默认开启）显示一次发行说明。需要上一项也开启。

## 哪些能自动更新

| 安装方式 | 更新方式 |
| --- | --- |
| Windows 安装版（`Hakata-win-Setup.exe`） | 自动。如果你是以管理员身份运行的 Hakata，请先用普通方式重新启动 |
| macOS 安装版（`Hakata-osx-arm64-Setup.pkg`、`osx-x64-Setup.pkg`） | 自动 |
| Linux AppImage | 当文件、所在文件夹和 `/var/tmp/velopack` 可写，且不以 `root` 运行时自动更新。否则只给出链接。把它移到 `~/Applications` 这样的文件夹即可解决 |
| 便携版 `.zip` 或自己构建的版本 | 给出 GitHub 发布页面的链接 |

在更新窗口中：

- **下载更新** 下载并校验 SHA-256。
- **立即重启** 安装更新。
- **丢弃下载** 删除已下载的更新。
- **忽略** 不再提醒这个版本。
- **发布页面** 打开 GitHub。

## 校验手动下载的文件

便携版和只读位置的 AppImage，替换任何文件之前请先校验。

1. 从 [GitHub Releases](https://github.com/hakata-project/hakata/releases) 下载程序文件和 `SHA256SUMS.txt`。
2. 计算校验和，与 `SHA256SUMS.txt` 中对应的那一行比较。

Windows (PowerShell)：

```powershell
Get-FileHash .\Hakata-*-win-x64-portable.zip -Algorithm SHA256
```

Linux：

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
```

macOS：

```bash
shasum -a 256 Hakata-*-Portable.zip
```

3. 把便携版 `.zip` 解压覆盖到 Hakata 文件夹。设置和历史记录在[配置文件文件夹](/docs/speech-and-history/profiles)中，不受影响。

## Hakata Midnight

Midnight 是测试版通道，新功能先在这里发布。Midnight 版本在 **设置 → 关于** 中显示 **MIDNIGHT BETA**。

要加入，在那里开启 **接收 Hakata Midnight（测试版）** 并确认。测试版与稳定版共用设置和历史记录，并且可能有缺陷。确认窗口会显示你的数据在哪里，方便你先备份。之后 Hakata 会检查最新的 Midnight 版本。

要退出，关掉这个开关。已下载的测试版更新会被丢弃。之后可以等版本号更高的下一个稳定版发布，也可以点 **返回稳定版**，马上安装版本较旧的最新稳定版。

:::warning[回退前先备份]
旧版本可能读不懂较新的设置。这时它会用默认设置启动，你需要重新添加提供商和密钥。请先复制你的[配置文件文件夹](/docs/speech-and-history/profiles)。
:::
