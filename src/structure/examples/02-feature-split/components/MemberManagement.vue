<template>
    <section class="management-section member-management">
        <h2>メンバー管理</h2>
        <form class="management-form" @submit.prevent="addMember">
            <label>
                <span>氏名</span>
                <input v-model="name" placeholder="氏名" required />
            </label>
            <label>
                <span>役割</span>
                <input v-model="role" placeholder="役割" required />
            </label>
            <button type="submit" class="add-button">追加</button>
        </form>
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
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Member {
    id: number
    name: string
    role: string
}

const members = ref<Member[]>([])
const name = ref('')
const role = ref('')
let nextId = 1

function addMember(): void {
    if (!name.value.trim() || !role.value.trim()) {
        return
    }

    members.value.push({
        id: nextId++,
        name: name.value.trim(),
        role: role.value.trim(),
    })

    name.value = ''
    role.value = ''
}
</script>
