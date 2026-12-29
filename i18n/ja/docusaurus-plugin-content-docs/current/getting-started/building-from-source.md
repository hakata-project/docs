---
title: ソースからのビルド
sidebar_position: 4
description: .NET 10 SDK で Hakata をソースからビルド、実行、テストする方法。
---

# ソースからのビルド

[.NET 10 SDK](https://dotnet.microsoft.com/) と Git が必要です。Linux で音声機能を使うには、`libasound2` と `libsndfile1`（ディストリビューションによっては `alsa-lib` と `libsndfile`）も必要です。インストールのコマンドは[インストール](/docs/getting-started/installation)に載っています。

## クローンして実行する

```bash
git clone https://github.com/hakata-project/hakata.git
cd hakata
dotnet run --project src/hakata
```

Hakata 自体のコマンドラインフラグは `--` の後に指定します。

```bash
dotnet run --project src/hakata -- --profile work
```

フラグと `HAKATA_HOME` 変数は [CLI・環境変数](/docs/reference/cli-and-environment)にまとめてあります。開発用のプロファイルを普段使いのものと分けるには、`HAKATA_HOME` が便利です。

:::note[macOS のマイク]
`dotnet run` は `.app` バンドルのない実行ファイルを起動します。そのため macOS はマイクの許可を求めず、音声入力は使えません。音声入力にはパッケージ化された `.app` が必要です。翻訳と読み上げは通常どおり動作します。
:::

## テスト

テストは `tests/Hakata.Tests` にあり、xUnit v3 と Avalonia.Headless.XUnit を使っています。プルリクエストを出す前に実行してください。

```bash
dotnet test tests/Hakata.Tests
```

## 単一ファイルのビルド

CI が作るものと同じビルドです。`<rid>` は `win-x64`、`linux-x64`、`osx-arm64`、`osx-x64` のいずれかに置き換えてください。

```bash
dotnet publish src/hakata/hakata.csproj \
  --configuration Release \
  --runtime <rid> \
  --self-contained true \
  -p:PublishSingleFile=true \
  -p:IncludeNativeLibrariesForSelfExtract=true
```

Linux と Windows では、KDE Plasma 用の KWin スクリプト（`integrations/kwin-script/contents/`）と GNOME Shell 拡張機能（`integrations/gnome-shell-extension/`）も出力先にコピーされます。そのため、ソースからビルドしたものでも Wayland 統合が使えます。
