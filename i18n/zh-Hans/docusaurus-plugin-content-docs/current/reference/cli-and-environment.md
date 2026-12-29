---
title: 命令行参数、环境变量与文件位置
sidebar_position: 3
description: Hakata 的命令行参数、HAKATA_HOME 环境变量、Windows/Linux/macOS 下的默认配置文件数据路径，以及配置文件文件夹内的文件说明。
---

# 命令行参数、环境变量与文件位置

## 命令行参数

从终端、桌面快捷方式或 Wayland 合成器快捷键启动 Hakata 时，支持以下命令行参数：

| 参数 | 说明 |
| --- | --- |
| `--profile <name>`<br />`--profile=<name>` | 在独立窗口中启动或前置指定的配置文件，而不更改启动时的 `active-profile` 指针。多个配置文件可以并排同时运行（每个配置文件一个实例）。若 `<name>` 不存在，Hakata 会回退到当前活动配置文件。设置 `HAKATA_HOME` 时会忽略此参数。 |
| `--quick-translate` | 立即触发快速翻译（或向目标配置文件正在运行的实例发送信号以打开快速翻译，随后以 `0` 退出）。专为未提供 Global Shortcuts 门户的 Linux Wayland 合成器设计。 |
| `--tray`<br />`--minimized`<br />`--hidden` | 本次启动时最小化到系统托盘 / macOS 菜单栏（前提是至少已配置一个提供商）。即使关闭了 **显示托盘图标**，本次会话也会强制显示托盘图标。 |

### 单实例行为

Hakata 为**每个配置文件目录强制执行单实例限制**（在 Windows 上使用命名内核互斥锁，在 Linux/macOS 上使用独占 `app.lock` 文件）：

- 启动一个已经在运行的配置文件时，会直接将其现有窗口带到前台（若传入了 `--quick-translate`，则触发快速翻译）并退出新进程。
- 如果存在多个配置文件且默认/活动配置文件已打开，在不带 `--profile` 参数的情况下启动 Hakata 会弹出 **选择配置文件** 对话框，方便您打开或前置其他工作区。

---

## 环境变量

### `HAKATA_HOME`（单目录模式）

设置 `HAKATA_HOME` 会将 Hakata 切换至**单目录模式**：

```bash
HAKATA_HOME=/path/to/my-hakata-data hakata
```

在单目录模式下：

- Hakata 会**直接**将 `HAKATA_HOME` 路径用作活动配置文件数据目录（直接存放 `settings.json`、`history.db`、`history.key`、`logs/` 等），而不会在其下再嵌套 `profiles/<name>/`。
- 当前进程会禁用 `--profile` 参数和多配置文件选择器。
- **Unix 权限守卫（退出码 `3`）：** 在 Linux 和 macOS 上，如果已存在的 `HAKATA_HOME` 目录允许同组写入、允许其他用户写入，或当前用户无写入权限，Hakata 会拒绝启动，向 `stderr` 打印错误并以退出码 **`3`** 退出。这可以防止其他本地用户在共享目录中替换 `settings.json` 或 `history.key`。

---

## 配置文件数据位置

默认情况下，Hakata 会在基础目录中保存一个 `active-profile` 指针文件，并将所有工作区（包括 `default`）存放在 `profiles/<name>/` 下。

| 平台 | 默认 `default` 配置文件路径 | 基础目录 |
| --- | --- | --- |
| **Windows** | `%AppData%\hakata\profiles\default\` | `%AppData%\hakata\` |
| **Linux** | `~/.config/hakata/profiles/default/` | `~/.config/hakata/` |
| **macOS** | `~/Library/Application Support/hakata/profiles/default/` | `~/Library/Application Support/hakata/` |

您可以直接通过 **设置 → 配置文件 → 打开文件夹** 打开任意配置文件的目录。

---

## 配置文件文件夹内的文件

| 文件 / 文件夹 | 用途与加密方式 |
| --- | --- |
| `settings.json` | 配置文件设置、提供商、已加密的 API 密钥、预设与术语表规则。使用 `history.key` 通过 **AES-256-GCM** 静态加密。 |
| `history.db` | 经 AES-256-GCM 加密的 SQLite 快照，保存最多 **200** 条历史记录及累计花费总计。 |
| `history.key` | 按配置文件生成的 32 字节数据加密密钥（分别通过 Windows DPAPI、macOS 钥匙串 + AES-256-GCM、Linux 仅限所有者访问 `0600` 文件保护；设置密码后采用 `pwd:v2:` PBKDF2-SHA256 封装）。 |
| `models-cache.json` | 从 `/models` 和音频模型目录获取的有界缓存（24 小时 TTL），在配置文件密钥解锁后加密保存。 |
| `sound-cache/` | 使用 AES-256-GCM 加密并以内容 HMAC 哈希命名的朗读音频片段（保留已收藏条目以及最新 `N` 条记录，默认 `20`）。 |
| `logs/` | 诊断日志（`hakata.log` 及可选的 `requests.log`）。日志级别与脱敏规则见[故障排查](/docs/reference/troubleshooting)。 |
| `app.lock` | Linux 与 macOS 上的单实例建议性文件锁（Windows 上不存在）。 |
