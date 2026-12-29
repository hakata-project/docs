---
title: プロバイダー
sidebar_position: 3
description: プロバイダーの追加、ベース URL の扱い、API キーに HTTPS が必要な理由、料金、プロキシ、カスタムヘッダー。
---

# プロバイダー

プロバイダーは、Hakata がテキストを送る先のサーバーです。クラウド API、アグリゲーター、Ollama のようなローカルサーバーが使えます。OpenAI 互換の `/chat/completions` API に対応している必要があります。

プロバイダーは **設定 → プロバイダー**（`Ctrl+,`、macOS では `Cmd+,`）で追加します。複数登録して、品質ティア、クイック翻訳、語句のニュアンス、音声のそれぞれに別のプロバイダーとモデルを選べます。

![設定のプロバイダータブ](/img/docs/ja/settings-providers.webp)

## 組み込みプリセット

**クイック追加** バー（セットアップウィザードのステップ 2 にもあります）を使うと、アドレスが自動で入力されます。

| プリセット | ベース URL | 推奨モデル | API キー |
| --- | --- | --- | --- |
| OpenAI | `https://api.openai.com/v1` | `gpt-6.2-sol` | 必須 |
| OpenRouter | `https://openrouter.ai/api/v1` | `google/gemini-3.8-flash` | 必須 |
| Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.8-flash` | 必須 |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-flash` | 必須 |
| Ollama（ローカル） | `http://localhost:11434/v1` | `gemma4:12b` | 任意 |
| LM Studio（ローカル） | `http://localhost:1234/v1` | 一覧の先頭 | 任意 |
| カスタム | 任意のアドレス | 一覧の先頭、または手入力 | ローカルサーバーでは任意 |

接続をテストするかモデルを読み込むと、プロバイダーの `/models` 一覧に推奨モデルがあれば、そのモデルが選ばれます（大文字と小文字は区別しません）。なければ一覧の先頭のモデルが選ばれます。別のモデルを選んでもかまいません。サーバーが受け付けるモデル ID なら、一覧にないものも入力できます。

## ベース URL

チャット、モデル一覧、音声のアドレスは、**ベース URL** から組み立てられます。

| 入力する値 | チャットリクエストの送信先 |
| --- | --- |
| `http://localhost:11434` | `http://localhost:11434/v1/chat/completions` |
| `https://generativelanguage.googleapis.com/v1beta/openai` | `https://generativelanguage.googleapis.com/v1beta/openai/chat/completions` |
| `https://gateway.example.com/v3/compat` | `https://gateway.example.com/v3/compat/chat/completions` |

アドレスにパスがなければ `/v1` を付け足します。パスがあれば、`/chat/completions` か `/models` だけを末尾に付けます。`.../chat/completions` まで含む完全なアドレスも使えます。チャットではそのまま使い、モデルを読み込むときは短くします。

`?` や `#` より後ろの部分（パス内のパーセントエンコードされたものも含む）と、`user:pass@` の部分は、送信前に取り除かれます。アドレスと一緒にトークンを貼り付けても、リクエストやログには残りません。

音声では `/audio/transcriptions` と `/audio/speech` を使います。組み立て方は同じですが、末尾の `/compat` は取り除きます。別のアドレスを使う場合は **設定 → 音声** で指定してください。

## API キーと HTTPS

:::warning[平文の HTTP やローカルアドレスにはキーを送りません]
API キー、または `Authorization`、`X-Api-Key`、`Api-Key`、`Cookie`、`X-Auth-Token` ヘッダーを含むリクエストは、認証情報ありと見なされます。Hakata はこうしたリクエストを次の宛先には送りません。

- `http://` のアドレス
- このコンピューターやプライベートネットワーク（ループバック、LAN、リンクローカル、CGNAT、その他の予約済み範囲）。`https://` でも送りません

プロキシを使わない場合、アドレスは `https://` で、名前解決の結果がすべてパブリック IP アドレスでなければなりません。プロキシを使う場合は、`https://` で、ローカルホストを指していない必要があります。
:::

ローカルサーバーを使う場合は、**API キー** を空欄にし、認証情報を含むヘッダーも追加しないでください。そうすれば `http://localhost:11434/v1`、`http://127.0.0.1:1234/v1`、LAN 上のサーバーがそのまま使えます。ローカルサーバーがキーを要求する場合、直接接続はできません。Hakata 向けには認証をオフにしてください。

## 複数のプロバイダー

一覧の先頭のプロバイダーには **メイン** のマークが付きます。品質ティア、クイック翻訳、語句のニュアンス、音声の設定でプロバイダーを指定していないものは、このプロバイダーを使います。

プロバイダーカードの試験管アイコンは、そのプロバイダーを確認します。上部の **テスト** は、すべてのプロバイダーを確認します。

エンドポイントが対応しているのに `/models` の一覧にないモデルは、プロバイダーカードの **追加モデル** に ID を登録します。登録したモデルは、**設定 → モデル** と、メインウィンドウ上部のモデル切り替えに表示されます。

## 料金

クラウドプロバイダーでは、100 万トークンあたりの **入力**（`↑`）と **出力**（`↓`）の価格を入力できます。この価格をもとに、翻訳にかかった費用をメインウィンドウの下部と履歴に表示します。

`/models` に価格が含まれていれば、自動で入力されます。含まれていなければ、設定画面か、ウィンドウ下部の使用量のポップアップで入力してください。一部のプリセットには、プロバイダーの料金表を開く **料金を見る ↗** リンクがあります。

## プロキシとカスタムヘッダー

どちらも **設定 → プロバイダー** の下部にある **高度なネットワーク設定** にあり、すべてのプロバイダーに適用されます。

### HTTP プロキシ

直接接続する場合は、欄を空にしておきます。この場合、`HTTPS_PROXY` などのシステムのプロキシ変数は無視されます。

プロキシのアドレスは `http://`、`https://`、`socks4://`、`socks4a://`、`socks5://` で始められます（例: `socks5://127.0.0.1:1080`）。アドレスにログイン名とパスワードを含む `http://` プロキシ（`http://user:pass@host:port`）は使えません。

`localhost`、`127.0.0.1`、`[::1]`、`*.localhost` へのリクエストはプロキシを通らないので、ローカルの Ollama や LM Studio にはそのまま接続できます。

### カスタムヘッダー

ここに指定したヘッダーは、プロバイダーへのすべてのリクエストに付きます。たとえば OpenRouter は、`HTTP-Referer` と `X-Title` でアプリを識別します。

`Host`、`Content-Length`、`Content-Type`、`Transfer-Encoding`、`Connection`、`Keep-Alive`、`Upgrade`、`TE`、`Trailer`、`Proxy-Authorization`、`Proxy-Connection`、`Authorization` は設定できません。名前に `key` や `token` を含むヘッダーは、ログで値が伏せられます。
