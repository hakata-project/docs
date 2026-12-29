---
title: 概要・はじめに
sidebar_position: 1
description: Hakata とはどんなアプリか、何ができるか、どの OS で動くか。
---

# Hakata へようこそ

Hakata は Windows、Linux、macOS で使えるデスクトップ翻訳アプリです。翻訳エンジンは内蔵していません。OpenAI 互換の `/chat/completions` API でモデルに接続して使います。接続先は、契約中のクラウドサービスでも、手元のコンピューターで動かすモデルでもかまいません。

まず[インストール](/docs/getting-started/installation)を済ませてから、[初回セットアップ](/docs/getting-started/first-run-setup)に進んでください。

## メインウィンドウ

テキストを入力するか貼り付けて、言語を選び、翻訳します。言語は 155 種類あり、自動検出もできます。1 MB までのプレーンテキストファイルを原文欄にドロップすることもできます。長いテキストは分割して翻訳します。

品質ティアはベーシック、スタンダード、ベストの 3 つです。ティアごとに別のプロバイダーとモデルを使えます。丁寧さ、スタイル、話し手の性別、コンテキスト、用語集で訳し方を指定でき、オプションの組み合わせはプリセットとして保存できます。

翻訳したあとは、別の翻訳案を最大 5 つ出したり、下線の付いた語句をクリックして別の言い方を見たり、訳文を手で直したり、逆翻訳して意味を確かめたりできます。詳しくは[メインワークスペース](/docs/translation/main-workspace)をご覧ください。

## クイック翻訳

どのアプリでも、テキストを選択して `Ctrl+Alt+T`（macOS では `Ctrl+Option+T`）を押すか、2 回コピーします。設定に応じて、訳文をカーソル付近の小さなウィンドウに表示するか、選択箇所に上書きして貼り付けます。

`Ctrl+Alt+J`（macOS では `Ctrl+Option+J`）は、選択テキストを文脈として取り込みます。返信先のメッセージを選択しておくと、返信はそのトーンに合わせて、適切な言語に翻訳されます。詳しくは[クイック翻訳](/docs/quick-translate/overview-and-triggers)をご覧ください。

## 音声

音声用のエンドポイントを設定すると、原文を音声で入力したり、訳文を読み上げたり、音声ファイルとして保存したりできます。詳しくは[音声入力と読み上げ](/docs/speech-and-history/speech-and-dictation)をご覧ください。

## プライバシー

テキストは、設定したプロバイダーに送られます。それ以外の通信先は GitHub だけで、アップデートの確認とリリースノートの取得に使います。どちらも **設定 → 情報** でオフにできます。

テキストを送る前に、[SecretGuard](/docs/security-and-updates/secret-guard) が API キー、トークン、秘密鍵、パスワードなどを探します。見つかった場合は送信を止め、どうするかを確認します。

設定、API キー、履歴、キャッシュした音声は[ディスク上で暗号化](/docs/security-and-updates/encryption-and-privacy)されます。また、平文の `http://` やローカルネットワークのアドレスには [API キーを送りません](/docs/getting-started/providers#api-キーと-https)。

## プロファイルと料金

[プロファイル](/docs/speech-and-history/profiles)は、それぞれ独自の設定、キー、用語集、プリセット、履歴を持ちます。履歴は最大 200 件まで保存され、翻訳ごとの[トークン数と費用](/docs/speech-and-history/history-and-costs)も集計されます。

## 対応プラットフォーム

| プラットフォーム | 要件 | ダウンロード | 備考 |
| --- | --- | --- | --- |
| Windows | Windows 10 以降、`x64` | `Hakata-win-Setup.exe` またはポータブル版 `.zip` | インストーラー版は自動で更新され、管理者権限は不要です |
| Linux | `x64`、X11 または Wayland | `Hakata.AppImage` | 音声機能には `libasound2` と `libsndfile1` が必要です。Wayland では KDE Plasma 6 と GNOME 49/50 に対応しています |
| macOS | macOS 15 以降、Apple Silicon または Intel | `.pkg` または `-Portable.zip` | 初回起動時に「プライバシーとセキュリティ」でアプリの実行を許可する必要がある場合があります |

これらのビルドを使う場合、.NET をインストールする必要はありません。[ソースからビルド](/docs/getting-started/building-from-source)することもできます。ソースコードは AGPL-3.0-or-later で公開されています。プロジェクトのサイトは [gethakata.com](https://gethakata.com) です。
