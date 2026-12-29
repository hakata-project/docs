---
title: インストール
sidebar_position: 1
description: Windows、Linux、macOS で必要なものと、Hakata のインストール手順。
---

# インストール

Hakata は [GitHub Releases](https://github.com/hakata-project/hakata/releases/latest) からダウンロードします。公式の配布元はここだけです。公式の `winget`、`scoop`、Homebrew パッケージはありません。.NET をインストールする必要はありません。

翻訳するには[プロバイダー](/docs/getting-started/providers)も必要です。OpenAI、OpenRouter、Gemini、DeepSeek などのクラウド API か、Ollama や LM Studio などのローカルサーバーを用意してください。

## システム要件

| プラットフォーム | バージョン | アーキテクチャ | 備考 |
| --- | --- | --- | --- |
| Windows | Windows 10 以降 | `x64` | 音声とグローバルホットキーは追加の設定なしで使えます |
| Linux | 最近のディストリビューション | `x64` | X11 または Wayland。音声機能には `libasound2` と `libsndfile1` が必要です |
| macOS | macOS 15 以降 | Apple Silicon（`arm64`）または Intel（`x64`） | 一度だけ「プライバシーとセキュリティ」でアプリの実行を許可する必要があります |

## Windows

1. 次のどちらかをダウンロードします。
   - `Hakata-win-Setup.exe`（推奨）。ユーザープロファイル内にインストールされます。管理者権限は不要で、自動で更新されます。
   - `Hakata-<version>-win-x64-portable.zip`。ポータブル版です。`HAKATA_HOME` で場所を変えない限り、設定と履歴はプロファイルごとの通常の場所に保存されます。
2. インストーラーを実行します。ポータブル版の場合は、アーカイブを展開して `hakata.exe` を起動します。

:::tip[ポータブル版の更新]
ポータブル版は新しいリリースを確認できますが、自分ではインストールできません。代わりにリリースページを開きます。新しいアーカイブを `SHA256SUMS.txt` で確認してから、今のフォルダーに上書きで展開してください。詳しくは[アップデート](/docs/security-and-updates/updates-and-midnight)をご覧ください。
:::

## Linux

1. `Hakata.AppImage` をダウンロードします。
2. 実行権限を付けて起動します。

   ```bash
   chmod +x Hakata.AppImage
   ./Hakata.AppImage
   ```

### 音声機能に必要なパッケージ

音声入力と読み上げには、2 つのシステムライブラリが必要です。音声は ALSA を通じて PulseAudio か PipeWire に送られ、圧縮形式のデコードには `libsndfile` を使います。

Debian、Ubuntu、Linux Mint:

```bash
sudo apt update && sudo apt install -y libasound2 libsndfile1
```

Fedora と RHEL 系:

```bash
sudo dnf install alsa-lib libsndfile
```

Arch Linux:

```bash
sudo pacman -S alsa-lib libsndfile
```

### AppImage の更新

AppImage が書き込み可能なフォルダー（例: `~/Applications/Hakata.AppImage`）にあり、`root` で実行していなければ、自動で更新されます。それ以外の場合は、新しいバージョンがあることを知らせて GitHub Releases へのリンクを表示するだけです。

### X11 と Wayland

- X11（Linux Mint Cinnamon、素の Xorg デスクトップ）: `Ctrl+Alt+T`、`Ctrl+Alt+J`、`Ctrl+C` の 2 回押しはすぐに使えます。
- KDE Plasma 6（Wayland）: グローバルホットキー、`Ctrl+C` の 2 回押し、自動貼り付け、カーソル付近へのポップアップ表示、ピン留めがすべて使えます。ポップアップを初めてピン留めすると、フルスクリーンのウィンドウより手前に表示するために、KWin のウィンドウルール（`~/.config/kwinrulesrc` の `hakata-quick-translate`）が追加されます。
- GNOME 49 と 50（Wayland）: **設定 → クイック翻訳**（またはセットアップウィザードのステップ 3）を開いて **統合をインストール** をクリックし、ログアウトしてから再度ログインします。GNOME Shell 拡張機能 `hakata-shell-bridge@regularentropy.github.io` と `hakata.desktop` がインストールされます。
- その他の Wayland コンポジター: Global Shortcuts ポータルや `data-control` がない場合は、`hakata --quick-translate` を実行するショートカットをコンポジターに追加します。`hakata` に `PATH` が通っていなければ、`/path/to/Hakata.AppImage --quick-translate` のようにフルパスを指定してください。

詳しくは [Wayland と macOS](/docs/quick-translate/wayland-and-macos) をご覧ください。

## macOS

1. お使いの Mac に合うパッケージをダウンロードします。
   - Apple Silicon: `Hakata-osx-arm64-Setup.pkg` または `Hakata-osx-arm64-Portable.zip`
   - Intel: `Hakata-osx-x64-Setup.pkg` または `Hakata-osx-x64-Portable.zip`
2. `.pkg` インストーラーを実行します。`.zip` の場合は展開して、`Hakata.app` を **アプリケーション** フォルダーに移動します。

### 初回起動

macOS 版はアドホック署名で、Apple の公証を受けていません。そのため Gatekeeper がアプリを開かせないことがあります。

1. 一度 Hakata を開いてみます。
2. **システム設定 → プライバシーとセキュリティ** を開き、セキュリティの項目までスクロールして、Hakata に関するメッセージの横の **このまま開く** をクリックします。

### 権限

音声はそのまま使えます。次の 2 つの権限は任意です。

- アクセシビリティ: クイック翻訳が選択テキストを取得し、訳文を他のアプリに貼り付けるために使います。許可しない場合、訳文はクリップボードにコピーされます。
- マイク: 音声入力に必要です。macOS がマイクの許可を求めるのは、パッケージ化された `.app` を実行した場合だけです。

どちらも[セットアップウィザード](/docs/getting-started/first-run-setup)のステップ 3 で許可できます。あとから **設定 → クイック翻訳** と **設定 → 音声** で許可することもできます。
