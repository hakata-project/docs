---
title: CLI・環境変数・ファイルの場所
sidebar_position: 3
description: コマンドラインフラグ、HAKATA_HOME 環境変数、Windows・Linux・macOS の既定プロファイルデータパス、およびプロファイルフォルダー内のファイル一覧を解説します。
---

# CLI・環境変数・ファイルの場所

## コマンドラインフラグ

Hakata をターミナル、デスクトップショートカット、または Wayland コンポジターのキーバインドから起動する際、次のコマンドラインフラグを使用できます。

| フラグ | 説明 |
| --- | --- |
| `--profile <name>`<br />`--profile=<name>` | 起動時の `active-profile` ポインターを変更せずに、指定したプロファイルを独立したウィンドウで起動または前面表示します。複数プロファイルを並べて実行できます（1 プロファイルにつき 1 インスタンス）。`<name>` が存在しない場合はアクティブプロファイルにフォールバックします。`HAKATA_HOME` 設定時は無視されます。 |
| `--quick-translate` | クイック翻訳を即座に起動します（対象プロファイルで実行中のインスタンスがある場合はクイック翻訳を開くよう通知して終了コード `0` で終了します）。Global Shortcuts ポータルがない Linux Wayland コンポジター向けに設計されています。 |
| `--tray`<br />`--minimized`<br />`--hidden` | この起動時にシステムトレイ／macOS メニューバーへ最小化した状態で開始します（少なくとも 1 つのプロバイダーが設定されている場合）。**トレイアイコンを表示** がオフでも、このセッションではトレイアイコンを強制表示します。 |

### 単一インスタンスの動作

Hakata は **プロファイルディレクトリごとに 1 つの実行インスタンス** のみを許可します（Windows では名前付きカーネルミューテックス、Linux/macOS では排他的な `app.lock` ファイルを使用）。

- すでに実行中のプロファイルを起動すると、既存のウィンドウを前面に表示し（`--quick-translate` が渡された場合はクイック翻訳を起動し）て終了します。
- 複数のプロファイルが存在し、既定／アクティブなプロファイルがすでに開いている状態で `--profile` を付けずに Hakata を起動すると、**プロファイルを選択** ダイアログが開き、別のワークスペースを開くか既存ウィンドウを前面表示できます。

---

## 環境変数

### `HAKATA_HOME`（ディレクトリモード）

`HAKATA_HOME` を設定すると、Hakata は **ディレクトリモード** に切り替わります。

```bash
HAKATA_HOME=/path/to/my-hakata-data hakata
```

ディレクトリモードでは次のように動作します。

- 配下に `profiles/<name>/` 階層を作らず、`HAKATA_HOME` のパスを**そのまま**アクティブなプロファイルデータフォルダー（`settings.json`、`history.db`、`history.key`、`logs/` 等）として使用します。
- そのプロセスでは `--profile` とマルチプロファイルピッカーが無効になります。
- **Unix 権限ガード（終了コード `3`）:** Linux および macOS では、既存の `HAKATA_HOME` ディレクトリがグループ書き込み可能、他ユーザー書き込み可能、または現在のユーザーで書き込み不可である場合、共有ディレクトリ内で他のローカルユーザーが `settings.json` や `history.key` をすり替えるのを防ぐため起動を拒否し、`stderr` にエラーを出力して終了コード **`3`** で終了します。

---

## プロファイルデータの場所

既定では、ベースディレクトリに `active-profile` ポインターファイルを保存し、`default` を含むすべてのワークスペースを `` `profiles/<name>/` `` 配下に配置します。

| プラットフォーム | 既定の `default` プロファイルパス | ベースディレクトリ |
| --- | --- | --- |
| **Windows** | `%AppData%\hakata\profiles\default\` | `%AppData%\hakata\` |
| **Linux** | `~/.config/hakata/profiles/default/` | `~/.config/hakata/` |
| **macOS** | `~/Library/Application Support/hakata/profiles/default/` | `~/Library/Application Support/hakata/` |

**設定 → プロファイル → フォルダーを開く** から、任意のプロファイルのフォルダーを直接開けます。

---

## プロファイルフォルダー内のファイル

| ファイル / フォルダー | 用途と暗号化 |
| --- | --- |
| `settings.json` | プロファイル設定、プロバイダー、暗号化済み API キー、プリセット、用語集ルール。`history.key` を用いて **AES-256-GCM** で保存時暗号化されます。 |
| `history.db` | 最大 **200** 件の履歴項目と累計利用額を保持する、AES-256-GCM で暗号化された SQLite スナップショット。 |
| `history.key` | プロファイルごとの 32 バイトデータ暗号化キー（Windows DPAPI、macOS キーチェーン + AES-256-GCM、Linux では所有者のみの `0600` ファイル、パスワード保護時は `pwd:v2:` PBKDF2-SHA256 で保護）。 |
| `models-cache.json` | 取得した `/models` および音声モデルカタログの期限付きキャッシュ（TTL 24 時間）。プロファイルキーがロック解除されている場合は暗号化されます。 |
| `sound-cache/` | コンテンツハッシュの HMAC で命名された AES-256-GCM 暗号化済み読み上げ音声クリップ（お気に入り項目と最新 `N` 件［既定 `20`］を保持）。 |
| `logs/` | 診断ログ（`hakata.log` および任意の `requests.log`）。ログレベルとマスキング動作については [トラブルシューティング](/docs/reference/troubleshooting) を参照してください。 |
| `app.lock` | Linux と macOS における単一インスタンス用のアドバイザリファイルロック（Windows には存在しません）。 |
