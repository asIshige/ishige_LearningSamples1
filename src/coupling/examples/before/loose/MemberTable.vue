<template>
  <table>
    <thead><tr><th>氏名</th></tr></thead>
    <tbody>
      <tr v-for="(row, i) in rows" :key="i">
        <td>
          <strong v-if="row.bold">{{ row.text }}</strong>
          <span v-else>{{ row.text }}</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
const props = defineProps<{ members: readonly string[] }>()
const suffixes = ['様', 'さん', '＝戴社長']
const rows = ref<{ text: string; bold: boolean }[]>([])
watch(() => props.members.length, () => {
  for (const name of props.members.slice(rows.value.length)) {
    const i = Math.floor(Math.random() * suffixes.length)
    const suffix = suffixes[i]
    rows.value.push({ text: name + suffix, bold: suffix === '＝戴社長' })
  }
}, { immediate: true })
</script>
