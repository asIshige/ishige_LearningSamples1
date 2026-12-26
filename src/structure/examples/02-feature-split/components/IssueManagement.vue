<template>
    <section class="management-section issue-management">
        <h2>課題管理</h2>
        <form class="management-form" @submit.prevent="addIssue">
            <label>
                <span>課題名</span>
                <input v-model="name" placeholder="課題名" required />
            </label>
            <label>
                <span>状態</span>
                <select v-model="status">
                    <option>未対応</option>
                    <option>対応中</option>
                    <option>完了</option>
                </select>
            </label>
            <button type="submit" class="add-button">追加</button>
        </form>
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
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

type IssueStatus = '未対応' | '対応中' | '完了'

interface Issue {
    id: number
    name: string
    status: IssueStatus
}

const issues = ref<Issue[]>([])
const name = ref('')
const status = ref<IssueStatus>('未対応')
let nextId = 1

function addIssue(): void {
    if (!name.value.trim()) {
        return
    }

    issues.value.push({
        id: nextId++,
        name: name.value.trim(),
        status: status.value,
    })

    name.value = ''
    status.value = '未対応'
}
</script>
