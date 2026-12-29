---
title: Wayland 与 macOS 配置
sidebar_position: 3
description: 在 Linux Wayland 和 macOS 上使用快速翻译需要做的额外设置。
---

# Wayland 与 macOS 配置

在 Windows 和 Linux X11 上，快速翻译不需要任何设置。Wayland 和 macOS 不允许应用随意读取其他应用或向其中输入，所以有些功能需要权限或额外组件。

## Linux Wayland

Hakata 原生运行在 Wayland 上，并会检查你的合成器支持哪些功能。全局热键走 `org.freedesktop.portal.GlobalShortcuts`，双击 `Ctrl+C` 和读取选中内容走 `data-control`，自动粘贴走 GNOME 扩展或 `org.freedesktop.portal.RemoteDesktop`。

:::info[上下文快捷键]
它在 Wayland 上默认关闭。要启用，请打开 **设置 → 快速翻译**，点 **上下文快捷键** 旁的 **录制**。
:::

### KDE Plasma 6

热键和双击 `Ctrl+C` 直接可用。随附的 KWin 脚本负责把弹窗放在光标附近、固定时让它保持置顶，并记住你是从哪个窗口来的，所以自动粘贴只会输入到那个窗口。

Hakata 第一次向其他应用粘贴时，KDE 会请求授权。之后不会再问（令牌以 `remote-desktop.token` 保存在配置文件目录中）。非拉丁键盘布局下粘贴也能正常工作。

默认情况下，KWin 会让“始终置顶”的窗口也排在全屏应用下面。在 Plasma 6.1 及以上版本中，首次固定弹窗时，Hakata 会添加窗口规则 **Hakata: Quick Translate above fullscreen windows**（`~/.config/kwinrulesrc` 中的 `hakata-quick-translate`）。可以在 **系统设置 → 窗口规则** 中删除它。

:::tip[全局快捷键注册不上]
如果你的桌面环境要求有 `.desktop` 文件才能注册全局快捷键，请在 **设置 → 快速翻译** 的 **Wayland 桌面集成** 下点 **安装桌面集成**。
:::

### GNOME 49 和 50

Wayland 上的 GNOME 不允许应用在后台读取选区、把弹窗放到光标处、让它置顶或向其他窗口粘贴。Hakata 带有一个 GNOME Shell 扩展 `hakata-shell-bridge@regularentropy.github.io` 来完成这些事。

1. 打开 **设置 → 快速翻译**。
2. 在 **Wayland 桌面集成** 一行点 **安装桌面集成**。
3. 注销后重新登录。GNOME 只在登录时发现新扩展。

这个按钮会把 `hakata.desktop` 和图标安装到 `~/.local/share/applications/` 和 `~/.local/share/icons/`，把扩展复制到 `~/.local/share/gnome-shell/extensions/` 并启用。

装上扩展后，弹窗出现在光标附近，固定的弹窗和提示条保持置顶，双击 `Ctrl+C` 可用（密码管理器标记为机密的文本会被跳过），自动粘贴会输入到你刚才所在的窗口。

应用更新时，Hakata 会一并更新扩展，除非你已经用符号链接替换了它。同一设置行中的 **移除** 会卸载扩展和 `.desktop` 文件。

:::warning[扩展开放了什么]
它在你的会话总线上运行一个 D-Bus 服务 `io.github.regularentropy.Hakata.Shell`。其中的窗口方法只作用于 Hakata 自己的窗口，但以你的用户身份运行的任何程序都能调用它来读取选区或发送 `Ctrl+V`。如果你不在 GNOME 上使用快速翻译，就不要安装。
:::

### 其他合成器

如果合成器支持 `data-control`（例如基于 wlroots 的合成器），双击 `Ctrl+C` 和读取选区可用。自动粘贴需要 `org.freedesktop.portal.RemoteDesktop`。

如果没有全局快捷键门户，**设置 → 快速翻译** 会说明这一点。请在合成器里添加一个快捷键，运行：

```sh
hakata --quick-translate
```

如果 `hakata` 不在 `PATH` 中，请写完整路径，例如 `/path/to/Hakata.AppImage --quick-translate`。这条命令把请求交给已经在运行的 Hakata，所以没有启动延迟。

### 桌面文件状态

**设置 → 快速翻译** 显示 `hakata.desktop` 的状态：

- **未安装**
- **已安装**：由 Hakata 创建，移动 AppImage 后会自动更新
- **外部提供**：别人创建的文件，Hakata 不会覆盖或删除

## macOS

全局热键和双击 `Cmd+C`（`40–800 ms`）不需要任何权限。要抓取选中内容并粘贴到其他应用，Hakata 需要辅助功能权限。

| 操作 | 没有辅助功能权限 | 有辅助功能权限 |
| --- | --- | --- |
| 全局热键和双击 `Cmd+C` | 可用 | 可用 |
| 按热键时抓取选中内容 | 打开空弹窗。请粘贴或输入文本，或用双击 `Cmd+C` | 自动替你复制选中内容，之后恢复原剪贴板 |
| 粘贴译文 | 复制到剪贴板，并提示 `已翻译并复制（授予辅助功能权限即可自动粘贴）` | 粘贴到应用中 |

授权方法（配置向导第 3 步也可以做）：

1. 打开 **设置 → 快速翻译**。
2. 在 **macOS 权限 → 辅助功能** 下查看状态：**未请求**、**已拒绝**、**受限制** 或 **已授予**。
3. 点 **请求权限**，或点 **打开系统设置** 进入 **隐私与安全性 → 辅助功能**。
4. 在列表中打开 Hakata。
5. 回到 Hakata。状态会自动更新，也可以点 **刷新**。

听写所需的麦克风权限是另一项，在 **设置 → 语音** 中设置。它只在打包好的 `Hakata.app` 中有效。见[语音听写与朗读](/docs/speech-and-history/speech-and-dictation)。
