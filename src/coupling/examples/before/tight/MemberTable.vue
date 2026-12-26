<template>
  <table>
    <thead><tr><th>氏名</th></tr></thead>
    <tbody>
      <tr v-for="(name, i) in members" :key="i">
        <td>
          <strong v-if="name.endsWith('＝戴社長')">
            {{ name }}
          </strong>
          <span v-else-if="/(様|さん)$/.test(name)">
            {{ name }}
          </span>
          <span v-else>形式エラー</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
defineProps<{ members: readonly string[] }>()
</script>
