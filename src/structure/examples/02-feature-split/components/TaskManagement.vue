<template>
    <section class="management-section task-management">
        <h2>作業管理</h2>
        <form class="management-form" @submit.prevent="addTask">
            <label>
                <span>作業名</span>
                <input v-model="name" placeholder="作業名" required />
            </label>
            <label>
                <span>期限</span>
                <input type="date" v-model="deadline" required />
            </label>
            <button type="submit" class="add-button">追加</button>
        </form>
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
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Task {
    id: number
    name: string
    deadline: string
}

const tasks = ref<Task[]>([])
const name = ref('')
const deadline = ref('')
let nextId = 1

function addTask(): void {
    if (!name.value.trim() || !deadline.value) {
        return
    }

    tasks.value.push({
        id: nextId++,
        name: name.value.trim(),
        deadline: deadline.value,
    })

    name.value = ''
    deadline.value = ''
}
</script>
