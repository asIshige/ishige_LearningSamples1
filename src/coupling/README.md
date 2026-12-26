# 疎結合と密結合 — Vue.js / TypeScript サンプル

## 比較方法

1. 「変更前：敬称あり」を選びます。
2. 密結合と疎結合の両方に氏名を何件か入力し「追加」します。
3. どちらも「様」「さん」「＝戴社長」をランダムに付けて表示し、「＝戴社長」の行全体は太文字になります。
4. 各画面の下に表示される「親が保持する配列」を比較します。密結合では敬称付き、疎結合では氏名そのものが入ります。
5. 「変更後：敬称なし」に切り替え、再度氏名を追加すると、両方とも氏名だけが通常の文字で表示されます。

敬称は各入力時にランダムに選択されます。両画面で同じ敬称になるとは限りません。
仕様の切り替え、リセットでは両方の配列を空にします。

## ソース構成

```text
src/coupling/
  Coupling.vue                        比較画面・仕様切り替え
  style.css
  examples/
    before/
      tight/                     変更前・密結合
        MemberForm.vue           親から受け取った敬称候補をランダムに付けて emit
        MemberManagement.vue     敬称候補を props で渡し、殿を＝戴社長へ変換・追加
        MemberTable.vue          形式判定・太文字表示
      loose/                     変更前・疎結合
        MemberForm.vue           氏名をそのまま emit
        MemberManagement.vue     氏名をそのまま配列へ追加
        MemberTable.vue          表示用の配列で敬称付与・太文字表示
    after/
      tight/                     変更後・密結合（3ファイル修正）
        MemberForm.vue
        MemberManagement.vue
        MemberTable.vue
      loose/                     変更後・疎結合（一覧表示のみ修正）
        MemberForm.vue
        MemberManagement.vue
        MemberTable.vue
```

全ての Vue ファイルは template を先に、script setup lang="ts" を後に配置しています。
比較のため、親の template に確認用の配列表示を追加し、input にはアクセシビリティ用のラベルを付けています。
主要な処理は資料の例と同じです。

**修正範囲の確認：**

|ファイル|密結合|疎結合|
|---|---|---|
|MemberForm.vue|敬称候補の受け取り・付与を削除|変更なし|
|MemberManagement.vue|敬称候補の定義・受け渡しと敬称変換を削除|変更なし|
|MemberTable.vue|形式判定・太文字を削除|敬称付与・太文字を削除|

VS Code のファイル比較機能で、before と after の同名ファイルを比較できます。
疎結合は MemberForm.vue と MemberManagement.vue が前後で完全に同じです。

### サンプルの前提

- 氏名の追加のみを対象にしたメモリ上の配列の例です。削除、編集、永続化、入力検証は対象外です。
- 密結合（変更前）では、親が敬称候補 `suffixes`（様・さん・殿）を定義し、入力専用コンポーネントへ `props` で渡します。
- 密結合の一覧表示では、資料に合わせて敬称付きの形式を期待し、該当しない場合は「形式エラー」と表示します。
- 疎結合の一覧表示は watch で追加された要素のみを加工します。既存行の敬称は再抽選しません。
- 敬称の廃止後は、新規登録する氏名を加工せずに表示します。既存の永続データから敬称を取り除く移行は扱いません。
