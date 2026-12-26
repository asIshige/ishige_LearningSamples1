<template>
    <div class="table-wrap">
        <table aria-label="メンバー一覧">
            <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">氏名</th>
                    <th scope="col">役割</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="member in members" :key="member.id">
                    <td>{{ member.id }}</td>
                    <td>{{ member.name }}</td>
                    <td>{{ member.role }}</td>
                </tr>
                <tr v-if="members.length === 0" class="empty-row">
                    <td colspan="3">データがありません</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import type { Member } from './types'

defineProps<{
    members: readonly Member[]
}>()
</script>
