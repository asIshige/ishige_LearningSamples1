# Vue.js・TypeScriptで学ぶプログラムの構造化

## ソースコードの場所

```text
src/structure/
├── Structure.vue
├── style.css
└── examples/
    ├── 01-monolithic/
    │   └── ProjectManagement.vue
    ├── 02-feature-split/
    │   ├── ProjectManagement.vue
    │   └── components/
    │       ├── MemberManagement.vue
    │       ├── TaskManagement.vue
    │       └── IssueManagement.vue
    └── 03-responsibility-split/
        ├── ProjectManagement.vue
        └── features/
            ├── member/
            │   ├── MemberManagement.vue
            │   ├── MemberForm.vue
            │   ├── MemberTable.vue
            │   ├── useMember.ts
            │   └── types.ts
            ├── task/
            │   ├── TaskManagement.vue
            │   ├── TaskForm.vue
            │   ├── TaskTable.vue
            │   ├── useTask.ts
            │   └── types.ts
            └── issue/
                ├── IssueManagement.vue
                ├── IssueForm.vue
                ├── IssueTable.vue
                ├── useIssue.ts
                └── types.ts
```

### 01：構造化前（単一ファイル）

ProjectManagement.vue に3つのフォーム・表、型定義、入力値、一覧データ、追加処理をまとめています。ファイルを上から読む必要があります。

### 02：機能単位の分割

親のProjectManagement.vue は画面の構成だけを担当し、各機能のコンポーネントがその機能の入力・状態・処理・表示を管理します。

### 03：責務単位の分割

機能内で、Form（入力と入力チェック）、Table（一覧表示）、Composable（状態の保持・追加）、types（型定義）を分離します。Form は emit で追加を通知し、Management が適切な追加処理を呼び出します。Table は props 経由で一覧を受け取ります。

すべてのVueコンポーネントは、template を先頭に、script setup lang="ts" を後ろに配置しています。

## 動作確認例

各設計パターンで同じ操作を行い、結果を比較してください。

| 機能 | 入力1 | 入力2 |
| --- | --- | --- |
| メンバー管理 | 山田 | リーダー |
| 作業管理 | 要件定義 | 2026-12-21 |
| 課題管理 | 仕様の不明点 | 対応中 |

それぞれの追加ボタンを押すと、対応する表にIDが1から連番で追加されます。入力不足や空白のみの名称・役割は登録しません。

## 例題としての範囲

- 各表の一覧は初期状態で空です（資料の表は入力後の例です）。
- 表示用に共通CSSと比較用の切り替えメニューを追加しました。
- データベース・API通信・永続化・編集・削除機能は実装していません。
- この教材では広い意味での構造化（機能分割・責務分離・階層化）を比較します。
