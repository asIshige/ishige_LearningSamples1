# Vue.js × TypeScript 学習サンプル

**すぐに試す場合**は ZIP を展開し、`preview.html` を Chrome または Edge で開きます。Node.js やインターネット接続は不要です。

ホームのカードまたは上部メニューから教材を選びます。テーマを切り替えても入力や実行結果は残ります。再読み込みで全テーマが初期状態に戻ります。

## 見比べるポイント

| テーマと説明書 | 最初に試す操作 | 画面のソース |
| --- | --- | --- |
| [構造化](src/structure/README.md) | 3つの構成で同じメンバーを登録し、追加処理の場所を比較する | [Structure.vue](src/structure/Structure.vue) |
| [疎結合](src/coupling/README.md) | 両側に氏名を追加し、敬称をなくしたときの修正箇所を確認する | [Coupling.vue](src/coupling/Coupling.vue) |
| [認知負荷①](src/cognitive-load/sample1/README.md) | 3位と未登録の7位を実行し、国名の検索順と戻り値を追う | [Sample1.vue](src/cognitive-load/sample1/Sample1.vue) |
| [認知負荷②](src/cognitive-load/sample2/README.md) | 通常、障害再現、優先順位変更の順に実行して、採用年が変わる理由を探す | [Sample2.vue](src/cognitive-load/sample2/Sample2.vue) |

疎結合の画面で敬称の有無を切り替えると、その画面の一覧は初期化されます。認知負荷②の「障害の再現」は誤った判定を意図的に含む教材です。

## ソースを編集して動かす

Node.js 22.12 以上と npm を使用します。初回のパッケージ取得にはネット接続が必要です。
Windows では `start.cmd` をダブルクリックすると初回の準備と開発サーバーの起動ができます。

手動で起動する場合は、このフォルダを VS Code で開き、ターミナルで実行します。

```sh
npm ci
npm run dev -- --open
```

2回目以降は起動コマンドだけで利用できます。停止は Ctrl+C です。
ソースの変更は開発サーバーで確認し、配布用の単体 HTML はビルドで更新します。

| コマンド | 内容 |
| --- | --- |
| npm test | 認知負荷①・②の比較ロジックを検証 |
| npm run typecheck | 全テーマの型を確認 |
| npm run build | 型を確認し、dist フォルダと preview.html を再生成 |
| npm run preview | ビルドした dist の表示を確認 |

## 共通部分

- src/App.vue が URL の # 以降を読み、表示するテーマを切り替えます。
- src/lessons.ts が教材の名前、概要、アイコンをまとめています。
- src/Home.vue と src/components/NavigationMenu.vue が共通の入口です。
- 各テーマの style.css はテーマごとに適用範囲を限定しています。
- AGENTS.md に教材の比較例を残す方針と、認知負荷を下げるためのルールを記載しています。
