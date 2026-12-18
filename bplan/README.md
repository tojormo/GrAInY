# bplan（FORECAST の入口）

岡本営農互助会の事業計画アプリ「FORECAST」の入口ページ。`index.html` は GAS の Webアプリ（事業計画アプリ_表示GAS）を iframe で表示するだけで、データは持たない。

## 本体の場所

ソース・仕様書・入力スプレッドシートは Google ドライブ（共有ドライブ）の「事業計画アプリ」フォルダにある。

* フォルダ：https://drive.google.com/drive/folders/1-WZxoUZY-2XsD3eWg9IUXzbMp4rBJIKP
* まず読む：`README.md` → `04_docs/仕様書_事業計画アプリ_v0.12.md`（第7章「改修の手順」）
* GASの最新ソース：`05_gas/src/logic/`・`05_gas/src/ui/`
* GASのソースはこの公開リポジトリには置かない

## このフォルダのファイル

| ファイル | 内容 |
| :-- | :-- |
| index.html | 入口。WebアプリのURL（`APP_URL`）を iframe で表示。`?tab=summary/plan/biz` を渡せる |
| favicon.svg / favicon.ico / icon-*.png / manifest.webmanifest | アイコン。task と同じ作り（ロゴ全体、白抜き）で、地は黒 |
| GrAInY_logo.png | ヘッダーのロゴ |

WebアプリのURLは、GASのデプロイを更新しても変わらない。変わったときだけ `index.html` の `APP_URL` を直す。
