<template>
    <h1 class="screen-title">プロジェクト管理画面</h1>
    <MemberManagement />
    <TaskManagement />
    <IssueManagement />
</template>

<script setup lang="ts">
import MemberManagement from './features/member/MemberManagement.vue'
import TaskManagement from './features/task/TaskManagement.vue'
import IssueManagement from './features/issue/IssueManagement.vue'
</script>
