---
title: SecretGuard
sidebar_position: 1
description: Hakata 发送文本前如何检查其中的密钥和密码，发现之后你可以怎么处理。
---

# SecretGuard

SecretGuard 查找你可能无意中粘贴进来的密钥、令牌和密码。文本发给翻译模型或云端语音服务之前，它先在你的电脑上检查一遍。

## 检查哪些内容

设置在 **设置 → 安全 → 密钥与令牌保护**。两个开关默认都是开的。

- **在快速翻译中保护敏感信息：** [弹窗](/docs/quick-translate/overview-and-triggers)、**翻译并粘贴结果** 和[上下文](/docs/quick-translate/context-and-replies)。
- **在主窗口与 TTS 中保护敏感信息：** 主窗口中的翻译；**备选译文**、**词汇解析**、**回译** 和 **用 AI 调整短语**（原文和译文都检查）；朗读和音频导出。已经保存在磁盘上的音频直接播放，不发任何请求。

## 灵敏度

**检测灵敏度** 有三个级别。

| 级别 | 能发现什么 |
| --- | --- |
| **标准**（默认） | API 密钥（OpenAI、Anthropic、OpenRouter、Gemini/Google、Hugging Face、Groq 等）、`Bearer` / `Authorization` 请求头、JWT、JWE、PASETO、会话令牌和 Cookie、私钥（PEM、OpenSSH、PGP、PuTTY、Age）、Fernet、Vault、SaaS 和软件包仓库的令牌、数据库连接字符串、`curl` 的凭据参数、带 `user:pass@` 或敏感参数的 URL、`.npmrc`、`.netrc` 和 Docker 认证条目、password、token、key 之类词语旁边的值（支持多种语言），以及长随机字符串 |
| **严格** | 以上全部，外加银行卡号（做 Luhn 校验）、加密货币钱包私钥（Bitcoin WIF，以及带上下文的 `0x` + 64 位十六进制），并对可疑字符串用更严的阈值 |
| **关闭** | 任何地方都不检查 |

明显的占位符（如 `<YOUR_API_KEY>`、`changeme`、`REDACTED` 或 `sk-xxxx…`）和普通代码会被忽略。

## 发现之后

翻译停下来，警告中显示敏感信息的类型和打码后的预览，如 `sk-p…7890`。密码、银行卡号和私钥显示为 `••••`。

![带四个按钮的 SecretGuard 警告](/img/docs/zh-Hans/secret.webp)

| 按钮 | 做什么 | 是否存入历史记录 |
| --- | --- | --- |
| **清空** | 清空原文框 | 否 |
| **安全翻译** | 把每处敏感信息换成随机占位符（`⟪SECRET_<nonce>_N⟫`），模型只看到占位符，Hakata 再把原值填回译文 | 从不 |
| **脱敏并翻译** | 把原文框里的敏感信息永久替换为 `[REDACTED]`，然后翻译 | 是，不含敏感信息 |
| **仍然翻译** | 这一次把这段文本原样发送 | 从不 |

如果文本里除了敏感信息什么都没有，或者检查没有完成（文本超过 262,144 个字符，或某条规则超时），就不提供 **安全翻译** 和 **脱敏并翻译**。

用 **仍然翻译** 或 **安全翻译** 得到的译文从不写入历史记录，所以敏感信息不会进入 `history.db`。token 数和费用照常累计。

### 上下文中的敏感信息

在快速翻译中，[上下文](/docs/quick-translate/context-and-replies)里发现的敏感信息会在发送前替换为 `[REDACTED]`，并显示 `已屏蔽上下文中的敏感信息（N 处）。`。如果上下文无法完整检查，就不会发送。

## 本地提供商

开启 **本地提供商跳过敏感信息检查**（默认关闭）后，当提供商在本机上（`localhost`、`*.localhost`、`127.0.0.1`、`[::1]`），例如 Ollama 或 LM Studio 时，文本直接放行。

只要请求的任何一部分发往别处，检查就照常进行。比如语言检测或音译用的是云端的 **基础** 模型，检查就不会关闭。
