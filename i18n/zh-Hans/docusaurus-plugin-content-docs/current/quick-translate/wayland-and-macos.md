---
title: Wayland 与 macOS 配置
sidebar_position: 3
description: 在 Linux Wayland（KDE Plasma 6、GNOME 49/50 及其他合成器）上配置快速翻译，以及授予 macOS 辅助功能权限。
---

# Wayland 与 macOS 配置

与 Windows 和 Linux X11（应用可以自由读取全局指针坐标、监听剪贴板变更并注入按键）不同，**原生 Linux Wayland** 和 **macOS** 出于安全考虑会隔离窗口并限制跨应用输入。Hakata 通过原生系统门户、轻量级桌面桥接以及明确的系统权限来适配这两种环境。

---

## Linux Wayland

Hakata 原生运行于 Wayland，并会自动检测当前合成器支持的能力：

- **全局热键**使用 XDG 桌面门户（`org.freedesktop.portal.GlobalShortcuts`）。
- **双击 `Ctrl+C` 与选中文本捕获**在合成器支持时通过 Wayland `data-control` 协议实现。
- **自动粘贴**通过 GNOME Shell 扩展或 `org.freedesktop.portal.RemoteDesktop` 实现。

:::info[Wayland 上的上下文快捷键默认值]
在原生 Wayland 会话中，**上下文快捷键**默认处于**关闭**（空）状态，因为每次注册新的全局快捷键时 Wayland 门户都会向用户弹出确认提示。准备好绑定时，请打开 **设置 → 快速翻译**，在 **上下文快捷键** 旁点击 **录制**。
:::

### KDE Plasma 6

在 **KDE Plasma 6**（Wayland）上，核心触发方式均可开箱即用，并且 Hakata 内置了一个 **KWin 脚本**（`integrations/kwin-script/`）来处理 Wayland 默认不向普通应用开放的窗口行为：

- **全局热键与双击 `Ctrl+C`：** 通过 `org.freedesktop.portal.GlobalShortcuts` 和 Wayland `data-control` 原生支持。
- **弹窗定位、固定与焦点追踪：** Hakata 的 KWin 桥接脚本会将快速翻译弹窗定位在鼠标指针附近、应用**置顶**（`pin`），并追踪触发前的活动窗口，确保自动粘贴只输入到您原本触发快速翻译的那个窗口中。
- **通过 RemoteDesktop 门户自动粘贴：** 自动粘贴使用 `org.freedesktop.portal.RemoteDesktop`（`persist_mode = 2`）。在 Plasma 上**首次**粘贴到其他应用时，KDE 会显示一次权限确认对话框；授权后，Hakata 会将 `remote-desktop.token` 保存在您的配置文件目录中，后续粘贴即可静默完成。Hakata 发送的是物理按键 `V` 的键码，因此即使当前处于非拉丁键盘布局（如俄语或日语），`Ctrl+V` 也能正常生效。
- **首次固定全屏置顶规则（Plasma 6.1+）：** KWin 通常会让“始终置顶”窗口被全屏应用遮挡。在 Plasma 6.1 及更高版本上，当您第一次**固定**快速翻译弹窗时，Hakata 会调用 `kwriteconfig6` 在 `~/.config/kwinrulesrc` 中添加一条名为 **“Hakata: Quick Translate above fullscreen windows”** 的窗口规则（`hakata-quick-translate`），使固定弹窗和状态轻提示能够保持在全屏窗口之上。您随时可以在 KDE **系统设置 → 窗口规则**中查看或删除此规则。

:::tip[KDE 上的门户注册]
如果您的桌面环境要求必须存在 `.desktop` 入口文件才能使用 `org.freedesktop.portal.GlobalShortcuts`，请打开 **设置 → 快速翻译**，在 **Wayland 桌面集成** 下点击 **安装桌面集成**。
:::

### GNOME 49 与 50

GNOME 的合成器（**Mutter**）未实现 `wlr-layer-shell` 或 `data-control`，因此在没有配套扩展的情况下，Mutter 会阻止应用在后台读取选区、在指针旁定位弹窗、将弹窗置顶或向其他应用粘贴文本。

Hakata 内置了 **Hakata Shell Bridge** GNOME 扩展（`hakata-shell-bridge@regularentropy.github.io`，支持 **GNOME Shell 49 与 50**）：

1. 打开 **设置 → 快速翻译**。
2. 在 **Wayland 桌面集成** 一行点击 **安装桌面集成**。
   - 此操作会将 `hakata.desktop` 与应用图标安装到 `~/.local/share/applications/` 和 `~/.local/share/icons/`，将内置扩展复制到 `~/.local/share/gnome-shell/extensions/hakata-shell-bridge@regularentropy.github.io`，并启用它。
3. **注销您的 GNOME 会话并重新登录。** GNOME Shell 仅在登录时扫描新安装的扩展。

启用后，该扩展提供以下能力：
- 在光标旁定位弹窗（并在弹窗高度增加时维持定位）。
- 使固定的弹窗和状态轻提示保持在其他窗口之上。
- 后台选中文本捕获与双击 `Ctrl+C` 监听（会遵守密码管理器发出的 `x-kde-passwordManagerHint` 机密提示）。
- 定向自动粘贴（在非拉丁键盘布局下也使用物理 `V` 键发送 `Ctrl+V`）到您触发时的原窗口。

应用更新后，Hakata 会在启动时自动刷新其托管的扩展副本（除非您将其替换为用于开发的符号链接）。要卸载桌面入口和扩展，请在 **设置 → 快速翻译** 中点击 **移除**。

:::note[GNOME 扩展的安全权衡]
该扩展会在您的用户会话总线上暴露一个极简 D-Bus 服务（`io.github.regularentropy.Hakata.Shell`）。其中窗口管理方法仅能操作 Hakata 自身的窗口，而读取选区和 `Ctrl+V` 粘贴调用可被以您当前用户身份运行的其他本地进程访问。如果您不在 GNOME Wayland 上使用快速翻译，可保持未安装或禁用状态。
:::

### 其他 Wayland 合成器与桌面集成

- **支持 `data-control` 的合成器（例如基于 wlroots 的合成器）：** 双击 `Ctrl+C` 和选中文本捕获可通过 `data-control` 工作，自动粘贴在可用时通过 `org.freedesktop.portal.RemoteDesktop` 实现。
- **不支持 `org.freedesktop.portal.GlobalShortcuts` 的合成器：** 当 Global Shortcuts 门户不可用时，**设置 → 快速翻译** 会显示提示。请在您的合成器或窗口管理器配置中直接绑定快捷键到：

  ```sh
  hakata --quick-translate
  ```

  运行 `hakata --quick-translate`（若 `hakata` 不在 `PATH` 中，请使用 AppImage 完整路径，例如 `/path/to/Hakata.AppImage --quick-translate`）会向当前配置文件正在运行的 Hakata 实例发送信号，以零启动延迟捕获文本并打开快速翻译。
- **桌面集成状态：** 在 **设置 → 快速翻译** 中，Hakata 会显示 `hakata.desktop` 的状态：**未安装**、**已安装**（由 Hakata 管理，如果您移动了 AppImage 位置会自动刷新），或 **外部提供**（已存在非 Hakata 托管的 `.desktop` 文件，Hakata 不会覆盖或移除它）。

---

## macOS 权限

在 macOS 上，快速翻译的**全局热键**（默认为 `Ctrl+Option+T` 与 `Ctrl+Option+J`）和**双击 `Cmd+C`**（`40–800 ms`）无需额外权限即可立即使用——Hakata 通过 macOS Carbon（`RegisterEventHotKey`）注册全局热键，并直接监听剪贴板变更计数。

不过，如果您希望 Hakata 自动与其他应用交互，则需要授予 macOS **辅助功能** 权限：

| 功能 | 未授予辅助功能权限 | 已授予辅助功能权限 |
| --- | --- | --- |
| **全局热键与双击 `Cmd+C`** | 正常使用 | 正常使用 |
| **按下热键时自动捕获选中文本** | 打开空弹窗（需手动粘贴/输入，或改用双击 `Cmd+C`） | 无需离开当前应用即可自动复制并捕获选区（随后自动还原之前的剪贴板） |
| **粘贴到 `<App>` / 后台自动粘贴** | 回退为**复制到剪贴板**（`已翻译并复制（授予辅助功能权限即可自动粘贴）`） | 自动向来源应用输入 `Cmd+V` |

### 如何授予辅助功能权限

您可以在引导向导第 3 步或之后随时在设置中授予辅助功能权限：

1. 打开 **设置 → 快速翻译**。
2. 在顶部的 **macOS 权限 → 辅助功能** 下查看当前状态徽章（**未请求**、**已拒绝**、**受限制** 或 **已授予**）。
3. 点击 **请求权限**（或点击 **打开系统设置** 直接跳转到 **系统设置 → 隐私与安全性 → 辅助功能**）。
4. 在 macOS 辅助功能列表中勾选启用 **Hakata**。
5. 返回 Hakata——窗口重新激活时设置页会自动刷新权限状态，您也可以点击 **macOS 权限** 标题旁的 **刷新**。

:::note[语音听写权限]
语音听写所需的麦克风权限在 **设置 → 语音** 中单独配置（且需要运行打包后的 `Hakata.app` 应用包，而非未打包二进制文件）。详情见[语音听写与朗读](/docs/speech-and-history/speech-and-dictation)。
:::
