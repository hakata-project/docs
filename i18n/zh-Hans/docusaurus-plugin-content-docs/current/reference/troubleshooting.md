---
title: 故障排查
sidebar_position: 4
description: 诊断并修复提供商 URL/HTTP 错误、Linux Wayland 快捷键与音频问题、macOS 权限与 Gatekeeper 警告、配置文件密码锁定以及诊断日志问题。
---

# 故障排查

## 提供商与网络错误

### 404 / “提供商处不存在此接口路径”

Hakata 会根据每个提供商的**基础 URL**（`ProviderUrls`）推导 `/chat/completions`、`/models`、`/audio/transcriptions` 和 `/audio/speech`：

- **裸主机地址**（例如 `http://localhost:11434`）：Hakata 会自动插入 `/v1`（`http://localhost:11434/v1/chat/completions`）。
- **带路径的基础 URL**（例如 `https://generativelanguage.googleapis.com/v1beta/openai` 或 `https://gateway.example/v3/compat`）：Hakata 会直接追加 `/chat/completions`，不会额外插入 `/v1`。
- **以 `/chat/completions` 结尾的完整端点**：聊天请求直接按原样使用。
- **`/compat` URL 上的音频端点：** 如果您的聊天基础 URL 以 `/compat` 结尾，Hakata 在追加 `/audio/transcriptions` 或 `/audio/speech` 之前会先去掉 `/compat`。如果您的语音提供商使用不同的路径或主机，请在 **设置 → 语音** 中显式填写 **转写 URL** 或 **语音合成 URL**。
- **URL 中粘贴了查询字符串或片段：** 粘贴到基础 URL 或语音覆盖 URL 中的任意 `?…` 查询参数、`#…` 片段或内嵌 `user:pass@` 凭据都会在发送前被自动剥离。

### 在 `http://` 或私有/局域网地址上发送凭据被拦截

出于安全设计，Hakata 的 `CredentialGuardedHandler` **拒绝向以下目标发送任何携带凭据的请求**（`Authorization` / API 密钥、`X-Api-Key`、`Api-Key`、`Cookie` 或 `X-Auth-Token`）：

- 明文 `http://` 地址，或
- 回环（`localhost`、`127.0.0.1`、`[::1]`）、私有（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`fc00::/7`）、链路本地（`169.254.0.0/16`、`fe80::/10`）、CGNAT（`100.64.0.0/10`）或保留 IP 地址（直连时，DNS 解析出的所有地址都必须是公网地址；通过代理连接时，目标 URL 必须为 `https://` 且非本地地址）。

**解决方法：**

- **通过 `http://localhost` 或局域网连接本地服务器**（Ollama、LM Studio、本地 vLLM）：**将 API 密钥留空**（并移除所有 `Authorization` / `*key*` / `*token*` 自定义请求头）。无密钥请求使用独立的无凭据请求通道，允许通过明文 HTTP 访问 localhost 和局域网。
- **连接需要 API 密钥的远程或自托管服务器：** 请通过公网地址上的 **`https://`** 提供端点（或在前面架设 HTTPS 反向代理）。

### HTTP 代理被拒绝或对 `localhost` 不生效

在 **设置 → 提供商 → 高级网络 → HTTP 代理** 下：

- 支持的协议包括 `http://`、`https://`、`socks4://`、`socks4a://` 和 `socks5://`。
- **会拒绝明文 `http://user:pass@proxy:port`。** Hakata 会拒绝在 `UserInfo` 中内嵌凭据的明文 `http://` 代理 URL。若代理需要认证，请改用 `https://` 或 `socks5://` 代理 URL，或使用无需认证的本地代理。
- **Localhost 绕过：** 发往 `localhost`、`127.0.0.1`、`[::1]` 和 `*.localhost` 的连接始终绕过所配置的代理，确保本地 Ollama / LM Studio 实例可以直接连通。

### 超时、速率限制与流式中断

- **HTTP 401 / 403：** 在 **设置 → 提供商** 中检查 API 密钥（点击提供商卡片上的 **测试**）。
- **HTTP 429（速率限制）：** 稍候再试，或切换到其他模型或质量档位（**基础** / **标准** / **最佳**）。
- **流式传输停滞（`60 秒`）或超时（`5 分钟`）：** 如果连续 `60` 秒未收到任何数据，或总流式传输时间超过 `5` 分钟，Hakata 会中断该 SSE 流。对于较慢硬件上运行的本地模型，可在 **设置 → 翻译** 中调低 **本地模型的拆分阈值**（默认 `2,500` 字符），让每个分段更快完成。

---

## Linux 与 Wayland 问题

### GNOME 49 / 50 上的全局快捷键、指针旁定位与自动粘贴

GNOME Wayland 上的 Mutter 未实现 `wlr-layer-shell` 或 `data-control`。如果不安装 Hakata 的配套扩展，弹窗将无法在指针附近定位、无法置顶在其他窗口之上，也无法在后台监听双击 `Ctrl+C` 与执行自动粘贴。

**解决方法：**

1. 打开 **设置 → 快速翻译**。
2. 点击 **安装桌面集成**（这会安装 `hakata.desktop`，将 `hakata-shell-bridge@regularentropy.github.io` 复制到 `~/.local/share/gnome-shell/extensions` 并启用它）。
3. **注销并重新登录**，以便 GNOME Shell 在启动时加载该扩展。

### KDE Plasma 6（Wayland）上的全局快捷键与固定窗口

- 在 Plasma 6 上，全局热键（`org.freedesktop.portal.GlobalShortcuts`）、双击 `Ctrl+C`（`data-control`）与自动粘贴（`org.freedesktop.portal.RemoteDesktop`）均可开箱即用。
- 如果您的桌面环境忽略了应用请求的快捷键变更并保留了旧绑定，请在系统的“全局快捷键”设置中修改或清除该快捷键。
- 在 Plasma 6.1+ 上首次固定快速翻译弹窗时，Hakata 会在 `~/.config/kwinrulesrc` 中写入一条 KWin 窗口规则（`hakata-quick-translate`），让弹窗和状态轻提示保持在全屏窗口之上。您随时可以在 **系统设置 → 窗口规则** 中移除它。

### 不支持 Global Shortcuts 或 `data-control` 的 Wayland 合成器

如果您的合成器未提供 `org.freedesktop.portal.GlobalShortcuts`：

1. 请在合成器配置中绑定自定义快捷键至：

   ```bash
   hakata --quick-translate
   ```

   （若 `hakata` 不在 `PATH` 中，请使用 AppImage 完整路径，例如 `/path/to/Hakata.AppImage --quick-translate`。）

2. 如果您的合成器缺少 `data-control`（或 Wayland 隔离了窗口焦点），Hakata 会显示 **已翻译并复制到剪贴板** 而不是直接粘贴；当无法捕获选中文本时，也会提示您在弹窗中手动粘贴或输入。

### 关闭窗口时直接退出而没有最小化到托盘

在 Linux X11/Wayland 上，Hakata 会探测是否存在 `StatusNotifierWatcher` 托盘宿主。如果您的桌面缺少系统托盘扩展或指示器宿主，系统会绕过 **关闭时最小化到托盘**，防止关闭主窗口后留下无法重新唤起的后台进程。如需最小化到托盘，请安装或启用 StatusNotifier / AppIndicator 托盘宿主。

### Linux 上语音听写或播放失败

Linux 构建通过 ALSA 访问 PulseAudio 和 PipeWire，并使用 `libsndfile` 解码音频。如果无法听写或播放，请安装以下两个系统软件包：

```bash
# Debian / Ubuntu
sudo apt install libasound2 libsndfile1
```

*（在 Fedora、Arch 或较新的 Ubuntu `t64` 版本上，包名可能略有不同，例如 `libasound2t64`。）*

---

## macOS 问题

### 提示无法打开“Hakata” / Gatekeeper 警告

预构建的 macOS 版本采用临时签名（`codesign --sign -`）。首次启动时：

1. 打开 **系统设置 → 隐私与安全性**。
2. 向下滚动至 **Hakata** 的拦截提示，点击 **仍要打开**。

### 快速翻译只复制到剪贴板而没有自动粘贴

自动捕获选中文本与自动粘贴到其他应用需要 macOS **辅助功能** 权限：

1. 打开 **设置 → 快速翻译**（或配置向导第 3 步）。
2. 在 **辅助功能** 旁点击 **请求权限** 或 **打开系统设置**，并在 **隐私与安全性 → 辅助功能** 中启用 **Hakata**。
3. 在设置中点击 **刷新**，确认状态已变为 **已授予**。

### 麦克风语音听写权限未弹出或被拒绝

- 只有运行打包后的 **`.app` 应用包**（其 `Info.plist` 中包含 `NSMicrophoneUsageDescription`）时，才能触发 macOS 麦克风权限提示对话框。直接通过 `dotnet run` 或在 `.app` 包外运行裸二进制文件无法弹出系统授权提示。
- 如果之前拒绝过权限，请打开 **系统设置 → 隐私与安全性 → 麦克风**，启用 **Hakata**，然后在 **设置 → 语音** 中点击 **刷新**。

### macOS 钥匙串被锁定或拒绝访问

在 **设置 → 安全** 下，**macOS 钥匙串加密** 卡片会显示钥匙串当前状态是 `已授予`、`已拒绝` 还是 `不可用`：

- 如果钥匙串被锁定或拒绝访问，Hakata 会原封不动地保留 `settings.json` 中所有已用钥匙串封装的密钥（绝不会将其覆写为空），并对新保存的密钥回退为仅限所有者访问的 `0600` 文件权限。
- 解锁您的登录钥匙串（或在“钥匙串访问”中允许 Hakata 访问）并重启 Hakata，即可恢复对钥匙串封装凭据的访问。

---

## 配置文件密码锁定与 `HAKATA_HOME` 错误

### 连续 10 次输错密码后被锁定

为减缓暴力猜测，每次进程运行期间，Hakata 为每个配置文件目录最多允许 **10 次失败的解锁尝试**。连续输错 10 次后，系统会提示 *“尝试失败次数过多 - 请重启应用后再试”* 并阻止继续解锁，直到您重启 Hakata。

### 忘记配置文件密码

配置文件密码使用 PBKDF2-SHA256（`600,000` 次迭代）封装 AES-256-GCM 密钥，**无法找回**。如果您忘记了某个配置文件的密码：

- 在解锁弹窗上点击 **重置配置文件…**（或在 **设置 → 配置文件** 中对未运行的配置文件执行重置），以清空该配置文件的设置、API 密钥和历史记录并重新开始，或者切换到其他配置文件。

### 在 Linux / macOS 上使用 `HAKATA_HOME` 时以退出码 `3` 退出

如果 Hakata 启动后立即以退出码 **`3`** 退出，并输出 `HAKATA_HOME ... is group/world-writable or not writable by this user`：

- 请确保该目录归当前用户所有，并移除同组及其他用户的写入权限：

  ```bash
  chmod 700 "$HAKATA_HOME"
  ```

---

## 诊断与日志

打开 **设置 → 关于 → 诊断** 调整日志级别，或点击 **打开日志** 查看当前配置文件的 `logs/` 目录。

### 日志级别

| 级别 | 记录内容 |
| --- | --- |
| **关闭** | 停止向 `hakata.log` 和 `requests.log` 写入新条目（已有文件会保留在磁盘上，直到您手动删除）。 |
| **仅错误** | 未处理的崩溃和意外错误。 |
| **错误和警告** | 错误以及导致某项功能禁用或请求失败的可恢复故障。 |
| **普通** *（默认）* | 启动诊断信息、更新状态、警告与错误（写入 `hakata.log`）。 |
| **最详细（包含对模型的请求）** | 除在 `hakata.log` 中记录调试条目外，**还**会在 `requests.log` 中记录完整的模型提示词与响应。 |

### `hakata.log` 与 `requests.log` 的区别

- **`hakata.log`（可安全随问题反馈分享）：** 绝不会记录您翻译的文本。API 密钥（`>= 8` 个字符）、URL 内嵌凭据（`user:pass@`）、URL 查询参数、SecretGuard 命中内容以及引用了模型输出的错误片段在写入前均会被自动擦除。
- **`requests.log`（敏感文件——请谨慎处理）：** **仅**当 **日志级别** 设为 **最详细（包含对模型的请求）** 时写入。它会在磁盘上**未加密**地记录原始聊天请求与模型响应（不含音频），即使配置文件受密码保护也是如此，且在您调低日志级别后仍会保留在 `logs/` 中。排查完毕后请手动删除 `requests.log`。
- **轮转：** 每当 `hakata.log` 或 `requests.log` 超过 **5 MB** 时，Hakata 会将其重命名为 `.old`（`hakata.log.old` / `requests.log.old`）一次并创建新文件。

:::tip[提交问题反馈]
在 [GitHub](https://github.com/hakata-project/hakata) 提交 Issue 时，请附带您的操作系统/桌面环境、提供商、模型、语言对以及 `hakata.log`。如从 `logs/` 目录附加文件，请确认您未遗留开启 **最详细** 日志级别。
:::
