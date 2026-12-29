---
title: 主工作区
sidebar_position: 1
description: 主窗口里什么东西在哪里：从顶部栏、原文框到译文工具栏和底部栏。
---

# 主窗口

![标有五个编号区域的主窗口](/img/docs/zh-Hans/main.webp)

*1 标题栏 · 2 历史侧边栏 · 3 语言与选项栏 · 4 原文与译文窗格 · 5 状态栏*

Hakata 翻译文本和语音。它不能识别图片或截图中的文字。要翻译其他应用里的文本，请复制后粘贴（`Ctrl+Shift+V`），或使用[快速翻译](/docs/quick-translate/overview-and-triggers)，或把文本文件拖到窗口上。

在 macOS 上，下面的快捷键用 `Cmd` 代替 `Ctrl`。

## 顶部栏

| 控件 | 作用 |
| --- | --- |
| 侧边栏按钮（`Ctrl+B`） | 显示或隐藏[历史记录](/docs/speech-and-history/history-and-costs)。拖动分隔线可在 `150` 到 `420` px 之间设置宽度（默认 `210`） |
| 模型按钮 | 暂时换用[另一个模型](/docs/translation/models-and-tiers)，不改设置 |
| 配置文件名称 | 切换[配置文件](/docs/speech-and-history/profiles)，或打开 **管理配置文件…** |
| 快速翻译（`Ctrl+Shift+Q`） | 打开[弹窗](/docs/quick-translate/overview-and-triggers) |
| 快捷键 | 列出主要的[快捷键](/docs/reference/keyboard-shortcuts) |
| 主题 | 在 **浅色**、**深色** 和 **跟随系统** 之间切换 |
| **设置**（`Ctrl+,`） | 打开设置。有新版本时图标会变化 |

## 语言与选项栏

顶部栏下方是[源语言和目标语言](/docs/translation/languages-and-routing)、互换按钮（`Ctrl+Shift+S`）、[质量档位](/docs/translation/models-and-tiers)（**基础 / 标准 / 最佳**）、[**更多选项**](/docs/translation/options-and-presets)，以及当前术语表和预设的标签。

## 原文窗格

![原文窗格按钮](/img/docs/zh-Hans/toolbar-source.webp)

*1 粘贴 · 2 麦克风 · 3 清空*

在窗口任意位置按 `Ctrl+K`，光标跳到原文框。拖动两个窗格之间的分隔条可以调整大小。

- **粘贴**（`Ctrl+Shift+V`）用剪贴板内容替换原文。
- **麦克风** 最长录音 5 分钟（`16 kHz`、16 位单声道 WAV）。再点一次得到文字，加在框中已有内容的后面。见[语音听写与朗读](/docs/speech-and-history/speech-and-dictation)。
- **清空**（`Ctrl+N`）清空两个窗格，停止正在进行的请求，重置用量计数。

可以把最大 1 MB（`1,048,576` 字节）的纯文本文件拖到窗口上，也可以直接拖入文字。拖入多个文件时只加载第一个，并告诉你跳过了几个。文件夹、符号链接（或链接文件夹里的文件）、空文件和二进制文件（含 `NUL` 字节）会被拒绝。

原文框还可能显示：

- 标题旁的 `检测到 (<Language>)`：语言是检测出来的，或者文字体系与所选语言不符时出现。点击可固定该语言。
- 其他文字体系文本下方的[拉丁字母音译](/docs/translation/long-texts-and-transliteration)，默认最多 400 个字符。
- 选中单词或短语（一行内，最多 160 个字符）时出现的 **替换词** 按钮。也可以右键选 **短语替换**，或按 `Ctrl+I`。见[备选译文与词汇解析](/docs/translation/alternatives-and-insights)。
- 文本中有密钥、令牌或密码时的 [SecretGuard](/docs/security-and-updates/secret-guard) 警告。你可以选 **清空**、**脱敏并翻译**、**安全翻译** 或 **仍然翻译**。

## 译文窗格

译文随模型返回逐步显示。不可见的控制字符和改变文字方向的字符会被去掉。

![译文窗格按钮](/img/docs/zh-Hans/toolbar-translation.webp)

*1 还原为初始译文 · 2 相对原译文的更改 · 3 复制 · 4 收藏 · 5 朗读 · 6 导出音频 · 7 备选译文 · 8 关键细微差别 · 9 回译。按钮 1 和 2 在修改译文后出现。*

翻译完成后可以直接在框里编辑。离开文本框或开始其他操作时，修改会存入历史记录。

| 按钮 | 作用 |
| --- | --- |
| **还原为初始译文** | 恢复模型给出的译文（`Ctrl+Z` 可撤销） |
| **相对原译文的更改** | 显示你增加和删除了什么 |
| 复制（`Ctrl+Shift+C`） | 复制译文 |
| 收藏 | 标记历史记录，使它出现在 **收藏** 中并保留音频 |
| 朗读 | 读出译文。`Ctrl`+点击会重新生成音频，不使用已保存的副本 |
| 导出音频 | 存为 `.mp3`、`.wav`、`.ogg`、`.flac`、`.m4a`、`.aiff` 或 `.webm` |
| **备选译文** | 要 1 到 5 个[其他版本](/docs/translation/alternatives-and-insights) |
| **关键细微差别** | 给[还有其他说法](/docs/translation/alternatives-and-insights)的词语加下划线 |
| 回译 | 把结果翻回源语言，方便发现漏译。**与原文对比** 默认开启。编辑译文会移除这张卡片 |

翻译之后如果改了文本、语言、选项或模型，会出现 **已过时 - 原文或选项已更改** 和 **更新** 按钮（`Ctrl+Enter`）。全部改回去后提示消失。

## 底部栏

底部栏显示字符数、进度和错误。可以在设置里解决的错误（如密钥或地址不对）旁边有 **打开设置** 链接。

用量标签显示输入（`↑`）和输出（`↓`）token 数以及费用。`（约）` 表示提供商没有返回用量。点击它（或 **设置 token 单价**）可以查看或修改[单价](/docs/speech-and-history/history-and-costs)。

`输入较长 - 将分段翻译` 表示文本会[分段翻译](/docs/translation/long-texts-and-transliteration)。

按钮：

- **翻译**（`Ctrl+Enter`）。添加提供商之前不可用。
- **停止**（`Esc`）停止请求、录音或播放。已收到的文本保留。
- **重试**：出现可能不会再次发生的错误后显示。
- **新建**（`Ctrl+N`）清空两个窗格。
