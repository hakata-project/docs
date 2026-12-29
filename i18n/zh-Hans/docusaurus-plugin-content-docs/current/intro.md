---
title: 欢迎与概览
sidebar_position: 1
description: Hakata 是什么、能做什么、在哪些系统上运行。
---

# 欢迎使用 Hakata

Hakata 是一款用于 Windows、Linux 和 macOS 的桌面文本翻译工具。它没有自己的翻译引擎，需要你通过 OpenAI 兼容的 `/chat/completions` API 接入模型：可以是你已经在付费的云服务，也可以是运行在自己电脑上的模型。

先看[安装指南](/docs/getting-started/installation)，再完成[首次配置](/docs/getting-started/first-run-setup)。

## 主窗口

输入或粘贴文本，选择语言（共 155 种，支持自动检测），然后翻译。也可以把最大 1 MB 的纯文本文件拖到原文框里。长文本会分段翻译。

质量档位有基础、标准、最佳三个，每个可以使用不同的提供商和模型。正式度、风格、说话人性别、语境和术语表决定文本怎么翻，一组选项可以存为预设。

有了译文之后，可以要最多五个备选译文，点带下划线的短语查看其他说法，手动修改结果，或者回译一遍核对意思。见[主工作区](/docs/translation/main-workspace)。

## 快速翻译

在任意应用中选中文本，按 `Ctrl+Alt+T`（macOS 上为 `Ctrl+Option+T`），或者复制两次。根据你的设置，Hakata 会在光标附近的小窗口里显示译文，或者直接用译文覆盖所选内容。

`Ctrl+Alt+J`（macOS 上为 `Ctrl+Option+J`）则把选中内容作为上下文。选中你要回复的消息，你的回复会以相称的语气译成合适的语言。见[快速翻译](/docs/quick-translate/overview-and-triggers)。

## 语音

设置好语音端点后，可以用听写输入原文、听译文朗读，并把它存为音频文件。见[语音听写与朗读](/docs/speech-and-history/speech-and-dictation)。

## 隐私

你的文本会发给你设置的提供商。除此之外，Hakata 只连接 GitHub，用于检查更新和加载发行说明。两者都可以在 **设置 → 关于** 中关闭。

发送文本之前，[SecretGuard](/docs/security-and-updates/secret-guard) 会查找 API 密钥、令牌、私钥、密码等内容。找到了就停下来问你怎么处理。

设置、API 密钥、历史记录和缓存的音频都[加密保存在磁盘上](/docs/security-and-updates/encryption-and-privacy)。Hakata 也[拒绝把 API 密钥](/docs/getting-started/providers#api-密钥与-https)通过明文 `http://` 发送，或发往局域网地址。

## 配置文件与费用

每个[配置文件](/docs/speech-and-history/profiles)有自己的设置、密钥、术语表、预设和历史记录。Hakata 最多保存 200 条历史记录，并统计每次翻译的 [token 和费用](/docs/speech-and-history/history-and-costs)。

## 支持的平台

| 平台 | 要求 | 下载 | 说明 |
| --- | --- | --- | --- |
| Windows | Windows 10 或更高，`x64` | `Hakata-win-Setup.exe` 或便携版 `.zip` | 安装版自动更新，不需要管理员权限 |
| Linux | `x64`，X11 或 Wayland | `Hakata.AppImage` | 语音功能需要 `libasound2` 和 `libsndfile1`。Wayland 上支持 KDE Plasma 6 和 GNOME 49/50 |
| macOS | macOS 15 或更高，Apple Silicon 或 Intel | `.pkg` 或 `-Portable.zip` | 首次启动时可能需要在“隐私与安全性”中允许该应用 |

这些版本都不需要安装 .NET。你也可以[从源码构建](/docs/getting-started/building-from-source)。源代码采用 AGPL-3.0-or-later 许可证，项目网站是 [gethakata.com](https://gethakata.com)。
