---
title: ソースからのビルド
sidebar_position: 4
description: Hakata リポジトリをクローンし、.NET 10 SDK を使ってソースからビルド・実行し、xUnit テストスイートを実行する手順。
---

# ソースからのビルド

Hakata は **AGPL-3.0-or-later** ライセンスのオープンソースソフトウェアであり、**Avalonia UI** を用いて **.NET 10**（`net10.0`）をターゲットとしています。

## 前提条件

- **[.NET 10 SDK](https://dotnet.microsoft.com/)**
- **Git**
- **Linux オーディオパッケージ（Linux のみ）:** Linux 上でソースから実行して音声入力や読み上げ再生を使う場合は、`libasound2` と `libsndfile1`（ディストリビューションによっては `alsa-lib` と `libsndfile`）をインストールしてください。パッケージコマンドは [インストール](/docs/getting-started/installation) を参照してください。

---

## クローンと実行

```bash
git clone https://github.com/hakata-project/hakata.git
cd hakata
dotnet run --project src/hakata
```

`dotnet run` 経由の実行時に Hakata の CLI フラグを渡すには、`--` の後に続けて指定します。

```bash
dotnet run --project src/hakata -- --profile work
```

対応しているコマンドラインフラグと `HAKATA_HOME` 環境変数の詳細は [CLI・環境変数・ファイルの場所](/docs/reference/cli-and-environment) を参照してください。

:::note[macOS でソースから実行する際のマイク権限]
macOS では、`dotnet run` は `.app` バンドルや `Info.plist` を持たない単体バイナリとして起動します。macOS の **マイク** 権限プロンプトを表示するには、`Info.plist` に `NSMicrophoneUsageDescription` を含むパッケージ化された `.app` バンドルから実行する必要があります。テキスト翻訳と読み上げ再生はソースからの実行でも通常どおり動作します。
:::

---

## テストの実行

Hakata のテストスイートは `tests/Hakata.Tests` にあり、**xUnit v3** と **Avalonia.Headless.XUnit** を使用しています。

```bash
dotnet test tests/Hakata.Tests
```

プルリクエストを提出する場合は、事前に `dotnet test tests/Hakata.Tests` を実行してください。

---

## デスクトップ統合と自己完結型ビルド

- **Linux Wayland ヘルパー:** macOS 以外のビルドでは、`src/hakata/hakata.csproj` が KDE Plasma 用 KWin スクリプト（`integrations/kwin-script/contents/`）と GNOME Shell ブリッジ拡張機能（`integrations/gnome-shell-extension/`）を自動的にビルド出力先へコピーするため、ソースからの実行でも Wayland 統合機能が動作します。詳細は [Wayland と macOS 統合](/docs/quick-translate/wayland-and-macos) を参照してください。
- **自己完結型パブリッシュ:** CI と同等の単一ファイル Release ビルドを作成するには、次のコマンドを実行します（`<rid>` は `win-x64`、`linux-x64`、`osx-arm64`、または `osx-x64` に置き換えてください）。

  ```bash
  dotnet publish src/hakata/hakata.csproj \
    --configuration Release \
    --runtime <rid> \
    --self-contained true \
    -p:PublishSingleFile=true \
    -p:IncludeNativeLibrariesForSelfExtract=true
  ```

---

## 次のステップ

- [初回セットアップ](/docs/getting-started/first-run-setup) を参考に最初のプロバイダーを設定する。
- [CLI・環境変数・ファイルの場所](/docs/reference/cli-and-environment) で `HAKATA_HOME` を使った分離開発プロファイルのテスト方法を確認する。
