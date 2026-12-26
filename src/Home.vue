<template>
    <main class="overview">
        <p class="eyebrow">Vue.js / TypeScript</p>
        <h1>実装を比べて学ぶ設計の基本</h1>
        <p>テーマを選んで、同じ要求を満たすコードの違いを確かめてみましょう。</p>
        <div class="cards">
            <a v-for="item in lessons" :key="item.id" :href="'#' + item.id" :class="'card ' + item.id + '-card'">
                <div class="card-top">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path :d="item.icon" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
                    </svg>
                    {{ item.label }}
                    <span aria-hidden="true">→</span>
                </div>
                <h2>{{ item.title }}</h2>
                <p>{{ item.description }}</p>
            </a>
        </div>
        <aside>テーマを切り替えても入力内容は残ります。ページを再読み込みすると初期状態に戻ります。</aside>
    </main>
</template>

<script setup lang="ts">
import { lessons } from './lessons'
</script>
