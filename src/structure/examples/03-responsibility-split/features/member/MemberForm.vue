<template>
    <form class="management-form" @submit.prevent="submitForm">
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
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { MemberInput } from './types'

const emit = defineEmits<{ add: [input: MemberInput] }>()

const name = ref('')
const role = ref('')

function submitForm(): void {
    if (!name.value.trim() || !role.value.trim()) {
        return
    }

    emit('add', {
        name: name.value.trim(),
        role: role.value.trim(),
    })

    name.value = ''
    role.value = ''
}
</script>
