---
title: 命令行参数、环境变量与文件位置
sidebar_position: 3
description: 命令行参数、HAKATA_HOME，以及 Hakata 把文件存在哪里。
---

# 命令行与文件

## 参数

| 参数 | 作用 |
| --- | --- |
| `--profile <name>`<br />`--profile=<name>` | 在单独的窗口中打开该配置文件，已打开则将其前置。默认配置文件不变。名称不存在时打开当前活动的配置文件。设置了 `HAKATA_HOME` 时忽略此参数 |
| `--quick-translate` | 打开快速翻译。如果该配置文件已在运行，把请求交给它并以 `0` 退出 |
| `--tray`<br />`--minimized`<br />`--hidden` | 启动到系统托盘或菜单栏（前提是已设置提供商）。本次运行会显示托盘图标，即使你关掉了它 |

一个配置文件只能运行一个实例。再次启动它会把已有窗口调到前台（带 `--quick-translate` 时则打开快速翻译）。有两个或更多配置文件时，不带 `--profile` 启动会弹出 **选择配置文件** 窗口，询问要打开哪一个。如果启动默认配置文件已在运行，使用 `--quick-translate` 时不会弹出该窗口。

## HAKATA_HOME

这个变量让 Hakata 把数据都放在你指定的一个文件夹里：

```bash
HAKATA_HOME=/path/to/my-hakata-data hakata
```

`settings.json`、`history.db`、`history.key`、`logs/` 等直接放在该文件夹中，没有 `profiles/` 这一层。此时不能使用 `--profile`，也没有配置文件选择窗口。

在 Linux 和 macOS 上，如果该文件夹已存在，并且同组或其他用户可写，或者你自己不可写，Hakata 会打印错误并以退出码 `3` 退出。否则其他用户就可能替换掉 `settings.json` 或 `history.key`。

## 数据在哪里

| 平台 | 基础目录 | `default` 配置文件 |
| --- | --- | --- |
| Windows | `%AppData%\hakata\` | `%AppData%\hakata\profiles\default\` |
| Linux | `~/.config/hakata/` | `~/.config/hakata/profiles/default/` |
| macOS | `~/Library/Application Support/hakata/` | `~/Library/Application Support/hakata/profiles/default/` |

基础目录里有 `active-profile` 和 `profiles/<name>/`。**设置 → 配置文件 → 打开文件夹** 可以打开某个配置文件的文件夹。

## 配置文件文件夹里的文件

| 文件 | 内容 |
| --- | --- |
| `settings.json` | 设置、提供商、API 密钥、预设、术语表。已加密 |
| `history.db` | 最多 200 条历史记录和累计费用。已加密 |
| `history.key` | 配置文件的加密密钥，由系统或你的密码[保护](/docs/security-and-updates/encryption-and-privacy) |
| `models-cache.json` | 缓存的模型列表，保留 24 小时。配置文件密钥解锁时加密保存 |
| `sound-cache/` | 朗读音频。已加密。保留收藏的和最新的条目（默认 `20` 条） |
| `logs/` | `hakata.log`，以及开启后才有的 `requests.log`。见[故障排查](/docs/reference/troubleshooting) |
| `app.lock` | 仅 Linux 和 macOS，防止启动第二个实例 |
