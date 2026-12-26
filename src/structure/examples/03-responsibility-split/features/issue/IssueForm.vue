<template>
    <form class="management-form" @submit.prevent="submitForm">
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
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { IssueInput, IssueStatus } from './types'

const emit = defineEmits<{ add: [input: IssueInput] }>()

const name = ref('')
const status = ref<IssueStatus>('未対応')

function submitForm(): void {
    if (!name.value.trim()) {
        return
    }

    emit('add', {
        name: name.value.trim(),
        status: status.value,
    })

    name.value = ''
    status.value = '未対応'
}
</script>
