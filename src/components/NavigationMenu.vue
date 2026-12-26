<template>
    <header class="mast">
        <div class="mast-inner">
            <a href="#home" class="brand">
                <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                    <rect width="32" height="32" rx="9" fill="#087865"/>
                    <path d="M12 10l-6 6 6 6m8-12 6 6-6 6" stroke="white" stroke-width="2.5" fill="none"/>
                    <path d="M18 7l-4 18" stroke="#9df8c7" stroke-width="2"/>
                </svg>
                Vue.js × TypeScript
            </a>
            <nav aria-label="学習テーマ">
                <a href="#home" :aria-current="current === 'home' ? 'page' : undefined">ホーム</a>
                <a v-for="item in lessons" :key="item.id" :href="'#' + item.id"
                   :aria-current="current === item.id ? 'page' : undefined">{{ item.label }}</a>
            </nav>
        </div>
    </header>
</template>

<script setup lang="ts">
import { lessons } from '../lessons'
defineProps<{ current: string }>()
</script>
