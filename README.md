# Edutex Camp Quest App

小中学校・高校向けの「探究 / STEAM / 情報Ⅰ・Ⅱ」学習アプリのGitHub Pages公開用プロトタイプです。

## 実装内容

- 生徒ログイン画面
  - 社会課題解決クエスト一覧
  - 企業共創・社会課題コンテンツライブラリ
  - IF-THENビルダー
    - ① モジュールカード活用
    - ② if / then 自由設定
  - AIチャットボット風サポート
  - 体験デモ導線

- 先生ログイン画面
  - 受講履歴・習得度ダッシュボード
  - 生徒別進捗・理解度テーブル
  - CSVレポート出力
  - 学校予算向け見積シミュレーター
    - 300円/月・1生徒
    - 40名最低催行人数
  - オプション選択
    - 講師派遣
    - ifLink EX教材購入
    - if-thenカード / モジュール追加購入
    - 探究型修学旅行
  - 継続率を高める新規コンテンツ追加管理

## ファイル構成

```text
edutex-camp-iflink-quest-app/
├── .nojekyll
├── README.md
├── index.html
├── styles.css
├── app.js
└── assets/
    └── app-concept.png
```

## GitHub Pages公開手順

1. GitHubで新規リポジトリを作成します。
2. このフォルダ内の全ファイルをリポジトリ直下にアップロードします。
3. `.nojekyll` も必ずアップロードします。
4. GitHubの `Settings` → `Pages` を開きます。
5. `Build and deployment` の `Source` を `Deploy from a branch` にします。
6. Branchを `main`、Folderを `/root` に設定して保存します。
7. 数分後、GitHub PagesのURLで公開されます。

## 注意事項

- このプロトタイプは静的HTML/CSS/JavaScriptで構成されています。
- ログイン、学習履歴、AIチャットはデモ仕様です。本番利用時は認証、DB、LMS、生成AI API、管理者権限設計を追加してください。
- ifLink、ifLink EX、IF-THENカード等の名称・教材・ロゴ・カード素材を商用利用する場合は、権利者・関係者との利用許諾確認が必要です。
- 画像の一部は外部画像URLを参照しています。完全自社管理で公開する場合は、assetsフォルダに正式な生成画像・撮影画像を格納し、HTML/JSのURLを差し替えてください。
