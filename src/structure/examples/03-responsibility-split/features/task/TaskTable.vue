<template>
    <div class="table-wrap">
        <table aria-label="作業一覧">
            <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">作業名</th>
                    <th scope="col">期限</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="task in tasks" :key="task.id">
                    <td>{{ task.id }}</td>
                    <td>{{ task.name }}</td>
                    <td>{{ task.deadline }}</td>
                </tr>
                <tr v-if="tasks.length === 0" class="empty-row">
                    <td colspan="3">データがありません</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import type { Task } from './types'

defineProps<{
    tasks: readonly Task[]
}>()
</script>
