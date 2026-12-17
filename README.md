# ボタンクリックで IgxDialog を表示する

ボタンをクリックすると、IgxDialog を表示するサンプルです。
`IgxDialogComponent` の `open()` メソッドでダイアログを開き、ダイアログの「完了」ボタン (`leftButtonSelect` イベント) で `close()` メソッドを呼んで閉じます。

詳しい解説は、KB 記事「[ボタンクリックで IgxDialog を表示する](https://kb.jp.infragistics.com/?p=494)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `viewChild.required` で取得した `IgxDialogComponent` に対して、`open()` と `close()` を呼んでいます。
- [src/app/home/home.html](src/app/home/home.html): 「ダイアログを開く」ボタンと、タイトル、メッセージ、「完了」ボタンを指定した `igx-dialog` を配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
