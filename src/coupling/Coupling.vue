<template>
  <main class="page">
    <header class="page-header">
      <h1>疎結合と密結合</h1>
      <p>Vue.js / TypeScript — 氏名の敬称処理で、コンポーネント間の依存関係を比較する</p>
    </header>

    <div class="toolbar">
      <div class="tabs" aria-label="仕様変更の切り替え">
        <button type="button" :aria-pressed="!after" @click="setAfter(false)">変更前：敬称あり</button>
        <button type="button" :aria-pressed="after" @click="setAfter(true)">変更後：敬称なし</button>
      </div>
      <button type="button" class="reset" @click="reset">両方の一覧をリセット</button>
    </div>
    <p class="instruction">両方に同じ氏名を追加し、一覧表示と親の配列を比較してください。仕様の切り替えで配列は初期化されます。</p>

    <div class="comparison" :key="generation">
      <section class="example tight" aria-label="密結合">
        <header class="example-header">
          <h2>密結合</h2>
          <p v-if="!after">親から敬称候補を受け取り、入力で敬称を追加 → 親で変換・登録 → 一覧で太文字判定</p>
          <p v-else>変更箇所：入力専用・親・一覧表示（3コンポーネント）</p>
        </header>
        <div class="example-body">
          <TightBefore v-if="!after" />
          <TightAfter v-else />
        </div>
      </section>
      <section class="example loose" aria-label="疎結合">
        <header class="example-header">
          <h2>疎結合</h2>
          <p v-if="!after">入力・親は氏名のまま受け渡し → 一覧で敬称追加・太文字判定</p>
          <p v-else>変更箇所：一覧表示のみ（1コンポーネント）</p>
        </header>
        <div class="example-body">
          <LooseBefore v-if="!after" />
          <LooseAfter v-else />
        </div>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TightBefore from './examples/before/tight/MemberManagement.vue'
import LooseBefore from './examples/before/loose/MemberManagement.vue'
import TightAfter from './examples/after/tight/MemberManagement.vue'
import LooseAfter from './examples/after/loose/MemberManagement.vue'

const after = ref(false)
const generation = ref(0)

function setAfter(value: boolean) {
  if (after.value !== value) {
    after.value = value
    reset()
  }
}

function reset() {
  generation.value++
}
</script>
