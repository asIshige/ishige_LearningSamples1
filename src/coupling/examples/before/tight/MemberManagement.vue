<template>
  <MemberForm :suffixes="suffixes" @add="addMember" />
  <MemberTable :members="members" />

  <!-- 比較のため、親が保持する配列をそのまま表示する。 -->
  <section class="stored-data">
    <h3>親が保持する配列</h3>
    <pre data-testid="stored-array">{{ JSON.stringify(members, null, 2) }}</pre>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MemberForm from './MemberForm.vue'
import MemberTable from './MemberTable.vue'
const suffixes = ['様', 'さん', '殿']
const members = ref<string[]>([])
function addMember(name: string) {
  const converted = name.replace(/殿$/, '＝戴社長')
  members.value.push(converted)
}
</script>
