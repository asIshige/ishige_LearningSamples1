<template>
  <MemberForm @add="addMember" />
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
const members = ref<string[]>([])
function addMember(name: string) {
  members.value.push(name)
}
</script>
