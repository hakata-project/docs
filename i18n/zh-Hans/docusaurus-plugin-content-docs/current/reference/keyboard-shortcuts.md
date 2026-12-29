---
title: 快捷键
sidebar_position: 1
description: 主窗口、快速翻译、全局触发器和设置窗口的全部快捷键。
---

# 快捷键

主窗口顶部的键盘按钮会显示主要的快捷键。

在 macOS 上，应用内快捷键用 `Cmd` 代替 `Ctrl`。两个全局热键例外：它们用 `Ctrl+Option`，以免和系统快捷键冲突。

## 全局

在任何应用中都有效。在 **设置 → 快速翻译** 中修改。

| Windows / Linux | macOS | 操作 |
| --- | --- | --- |
| `Ctrl+Alt+T` | `Ctrl+Option+T` | 带着选中的文本打开快速翻译 |
| `Ctrl+Alt+J` | `Ctrl+Option+J` | 把选中内容作为上下文。什么都没选中时，打开快速翻译，以便输入上下文或下一条回复 |
| 按两次 `Ctrl+C`（`80–800 ms`） | 按两次 `Cmd+C`（`40–800 ms`） | 打开快速翻译 |

在 Wayland 上，`Ctrl+Alt+J` 在你指定之前是关闭的。如果你的合成器没有全局快捷键门户，请把一个快捷键[绑定](/docs/quick-translate/wayland-and-macos)到 `hakata --quick-translate`。

## 主窗口

| Windows / Linux | macOS | 操作 |
| --- | --- | --- |
| `Ctrl+Enter` | `Cmd+Enter` | 翻译 |
| `Ctrl+K` | `Cmd+K` | 跳到原文框 |
| `Ctrl+N` | `Cmd+N` | 新建翻译 |
| `Ctrl+Shift+V` | `Cmd+Shift+V` | 粘贴到原文框 |
| `Ctrl+Shift+C` | `Cmd+Shift+C` | 复制译文（`Ctrl+C` 复制选中部分） |
| `Ctrl+Shift+S` | `Cmd+Shift+S` | 互换语言 |
| `Ctrl+B` | `Cmd+B` | 显示或隐藏历史记录 |
| `Ctrl+1` … `Ctrl+9` | `Cmd+1` … `Cmd+9` | 选择预设（主键盘或小键盘数字） |
| `Ctrl+P` | `Cmd+P` | 下一个预设 |
| `Ctrl+Shift+Q` | `Cmd+Shift+Q` | 打开快速翻译 |
| `Ctrl+I` | `Cmd+I` | 关键细微差别，或所选短语的替换说法 |
| `Ctrl+,` | `Cmd+,` | 设置 |
| `Delete` | `Delete` | 删除选中的历史记录 |
| `Ctrl`+点击 **朗读** | `Cmd`+点击 **朗读** | 重新生成音频 |
| `Alt+S`（列表中） | `Option+S` | 把语言或模型加入收藏 |
| `Ctrl+L`（列表中） | `Cmd+L` | 清空搜索框 |
| `Esc` | `Esc` | 关闭弹窗和列表，取消确认，停止请求、录音或播放 |
| | `Cmd+W` | 关闭窗口（如设置了，则隐藏到菜单栏） |
| | `Cmd+Q` | 退出 |

## 快速翻译

| Windows / Linux | macOS | 操作 |
| --- | --- | --- |
| `Ctrl+Enter` | `Cmd+Enter` | 翻译 |
| `Ctrl+Shift+Enter` | `Cmd+Shift+Enter` | 粘贴到应用，没有目标应用时复制 |
| `Enter`（不在输入时） | `Enter` | 同上 |
| `Ctrl+Shift+C` | `Cmd+Shift+C` | 复制译文 |
| `Ctrl+Shift+S` | `Cmd+Shift+S` | 互换语言 |
| `Ctrl+O` | `Cmd+O` | 在主窗口中打开 |
| `Ctrl+K` | `Cmd+K` | 把原文用作上下文，或打开上下文 |
| `Ctrl+Shift+K` | `Cmd+Shift+K` | 把原文追加到上下文 |
| `Ctrl+I` | `Cmd+I` | 关键细微差别或短语替换 |
| `Ctrl+0` | `Cmd+0` | 快速翻译专用模型（如已设置） |
| `Ctrl+1` / `2` / `3` | `Cmd+1` / `2` / `3` | 基础 / 标准 / 最佳 |
| `Esc` | `Esc` | 停止，或关闭弹窗 |

## 设置窗口

| Windows / Linux | macOS | 操作 |
| --- | --- | --- |
| `Ctrl+F` | `Cmd+F` | 搜索设置 |
| `Enter` | `Enter` | 保存（焦点不在列表、数字框、按钮、选项卡或多行输入框时） |
| `Esc` | `Esc` | 关闭列表和弹窗，清空搜索，取消确认或克隆，或关闭设置 |
| | `Cmd+W` | 关闭设置（有未保存的更改时会询问） |
