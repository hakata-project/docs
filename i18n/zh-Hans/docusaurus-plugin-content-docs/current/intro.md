---
title: 欢迎与概览
sidebar_position: 1
description: 了解 Hakata 是什么、自带模型隐私架构的工作方式，以及在主窗口、快速翻译、语音、SecretGuard 和配置文件中可以实现哪些功能。
---

# 欢迎使用 Hakata

**Hakata**（[gethakata.com](https://gethakata.com)）是一款基于 **Avalonia UI** 和 **.NET 10** 构建的跨平台桌面文本翻译工具，基于 **AGPL-3.0-or-later** 许可证发布。Hakata 不会将您绑定到固定的翻译订阅或按字加价计费，而是直接连接任意 **OpenAI 兼容的 `/chat/completions` 端点**——无论是您已付费的云端 API，还是运行在本地机器上的模型。

## 自带模型的隐私保护

Hakata 从设计上就将您的凭据与文本控制权牢牢交还给您自己：

- **直连提供商：** 您可以自由选择端点（OpenAI、OpenRouter、Gemini、DeepSeek、本地 Ollama 或 LM Studio，以及任意自定义 OpenAI 兼容服务器），填入自己的 API 密钥（本地服务可留空），并为每个质量档位挑选精确匹配的模型。
- **极简网络足迹：** 除向您配置的模型与语音端点发起请求外，Hakata 仅在启动时联系 GitHub 检查更新，并可在更新后按需获取发行说明——这两项均可在 **设置 → 关于** 中关闭。
- **本地加密存储：** 设置（含 API 密钥）、翻译历史、提供商目录和缓存的音频片段在落盘时均采用 **AES-256-GCM** 加密，每个配置文件拥有独立密钥，并由 Windows DPAPI、macOS 钥匙串（失败时回退至 `0600` 文件）或 Linux 仅限所有者访问的 `0600` 权限进行保护。您还可以为配置文件密钥设置密码，便于跨设备安全迁移。
- **凭据传输保护：** Hakata 会拦截携带凭据（`Authorization`、`X-Api-Key`、`Api-Key`、`Cookie` 或 `X-Auth-Token`）的请求，禁止其通过明文 `http://` 或发送到私有/局域网 IP 地址。无密钥本地配置（如 `http://localhost:11434/v1`）则使用独立的无凭据请求通道。

## 核心工作流

### 主窗口

主工作区为您提供对长文本或高要求翻译的全面控制：

- **155 种语言与自动检测：** 支持搜索和置顶常用语言的源语言/目标语言选择器、**自动检测语言**、一键互换语言（`Ctrl+Shift+S`），以及可配置的自动检测语言路由规则。
- **模型与质量档位：** 将**基础**、**标准**和**最佳**档位路由至不同的提供商和模型，通过顶部栏快速切换当前模型，并微调推理强度、忠实度（`temperature`）或 `max_tokens`。
- **预设、选项与术语表：** 调整正式度、复杂度、风格、说话人/受话人性别以及消歧语境；将常用组合保存为预设（`Ctrl+1`…`9`）；并通过术语表按语言对强制保持术语一致。
- **备选译文、词汇解析与回译：** 查看最多 5 个备选译文表达；悬停或点击带下划线的**词汇解析**（**关键细微差别**）以替换短语或让模型调整措辞；查看非拉丁文字的音译行；直接编辑译文并查看差异高亮；以及运行回译以核对语义。
- **长文本分段与文件拖放：** 将纯文本文件（最大 1 MB）拖入原文窗格，让 Hakata 在保持上下文边界的前提下自动拆分长文本。

### 快速翻译

无需切换窗口即可在任意应用中完成翻译：

- **即时触发：** 按下全局热键（Windows/Linux 为 `Ctrl+Alt+T`，macOS 为 `Ctrl+Option+T`）、双击 `Ctrl+C`（macOS 为 `Cmd+C`）、通过系统托盘/菜单栏操作，或运行 `hakata --quick-translate`。
- **弹窗或直接粘贴：** 您可以在光标附近的紧凑浮窗中查看并微调译文，也可以直接翻译并粘贴覆盖所选文本。
- **带上下文回复：** 对选中的聊天记录、邮件或界面文本按下上下文快捷键（`Ctrl+Alt+J` / `Ctrl+Option+J`），将其捕获为上下文，使您的回复或短句以恰当的语气和目标语言进行翻译。

### 语音听写与朗读

在文本模型之外一并接入语音端点：

- **语音转文本：** 在原文工具栏点击麦克风录制最长 **5 分钟**的音频（`16 kHz`、16 位单声道 PCM WAV），并通过 `/audio/transcriptions` 转写。
- **文本转语音：** 通过 `/audio/speech` 朗读译文，导出渲染后的音频文件（`.mp3`、`.wav`、`.ogg`、`.flac`、`.m4a`、`.aiff` 或 `.webm`），并借助 AES-256-GCM 加密的本地音频缓存即时重放近期及已收藏的语音片段。

### SecretGuard

在文本离开您的设备发送至翻译或云端语音请求之前，**SecretGuard** 会在本地快速扫描 API 密钥、Bearer/JWT/会话令牌、私钥、数据库连接字符串、URL 凭据、上下文中的密码，以及（在**严格**模式下）银行卡号和更多密钥格式。检测到敏感内容时，您可以选择使用本地临时占位符进行**安全翻译**、使用 `[REDACTED]` 进行**脱敏并翻译**、清空输入，或**仍然翻译**（包含未脱敏敏感信息的记录绝不会写入历史记录）。

### 配置文件与费用统计

- **独立配置文件：** 为不同场景维护彼此隔离的数据文件夹——各自拥有独立的设置、API 密钥、术语表、预设以及最多 **200** 条可搜索的历史记录——支持在当前窗口热切换，或同时启动多个配置文件窗口（`--profile <name>`）。
- **用量与开销：** 依据提供商公布的模型价格或自定义的每百万 token 单价，统计每次翻译的输入/输出 token 数及累计花费。

## 支持的平台

| 平台 | 最低要求 | 分发形式 | 说明 |
| --- | --- | --- | --- |
| **Windows** | Windows 10 或更高版本（`x64`） | `Hakata-win-Setup.exe` 或便携版 `.zip` | 自包含构建；安装版支持无需管理员权限的自动就地更新 |
| **Linux** | `x64`，X11 或原生 Wayland | `Hakata.AppImage` | 语音功能需要 `libasound2` 和 `libsndfile1`；内置对 KDE Plasma 6 KWin 和 GNOME 49/50 的支持 |
| **macOS** | macOS 15 或更高版本（`osx-arm64` / `osx-x64`） | `.pkg` 安装包或 `-Portable.zip` | 原生 CoreAudio；临时签名（ad-hoc）构建在首次启动时可能需要在“隐私与安全性”中批准运行 |

您也可以使用 **.NET 10 SDK** 在任何受支持的桌面平台上直接从源码构建并运行 Hakata。

## 下一步

- **快速开始：** 按照[安装指南](/docs/getting-started/installation)完成安装，通过[首次配置](/docs/getting-started/first-run-setup)向导完成初始化，并在[提供商](/docs/getting-started/providers)中配置云端或本地端点。
- **翻译工作区：** 深入了解[主工作区](/docs/translation/main-workspace)、语言路由、质量档位、预设与术语表。
- **快速翻译：** 在[概览与触发方式](/docs/quick-translate/overview-and-triggers)中设置全局热键、双击复制和带上下文回复。
- **语音、历史与配置文件：** 在[语音听写与朗读](/docs/speech-and-history/speech-and-dictation)中配置语音输入、朗读缓存、费用统计与独立配置文件。
- **隐私、安全与更新：** 了解 [SecretGuard](/docs/security-and-updates/secret-guard)、AES-256-GCM 加密以及 Hakata Midnight 更新机制。
- **参考与故障排查：** 在[快捷键](/docs/reference/keyboard-shortcuts)中查询快捷键，或在[故障排查](/docs/reference/troubleshooting)中解决配置问题。
