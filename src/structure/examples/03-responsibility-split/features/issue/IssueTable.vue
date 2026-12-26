<template>
    <div class="table-wrap">
        <table aria-label="課題一覧">
            <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">課題名</th>
                    <th scope="col">状態</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="issue in issues" :key="issue.id">
                    <td>{{ issue.id }}</td>
                    <td>{{ issue.name }}</td>
                    <td>{{ issue.status }}</td>
                </tr>
                <tr v-if="issues.length === 0" class="empty-row">
                    <td colspan="3">データがありません</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import type { Issue } from './types'

defineProps<{
    issues: readonly Issue[]
}>()
</script>
