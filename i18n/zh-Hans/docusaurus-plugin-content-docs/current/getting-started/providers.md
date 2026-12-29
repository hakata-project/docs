---
title: 提供商
sidebar_position: 3
description: 配置内置与自定义 OpenAI 兼容提供商、了解 URL 推导与凭据安全规则、设置每百万 token 单价以及配置代理或自定义请求头。
---

# 提供商

Hakata 不会将您锁定在单一供应商。它可直接连接任意 **OpenAI 兼容的 `/chat/completions` API**——无论是云端提供商、推理聚合平台，还是自托管的本地服务器。您可以同时配置多个提供商，并为每个质量档位、快速翻译、词汇解析或语音功能分别指定不同的提供商和模型。

请在 **设置 → 提供商**（Windows/Linux 为 `Ctrl+,`，macOS 为 `Cmd+,`）中管理您的连接。

![设置中的提供商标签页](/img/docs/zh-Hans/settings-providers.webp)

---

## 内置预设

**设置 → 提供商**（以及配置向导第 2 步）中的 **快速添加** 栏提供了内置于 Hakata 目录中的 7 个预设：

| 预设 | 基础 URL | 推荐模型（当 `/models` 包含时） | API 密钥 |
| --- | --- | --- | --- |
| **OpenAI** | `https://api.openai.com/v1` | `gpt-6.2-sol` | 必填 |
| **OpenRouter** | `https://openrouter.ai/api/v1` | `google/gemini-3.8-flash` | 必填 |
| **Gemini** | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.8-flash` | 必填 |
| **DeepSeek** | `https://api.deepseek.com/v1` | `deepseek-flash` | 必填 |
| **Ollama（本地）** | `http://localhost:11434/v1` | `gemma4:12b` | 可选 |
| **LM Studio（本地）** | `http://localhost:1234/v1` | *（`/models` 返回的第一个模型）* | 可选 |
| **自定义** | *（您的端点 URL）* | *（`/models` 的第一个模型或手动输入）* | 本地服务可选 |

### Hakata 如何选择默认模型

当您测试连接或从 `/models` 加载模型列表时：

1. 如果该预设定义了推荐模型 ID，且该 ID 存在于提供商的 `/models` 响应中（不区分大小写匹配），Hakata 会自动选中它。
2. 否则，Hakata 会选择 `/models` 返回的**第一个模型**。
3. 您随时可以从下拉列表中选择其他模型，或直接输入端点支持的任意模型 ID——即使 `/models` 未列出该模型。

---

## 基础 URL 推导规则

Hakata 会根据您输入的**基础 URL** 一致地推导出聊天、模型列表和音频端点地址：

- **裸主机地址（不含路径）：** 自动补全 OpenAI 风格的 `/v1` 前缀。
  - `http://localhost:11434` → `http://localhost:11434/v1/chat/completions` 与 `http://localhost:11434/v1/models`
- **带路径的基础 URL（或已以 `/v1` 结尾）：** 直接追加 `/chat/completions` 和 `/models`，不会重复插入 `/v1`。
  - `https://generativelanguage.googleapis.com/v1beta/openai` → `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions`
  - `https://gateway.example.com/v3/compat` → `https://gateway.example.com/v3/compat/chat/completions`
- **完整的 `/chat/completions` URL：** 聊天请求会按原样使用；查询 `/models` 时则会自动回退截取其兼容基础路径。
- **自动净化：** 在发送任何请求前，系统会自动剥离查询字符串（`?…`）、片段（`#…`）、路径中百分号编码的 `?`/`#` 序列以及内嵌 URL 凭据（`user:pass@`），防止从控制台粘贴的令牌泄露到请求 URL 或日志中。
- **音频端点：** 除非在 **设置 → 语音** 中手动覆盖，否则 `/audio/transcriptions` 与 `/audio/speech` 会遵循相同规则（若聊天基础 URL 以 `/compat` 结尾，还会自动去除末尾的 `/compat` 段）。

---

## 凭据传输安全（HTTPS 与本地 IP 保护）

Hakata 在建立任何连接前，都会通过 `CredentialGuardedHandler` 对每个提供商请求执行严格的传输安全检查：

:::warning[严禁通过明文 HTTP 或向私有/局域网 IP 发送凭据]
Hakata **拒绝**将携带凭据（`Authorization` / API 密钥、`X-Api-Key`、`Api-Key`、`Cookie` 或 `X-Auth-Token`）的请求发送至：
- 任何明文 **`http://`** 地址
- 任何**回环、私有、链路本地、CGNAT 或保留的局域网地址**

直连携带凭据时，目标地址**必须使用 `https://`** 且只能解析为**公网 IP 地址**。通过已配置的代理路由时，目标 URL 也必须使用 **`https://`** 且不得指向本地主机。
:::

**在不使用 HTTPS 的情况下连接本地或局域网服务器：**
请将 **API 密钥** 留空（并且不要添加携带凭据的自定义请求头）。无密钥请求会使用独立的无凭据 HTTP 连接池，因此 `http://localhost:11434/v1`、`http://127.0.0.1:1234/v1` 或无密钥局域网服务器均可直接使用。如果您的本地或局域网网关需要认证，请使用受操作系统信任的证书配置 TLS（`https://`），而不要通过明文 HTTP 发送密钥。

---

## 管理多个提供商

**设置 → 提供商** 中的每张提供商卡片均支持以下操作：

- **主服务商：** 列表中的第一个提供商会自动显示 **主服务商** 徽章。任何未显式指定提供商的档位（**基础**、**标准**、**最佳**）、**快速翻译**、**词汇解析**或**语音**插槽都将默认回退到主服务商。
- **测试连接：** 点击单张提供商卡片上的试管图标可单独探测该提供商，或点击顶部的 **测试** 按钮一次性测试所有已配置的提供商。
- **每百万 token 单价（云端提供商）：** 填入**输入**（`↑`）与**输出**（`↓`）的每百万 token 价格，以便 Hakata 在主窗口底部状态栏和历史侧边栏中统计翻译费用。如果提供商在 `/models` 接口中公布了价格，Hakata 会自动填充；否则您可以点击 **查看价格 ↗**（部分预设提供文档链接），或在“设置”或底部用量浮窗中手动编辑单价。
- **附加模型：** 在任意提供商卡片上展开 **附加模型**，即可添加 `/models` 未列出但该端点支持的模型 ID。这些 ID 会出现在 **设置 → 模型** 的档位选择器以及主窗口顶部的快速切换器中。

---

## 高级网络（代理与自定义请求头）

在 **设置 → 提供商** 底部展开 **高级网络**，可配置所有提供商请求共用的全局网络选项：

### HTTP 代理

如果您的网络环境需要代理，请填写代理 URL；需要直连时留空即可。

- **支持的协议：** `http://`、`https://`、`socks4://`、`socks4a://` 和 `socks5://`（例如 `http://127.0.0.1:8080` 或 `socks5://127.0.0.1:1080`）。
- **代理 URL 中的凭据：** 内嵌凭据的 `http://user:pass@host:port` 代理 URL 会被校验规则**拒绝**。
- **回环地址绕过：** 发往 `localhost`、`127.0.0.1`、`[::1]` 和 `*.localhost` 的流量会自动绕过代理，确保本地 Ollama 与 LM Studio 服务器始终可达。
- **环境变量：** 当 Hakata 的代理字段留空时，系统会刻意忽略环境中的系统/环境代理变量（例如 `HTTPS_PROXY`），以确保携带凭据的连接始终经过 Hakata 自身的目标地址校验。

### 自定义请求头

为提供商请求添加额外的 HTTP 请求头（例如用于 OpenRouter 来源标识的 `HTTP-Referer` 和 `X-Title`）。

- 传输帧、连接控制与主机请求头（`Host`、`Content-Length`、`Content-Type`、`Transfer-Encoding`、`Connection`、`Keep-Alive`、`Upgrade`、`TE`、`Trailer`、`Proxy-Authorization`、`Proxy-Connection` 和 `Authorization`）不允许作为自定义请求头设置。
- 名称中包含 `key` 或 `token` 的请求头，其值会在 Hakata 诊断日志中被自动脱敏。

---

## 相关指南

- 在[模型与质量档位](/docs/translation/models-and-tiers)中为质量档位分配提供商和模型。
- 在[语音听写与朗读](/docs/speech-and-history/speech-and-dictation)中配置语音转写和朗读端点。
- 在[加密与隐私](/docs/security-and-updates/encryption-and-privacy)中了解 API 密钥如何在磁盘上加密存储。
- 在[故障排查](/docs/reference/troubleshooting)中解决 HTTP 或模型加载错误。
