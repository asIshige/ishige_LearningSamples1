<template>
    <div class="app-layout">
        <header class="app-header">
            <div class="app-header-inner">
                <h1 class="app-title">Vue.js・TypeScript 構造化サンプル</h1>
                <nav class="pattern-switch" aria-label="設計パターンの切り替え">
                    <button
                        v-for="key in patternOrder"
                        :key="key"
                        type="button"
                        :class="{ active: selected === key }"
                        :aria-pressed="selected === key"
                        @click="selected = key"
                    >{{ patterns[key].label }}</button>
                </nav>
            </div>
        </header>
        <main class="page-content">
            <div class="example-info">
                <p>{{ current.description }}</p>
                <code>{{ current.path }}</code>
            </div>
            <div class="project-screen">
                <KeepAlive>
                    <component :is="current.component" :key="selected" />
                </KeepAlive>
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Monolithic from './examples/01-monolithic/ProjectManagement.vue'
import FeatureSplit from './examples/02-feature-split/ProjectManagement.vue'
import ResponsibilitySplit from './examples/03-responsibility-split/ProjectManagement.vue'

const patternOrder = ['monolithic', 'feature', 'responsibility'] as const
type PatternName = typeof patternOrder[number]

const patterns = {
    monolithic: {
        label: '構造化前',
        description: '3つの機能の画面・状態・処理を1つのVueファイルに記述します。',
        path: 'src/structure/examples/01-monolithic/ProjectManagement.vue',
        component: Monolithic,
    },
    feature: {
        label: '機能単位の分割',
        description: '画面を統括する親と、3つの機能コンポーネントに分割します。',
        path: 'src/structure/examples/02-feature-split/',
        component: FeatureSplit,
    },
    responsibility: {
        label: '責務単位の分割',
        description: '機能ごとに入力フォーム、表、データ操作、型定義を分離します。',
        path: 'src/structure/examples/03-responsibility-split/',
        component: ResponsibilitySplit,
    },
} as const

const selected = ref<PatternName>('monolithic')
const current = computed(() => patterns[selected.value])
</script>
