---
title: CLI・環境変数・ファイルの場所
sidebar_position: 3
description: コマンドラインフラグ、HAKATA_HOME、Hakata がファイルを置く場所。
---

# コマンドラインとファイル

## フラグ

| フラグ | 動作 |
| --- | --- |
| `--profile <name>`<br />`--profile=<name>` | そのプロファイルを専用のウィンドウで開くか、前面に出します。既定のプロファイルは変わりません。存在しない名前の場合は、アクティブなプロファイルを開きます。`HAKATA_HOME` を設定している場合は無視します |
| `--quick-translate` | クイック翻訳を開きます。プロファイルがすでに実行中なら、リクエストを渡して `0` で終了します |
| `--tray`<br />`--minimized`<br />`--hidden` | プロバイダーが設定されていれば、トレイかメニューバーに入った状態で起動します。トレイアイコンをオフにしていても、この起動では表示します |

1 つのプロファイルは 1 つだけ実行できます。もう一度起動すると、そのウィンドウが前面に出ます（`--quick-translate` を付けた場合はクイック翻訳が開きます）。プロファイルが 2 つ以上ある場合、`--profile` を付けずに起動すると、**プロファイルを選択** ウィンドウでどれを開くか尋ねます。起動時の既定のプロファイルがすでに実行中なら、`--quick-translate` ではこのウィンドウは表示されません。

## HAKATA_HOME

この変数を指定すると、Hakata は指定したフォルダー 1 つにデータを保存します。

```bash
HAKATA_HOME=/path/to/my-hakata-data hakata
```

`settings.json`、`history.db`、`history.key`、`logs/` などは、`profiles/` を介さずにそのフォルダーに直接置かれます。`--profile` とプロファイルの選択は使えません。

Linux と macOS では、既存のフォルダーにグループや他のユーザーが書き込める場合や、自分が書き込めない場合、エラーを表示してコード `3` で終了します。そうしないと、別のユーザーが `settings.json` や `history.key` をすり替えられるためです。

## データの場所

| プラットフォーム | 基本フォルダー | `default` プロファイル |
| --- | --- | --- |
| Windows | `%AppData%\hakata\` | `%AppData%\hakata\profiles\default\` |
| Linux | `~/.config/hakata/` | `~/.config/hakata/profiles/default/` |
| macOS | `~/Library/Application Support/hakata/` | `~/Library/Application Support/hakata/profiles/default/` |

基本フォルダーには `active-profile` と `profiles/<name>/` があります。プロファイルのフォルダーは **設定 → プロファイル → フォルダーを開く** で開けます。

## プロファイルフォルダー内のファイル

| ファイル | 内容 |
| --- | --- |
| `settings.json` | 設定、プロバイダー、API キー、プリセット、用語集。暗号化されます |
| `history.db` | 最大 200 件の履歴と費用の合計。暗号化されます |
| `history.key` | プロファイルの暗号化キー。システムかパスワードで[保護](/docs/security-and-updates/encryption-and-privacy)します |
| `models-cache.json` | モデル一覧のキャッシュ。24 時間保持します。プロファイルキーのロックが解除されていれば暗号化されます |
| `sound-cache/` | 読み上げの音声。暗号化されます。お気に入りと新しい項目（既定は `20` 件）の分を保持します |
| `logs/` | `hakata.log` と、有効にした場合は `requests.log`。[トラブルシューティング](/docs/reference/troubleshooting)を参照してください |
| `app.lock` | Linux と macOS のみ。二重起動を防ぎます |
