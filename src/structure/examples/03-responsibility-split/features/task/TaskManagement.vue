<template>
    <section class="management-section task-management">
        <h2>作業管理</h2>
        <TaskForm @add="addTask" />
        <TaskTable :tasks="tasks" />
    </section>
</template>

<script setup lang="ts">
import TaskForm from './TaskForm.vue'
import TaskTable from './TaskTable.vue'
import { useTask } from './useTask'

const { tasks, addTask } = useTask()
</script>
