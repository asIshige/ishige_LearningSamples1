<template>
    <NavigationMenu :current="current" />
    <div :class="current" class="lesson-view">
        <KeepAlive>
            <component :is="pages[current]" />
        </KeepAlive>
    </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import NavigationMenu from './components/NavigationMenu.vue'
import Home from './Home.vue'
import Structure from './structure/Structure.vue'
import Coupling from './coupling/Coupling.vue'
import Sample1 from './cognitive-load/sample1/Sample1.vue'
import Sample2 from './cognitive-load/sample2/Sample2.vue'
import { lessons } from './lessons'

const pages = { home: Home, structure: Structure, coupling: Coupling, countries: Sample1, sales: Sample2 }
const current = ref<keyof typeof pages>('home')

function showPage() {
    const id = location.hash.slice(1)
    const lesson = lessons.find(item => item.id === id)
    current.value = lesson?.id ?? 'home'
    document.title = (lesson?.label ?? 'ホーム') + ' | Vue.js と TypeScript の学習室'
    window.scrollTo(0, 0)
}

showPage()
window.addEventListener('hashchange', showPage)
onUnmounted(() => window.removeEventListener('hashchange', showPage))
</script>
