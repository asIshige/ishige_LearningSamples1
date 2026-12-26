<template>
    <h1 class="screen-title">プロジェクト管理画面</h1>
    <MemberManagement />
    <TaskManagement />
    <IssueManagement />
</template>

<script setup lang="ts">
import MemberManagement from './components/MemberManagement.vue'
import TaskManagement from './components/TaskManagement.vue'
import IssueManagement from './components/IssueManagement.vue'
</script>
