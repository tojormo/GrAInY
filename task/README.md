# task — 稲作作業記録（記録UI）

スマートフォンで「工程を選ぶ → 圃場をタップ → 写真 → 数値 → 送る」の順に記録する画面です。
データは持たず、読み書きはすべて GAS Web App（スプレッドシート「稲作作業記録_DB」にバインド）を通します。

## 使う前に

1. GAS をウェブアプリとしてデプロイし、URL（…/exec）を `index.html` の `CONFIG.GAS_URL` に入れる
2. GitHub Pages で公開すると `https://grainy.tojormo.com/task/` で開ける

## 動作確認

`index.html?demo` で開くと、GAS なしで仮の圃場14枚を使って画面の流れを確認できます（記録はどこにも保存されません）。

## ファイル

| ファイル | 内容 |
| --- | --- |
| index.html | 記録UI（ログイン、記録、自分の記録・取消） |
| sw.js | 画面を端末に保存し、圏外でも開けるようにする |
| manifest.webmanifest | ホーム画面に追加するための設定 |
| GrAInY_logo.png | ロゴ（viewer2 と同じ） |
