---
title: インストール
sidebar_position: 1
description: Windows、Linux（AppImage、X11、Wayland）、macOS における Hakata のシステム要件とインストール手順。
---

# インストール

Hakata は **Windows**、**Linux**、**macOS** 向けの自己完結型デスクトップビルドとして配布されています。いずれのビルド済みパッケージも、別途 .NET ランタイムをインストールする必要はありません。

:::info[公式配布チャネル]
ビルド済みリリースは [GitHub Releases](https://github.com/hakata-project/hakata/releases/latest) でのみ公開されています。現時点では、公式の `winget`、`scoop`、Homebrew フォーミュラは提供していません。
:::

## システム要件

| プラットフォーム | OS 要件 | アーキテクチャ | 音声・デスクトップに関する備考 |
| --- | --- | --- | --- |
| **Windows** | Windows 10 以降 | `x64` | Windows 標準のオーディオとグローバルホットキーがそのまま動作 |
| **Linux** | モダンな Linux ディストリビューション | `x64` | X11 とネイティブ Wayland に対応。音声機能には `libasound2` と `libsndfile1` が必要 |
| **macOS** | macOS 15 以降 | Apple Silicon (`arm64`) および Intel (`x64`) | ネイティブ CoreAudio。アドホック署名ビルドのため初回起動時に「プライバシーとセキュリティ」での許可が必要 |

また、クラウド API（OpenAI、OpenRouter、Gemini、DeepSeek など）またはローカルサーバー（Ollama、LM Studio など）の、少なくとも 1 つの **OpenAI 互換 `/chat/completions` エンドポイント**が必要です。対応プリセットと URL ルールについては [プロバイダー](/docs/getting-started/providers) を参照してください。

---

## Windows

1. [最新リリース](https://github.com/hakata-project/hakata/releases/latest)から Windows 用のいずれかのアセットをダウンロードします。
   - **`Hakata-win-Setup.exe`** *（推奨）* — Velopack インストーラーによりユーザープロファイル配下にインストールされ、**自動インプレース更新**に対応します。管理者権限は不要です。
   - **`Hakata-<version>-win-x64-portable.zip`** — `.portable` マーカーファイルを含み、`Update.exe` を含まないポータブルアーカイブです。`HAKATA_HOME` でリダイレクトしない限り、設定と履歴は通常のプロファイルごとに保存されます。
2. `Hakata-win-Setup.exe` を実行します（ポータブル版の場合は `.zip` を展開して `hakata.exe` を起動します）。

:::tip[ポータブル版のアップデート動作]
ポータブルビルドでも既定では新しいリリースの確認を行いますが、その場での自動更新はできません。代わりに Hakata がリリースページを開くので、新しいアーカイブを `SHA256SUMS.txt` で検証してから既存のフォルダーへ上書き展開してください。詳細は [アップデートと Hakata Midnight](/docs/security-and-updates/updates-and-midnight) を参照してください。
:::

---

## Linux

`x64` Linux 向けの Hakata は、**X11** と **ネイティブ Wayland** の両方に対応した自己完結型の **AppImage**（`Hakata.AppImage`）として配布されています。

1. [最新リリース](https://github.com/hakata-project/hakata/releases/latest)から `Hakata.AppImage` をダウンロードします。
2. 実行権限を付与して起動します。

   ```bash
   chmod +x Hakata.AppImage
   ./Hakata.AppImage
   ```

### 音声機能の依存パッケージ（`libasound2` と `libsndfile1`）

Linux で音声入力（STT）や読み上げ再生（TTS）を使う場合、Hakata は ALSA 経由で PulseAudio または PipeWire に音声をルーティングし、圧縮形式のデコードに `libsndfile` を使用します。両方のシステムパッケージがインストールされていることを確認してください。

- **Debian / Ubuntu / Linux Mint:**
  ```bash
  sudo apt update && sudo apt install -y libasound2 libsndfile1
  ```
- **Fedora / RHEL 系:**
  ```bash
  sudo dnf install alsa-lib libsndfile
  ```
- **Arch Linux:**
  ```bash
  sudo pacman -S alsa-lib libsndfile
  ```

### AppImage の自動アップデート

`Hakata.AppImage` は、以下の条件を満たす場合に自動インプレース更新に対応します。

- AppImage が現在のユーザーで**書き込み可能なディレクトリ**（例: `~/Applications/Hakata.AppImage`）に配置されていること。
- Hakata を `root` 権限で実行して**いない**こと。

AppImage が読み取り専用の場所に置かれている場合や `root` で起動された場合は、GitHub Releases へのリンク表示のみの通知にフォールバックします。

### X11 と Wayland に関する補足

- **X11 セッション**（Linux Mint Cinnamon や標準の Xorg デスクトップなど）: グローバルホットキー（`Ctrl+Alt+T`、`Ctrl+Alt+J`）と `Ctrl+C` 2 回押しがそのまま動作します。
- **KDE Plasma 6（Wayland）:** グローバルホットキー（`org.freedesktop.portal.GlobalShortcuts` 経由）、`Ctrl+C` 2 回押し、自動貼り付け（`org.freedesktop.portal.RemoteDesktop`）、カーソル付近へのポップアップ表示、ピン留めが標準で動作します。初めてポップアップをピン留めすると、`~/.config/kwinrulesrc` に KWin ウィンドウルール（`hakata-quick-translate`）が書き込まれ、フルスクリーンウィンドウの上にも最前面表示されるようになります。
- **GNOME 49 および 50（Wayland）:** **設定 → クイック翻訳**（またはセットアップウィザードのステップ 3）を開いて **統合をインストール** をクリックし、その後**一度ログアウトして再ログイン**してください。これにより、同梱の GNOME Shell ブリッジ拡張機能（`hakata-shell-bridge@regularentropy.github.io`）と `hakata.desktop` がインストールされます。
- **その他の Wayland コンポジター:** 使用しているコンポジターが Global Shortcuts ポータルやクリップボードの `data-control` を公開していない場合は、コンポジターのショートカット設定に `hakata --quick-translate`（`hakata` が `PATH` に通っていない場合は `/path/to/Hakata.AppImage --quick-translate` のような AppImage のフルパス）を直接割り当ててください。

プラットフォームごとの詳細な動作、権限、トラブルシューティングについては [Wayland と macOS 統合](/docs/quick-translate/wayland-and-macos) を参照してください。

---

## macOS

ビルド済みの macOS 版は、**Apple Silicon**（`osx-arm64`）および **Intel**（`osx-x64`）上の **macOS 15 以降**を対象としています。

1. [最新リリース](https://github.com/hakata-project/hakata/releases/latest)からご使用の Mac に合ったパッケージをダウンロードします。
   - **Apple Silicon:** `Hakata-osx-arm64-Setup.pkg`（または `Hakata-osx-arm64-Portable.zip`）
   - **Intel:** `Hakata-osx-x64-Setup.pkg`（または `Hakata-osx-x64-Portable.zip`）
2. `.pkg` インストーラーを実行します（`-Portable.zip` の場合はアーカイブを展開して `Hakata.app` を **アプリケーション** フォルダーに移動します）。

### 初回起動とアドホックコード署名

Hakata の macOS リリースバイナリは Apple Developer ID 証明書による公証ではなく**アドホック署名**されています。そのため初回起動時に macOS Gatekeeper によって起動がブロックされる場合があります。

1. 一度 `Hakata` を開こうとします。
2. **システム設定 → プライバシーとセキュリティ** を開き、セキュリティセクションへスクロールして Hakata の通知の横にある **このまま開く** をクリックします。

### オーディオおよび任意の macOS 権限

- **オーディオ:** Hakata は macOS の **CoreAudio** をネイティブに利用するため、追加のオーディオパッケージは不要です。
- **アクセシビリティ（任意）:** クイック翻訳で他のアプリから選択テキストを自動取得し、翻訳結果を直接貼り付けたい場合にのみ必要です。アクセシビリティ権限がない場合、Hakata は代わりに翻訳結果をクリップボードへコピーします。
- **マイク（任意）:** 原文ツールバーからの音声入力（ディクテーション）に必要です。macOS がシステムのマイク権限プロンプトを表示するのは、`Info.plist` に `NSMicrophoneUsageDescription` を含むパッケージ化された `.app` バンドルから実行された場合のみです。

どちらの権限も、[初回セットアップ](/docs/getting-started/first-run-setup) ウィザードのステップ 3、または後から **設定 → クイック翻訳** と **設定 → 音声** で状態確認や許可を行えます。

---

## 次のステップ

- ガイド付きオンボーディングの [初回セットアップ](/docs/getting-started/first-run-setup) を完了する。
- [プロバイダー](/docs/getting-started/providers) でプリセット、URL 導出ルール、ローカルとクラウドのセキュリティを確認する。
- ご自身で Hakata をコンパイルする場合は [ソースからのビルド](/docs/getting-started/building-from-source) を参照してください。
