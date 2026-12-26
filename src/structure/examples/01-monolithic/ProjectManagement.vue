<template>
    <h1 class="screen-title">プロジェクト管理画面</h1>

    <section class="management-section member-management">
        <h2>メンバー管理</h2>
        <form class="management-form" @submit.prevent="addMember">
            <label>
                <span>氏名</span>
                <input v-model="memberName" placeholder="氏名" required />
            </label>
            <label>
                <span>役割</span>
                <input v-model="memberRole" placeholder="役割" required />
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

    <section class="management-section task-management">
        <h2>作業管理</h2>
        <form class="management-form" @submit.prevent="addTask">
            <label>
                <span>作業名</span>
                <input v-model="taskName" placeholder="作業名" required />
            </label>
            <label>
                <span>期限</span>
                <input type="date" v-model="taskDeadline" required />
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

    <section class="management-section issue-management">
        <h2>課題管理</h2>
        <form class="management-form" @submit.prevent="addIssue">
            <label>
                <span>課題名</span>
                <input v-model="issueName" placeholder="課題名" required />
            </label>
            <label>
                <span>状態</span>
                <select v-model="issueStatus">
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

interface Member {
    id: number
    name: string
    role: string
}

interface Task {
    id: number
    name: string
    deadline: string
}

type IssueStatus = '未対応' | '対応中' | '完了'

interface Issue {
    id: number
    name: string
    status: IssueStatus
}

const members = ref<Member[]>([])
const memberName = ref('')
const memberRole = ref('')
let nextMemberId = 1

const tasks = ref<Task[]>([])
const taskName = ref('')
const taskDeadline = ref('')
let nextTaskId = 1

const issues = ref<Issue[]>([])
const issueName = ref('')
const issueStatus = ref<IssueStatus>('未対応')
let nextIssueId = 1

function addMember(): void {
    if (!memberName.value.trim() || !memberRole.value.trim()) {
        return
    }

    members.value.push({
        id: nextMemberId++,
        name: memberName.value.trim(),
        role: memberRole.value.trim(),
    })

    memberName.value = ''
    memberRole.value = ''
}

function addTask(): void {
    if (!taskName.value.trim() || !taskDeadline.value) {
        return
    }

    tasks.value.push({
        id: nextTaskId++,
        name: taskName.value.trim(),
        deadline: taskDeadline.value,
    })

    taskName.value = ''
    taskDeadline.value = ''
}

function addIssue(): void {
    if (!issueName.value.trim()) {
        return
    }

    issues.value.push({
        id: nextIssueId++,
        name: issueName.value.trim(),
        status: issueStatus.value,
    })

    issueName.value = ''
    issueStatus.value = '未対応'
}
</script>
