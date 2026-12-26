<template>
  <table>
    <thead><tr><th>氏名</th></tr></thead>
    <tbody>
      <tr v-for="(name, i) in members" :key="i">
        <td>{{ name }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
defineProps<{ members: readonly string[] }>()
</script>
