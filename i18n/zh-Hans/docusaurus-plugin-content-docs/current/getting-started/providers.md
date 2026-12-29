---
title: 提供商
sidebar_position: 3
description: 添加提供商、Base URL 的用法、为什么 API 密钥需要 HTTPS、单价、代理和自定义请求头。
---

# 提供商

提供商就是 Hakata 把文本发过去的服务器：云端 API、聚合平台，或 Ollama 这样的本地服务。它需要支持 OpenAI 兼容的 `/chat/completions` API。

在 **设置 → 提供商**（`Ctrl+,`，macOS 上为 `Cmd+,`）中添加提供商。可以添加多个，并为每个质量档位、快速翻译、词汇解析和语音分别选择提供商和模型。

![设置中的提供商标签页](/img/docs/zh-Hans/settings-providers.webp)

## 内置预设

**快速添加** 栏（配置向导第 2 步里也有）会自动填好地址。

| 预设 | 基础 URL | 推荐模型 | API 密钥 |
| --- | --- | --- | --- |
| OpenAI | `https://api.openai.com/v1` | `gpt-6.2-sol` | 必填 |
| OpenRouter | `https://openrouter.ai/api/v1` | `google/gemini-3.8-flash` | 必填 |
| Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.8-flash` | 必填 |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-flash` | 必填 |
| Ollama（本地） | `http://localhost:11434/v1` | `gemma4:12b` | 可选 |
| LM Studio（本地） | `http://localhost:1234/v1` | 列表中第一个 | 可选 |
| 自定义 | 你自己的地址 | 列表中第一个，或手动输入 | 本地服务可选 |

测试连接或加载模型时，如果提供商的 `/models` 列表里有推荐模型（不区分大小写），Hakata 会选中它，否则选列表里第一个。你可以改选别的，也可以输入服务器接受的任何模型 ID，列表里没有的也行。

## 基础 URL

Hakata 根据 **基础 URL** 拼出聊天、模型列表和语音的地址。

| 你输入的地址 | 聊天请求发往 |
| --- | --- |
| `http://localhost:11434` | `http://localhost:11434/v1/chat/completions` |
| `https://generativelanguage.googleapis.com/v1beta/openai` | `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions` |
| `https://gateway.example.com/v3/compat` | `https://gateway.example.com/v3/compat/chat/completions` |

地址没有路径时会加上 `/v1`。有路径时只追加 `/chat/completions` 或 `/models`。填完整的 `.../chat/completions` 地址也可以：聊天时原样使用，加载模型时去掉这一段。

`?` 或 `#` 之后的所有内容（包括路径中百分号编码的 `?` 和 `#`），以及 `user:pass@` 部分，都会在发送前去掉。和地址一起误粘贴进来的令牌不会出现在请求或日志里。

语音使用 `/audio/transcriptions` 和 `/audio/speech`，拼法相同，只是末尾的 `/compat` 会被去掉。要用别的地址，请在 **设置 → 语音** 中指定。

## API 密钥与 HTTPS

:::warning[密钥不会通过明文 HTTP 发送，也不会发往本地地址]
请求带有 API 密钥，或带有 `Authorization`、`X-Api-Key`、`Api-Key`、`Cookie`、`X-Auth-Token` 请求头时，就算作携带凭据。Hakata 不会把这样的请求发往：

- `http://` 地址；
- 本机或内网（回环、局域网、链路本地、CGNAT 和其他保留网段），即使用的是 `https://`。

不走代理时，地址必须使用 `https://`，并且只解析到公网 IP 地址。走代理时，地址必须使用 `https://`，并且不能指向本地主机。
:::

连接本地服务时，把 **API 密钥** 留空，也不要添加带凭据的请求头。这样 `http://localhost:11434/v1`、`http://127.0.0.1:1234/v1` 或局域网里的服务器马上就能用。如果本地服务器一定要密钥，直连是不通的，请在服务器上为 Hakata 关掉身份验证。

## 多个提供商

列表中第一个提供商标记为 **主服务商**。没有单独指定提供商的质量档位、快速翻译、词汇解析和语音设置都用它。

提供商卡片上的试管图标用于检查这一个提供商。顶部的 **测试** 按钮检查全部。

如果端点支持某个模型，但 `/models` 没有列出它，请在提供商卡片的 **附加模型** 中添加它的 ID。之后它会出现在 **设置 → 模型** 和主窗口顶部的模型切换器里。

## 单价

对云端提供商，可以填写每 100 万 token 的 **请求**（`↑`）和 **响应**（`↓`）价格。Hakata 用它们计算翻译花了多少钱，显示在主窗口底部和历史记录中。

如果 `/models` 返回了价格，会自动填好。否则请在设置里，或在窗口底部的用量弹窗里填写。部分预设有 **查看价格 ↗** 链接，指向提供商的价目表。

## 代理和自定义请求头

两者都在 **设置 → 提供商** 底部的 **高级网络** 中，对所有提供商生效。

### HTTP 代理

留空表示直连。这时 Hakata 会忽略 `HTTPS_PROXY` 之类的系统代理变量。

代理地址可以用 `http://`、`https://`、`socks4://`、`socks4a://` 或 `socks5://` 开头，例如 `socks5://127.0.0.1:1080`。地址里带用户名和密码的 `http://` 代理（`http://user:pass@host:port`）会被拒绝。

发往 `localhost`、`127.0.0.1`、`[::1]` 和 `*.localhost` 的请求不走代理，所以本地的 Ollama 和 LM Studio 照常可用。

### 自定义请求头

这些请求头会加到每个发给提供商的请求上。例如 OpenRouter 用 `HTTP-Referer` 和 `X-Title` 识别应用。

不能设置 `Host`、`Content-Length`、`Content-Type`、`Transfer-Encoding`、`Connection`、`Keep-Alive`、`Upgrade`、`TE`、`Trailer`、`Proxy-Authorization`、`Proxy-Connection` 和 `Authorization`。名称里含有 `key` 或 `token` 的请求头，其值在日志中会被隐藏。
