<template>
  <form @submit.prevent="submit">
    <input v-model="name" placeholder="氏名" aria-label="氏名" />
    <button type="submit">追加</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const name = ref('')
const emit = defineEmits<{ add: [name: string] }>()
const props = defineProps<{
  suffixes: readonly string[]
}>()
function submit() {
  const i = Math.floor(Math.random() * props.suffixes.length)
  emit('add', name.value + props.suffixes[i])
  name.value = ''
}
</script>
