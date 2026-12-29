---
title: キーボードショートカット
sidebar_position: 1
description: メインウィンドウ、クイック翻訳、グローバル起動、設定のすべてのショートカット。
---

# キーボードショートカット

メインウィンドウ上部のキーボードボタンで、主なショートカットを表示できます。

macOS では、アプリ内のショートカットは `Ctrl` の代わりに `Cmd` を使います。2 つのグローバルホットキーは例外で、システムのショートカットと衝突しないように `Ctrl+Option` を使います。

## グローバル

どのアプリでも使えます。**設定 → クイック翻訳** で変更できます。

| Windows / Linux | macOS | 動作 |
| --- | --- | --- |
| `Ctrl+Alt+T` | `Ctrl+Option+T` | 選択テキストを使ってクイック翻訳を開く |
| `Ctrl+Alt+J` | `Ctrl+Option+J` | 選択テキストを文脈として取り込む。何も選択していなければクイック翻訳を開き、文脈や次の返信を入力できる |
| `Ctrl+C` を 2 回（`80–800 ms`） | `Cmd+C` を 2 回（`40–800 ms`） | クイック翻訳を開く |

Wayland では、割り当てるまで `Ctrl+Alt+J` はオフです。コンポジターにグローバルショートカットのポータルがない場合は、`hakata --quick-translate` に[ショートカットを割り当てて](/docs/quick-translate/wayland-and-macos)ください。

## メインウィンドウ

| Windows / Linux | macOS | 動作 |
| --- | --- | --- |
| `Ctrl+Enter` | `Cmd+Enter` | 翻訳 |
| `Ctrl+K` | `Cmd+K` | 原文欄に移る |
| `Ctrl+N` | `Cmd+N` | 新しい翻訳 |
| `Ctrl+Shift+V` | `Cmd+Shift+V` | 原文欄に貼り付け |
| `Ctrl+Shift+C` | `Cmd+Shift+C` | 訳文をコピー（`Ctrl+C` は選択範囲をコピー） |
| `Ctrl+Shift+S` | `Cmd+Shift+S` | 言語を入れ替え |
| `Ctrl+B` | `Cmd+B` | 履歴の表示と非表示 |
| `Ctrl+1` … `Ctrl+9` | `Cmd+1` … `Cmd+9` | プリセットを選択（上段の数字キーかテンキー） |
| `Ctrl+P` | `Cmd+P` | 次のプリセット |
| `Ctrl+Shift+Q` | `Cmd+Shift+Q` | クイック翻訳を開く |
| `Ctrl+I` | `Cmd+I` | 重要なニュアンス、または選択フレーズの言い換え |
| `Ctrl+,` | `Cmd+,` | 設定 |
| `Delete` | `Delete` | 選択した履歴項目を削除 |
| `Ctrl` を押しながら **再生** をクリック | `Cmd` を押しながら **再生** をクリック | 音声を作り直す |
| `Alt+S`（一覧内） | `Option+S` | 言語やモデルをお気に入りに追加 |
| `Ctrl+L`（一覧内） | `Cmd+L` | 検索欄を消去 |
| `Esc` | `Esc` | ポップアップや一覧を閉じる、確認を取り消す、リクエスト、録音、再生を停止 |
| | `Cmd+W` | ウィンドウを閉じる（設定によってはメニューバーに隠す） |
| | `Cmd+Q` | 終了 |

## クイック翻訳

| Windows / Linux | macOS | 動作 |
| --- | --- | --- |
| `Ctrl+Enter` | `Cmd+Enter` | 翻訳 |
| `Ctrl+Shift+Enter` | `Cmd+Shift+Enter` | アプリに貼り付け（呼び出し元がなければコピー） |
| `Enter`（入力中でないとき） | `Enter` | 同上 |
| `Ctrl+Shift+C` | `Cmd+Shift+C` | 訳文をコピー |
| `Ctrl+Shift+S` | `Cmd+Shift+S` | 言語を入れ替え |
| `Ctrl+O` | `Cmd+O` | メインウィンドウで開く |
| `Ctrl+K` | `Cmd+K` | 原文を文脈にする、または文脈を開く |
| `Ctrl+Shift+K` | `Cmd+Shift+K` | 原文を文脈に追加 |
| `Ctrl+I` | `Cmd+I` | 重要なニュアンス、またはフレーズの言い換え |
| `Ctrl+0` | `Cmd+0` | 専用モデル（設定している場合） |
| `Ctrl+1` / `2` / `3` | `Cmd+1` / `2` / `3` | ベーシック / スタンダード / ベスト |
| `Esc` | `Esc` | 停止、またはポップアップを閉じる |

## 設定ウィンドウ

| Windows / Linux | macOS | 動作 |
| --- | --- | --- |
| `Ctrl+F` | `Cmd+F` | 設定を検索 |
| `Enter` | `Enter` | 保存（一覧、数値欄、ボタン、タブ、複数行の欄にいないとき） |
| `Esc` | `Esc` | 一覧やポップアップを閉じる、検索を消去、確認や複製を取り消す、設定を閉じる |
| | `Cmd+W` | 設定を閉じる（未保存の変更があれば確認します） |
