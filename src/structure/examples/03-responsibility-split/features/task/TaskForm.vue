<template>
    <form class="management-form" @submit.prevent="submitForm">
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
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { TaskInput } from './types'

const emit = defineEmits<{ add: [input: TaskInput] }>()

const name = ref('')
const deadline = ref('')

function submitForm(): void {
    if (!name.value.trim() || !deadline.value) {
        return
    }

    emit('add', {
        name: name.value.trim(),
        deadline: deadline.value,
    })

    name.value = ''
    deadline.value = ''
}
</script>
