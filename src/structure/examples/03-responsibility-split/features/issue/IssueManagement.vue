<template>
    <section class="management-section issue-management">
        <h2>課題管理</h2>
        <IssueForm @add="addIssue" />
        <IssueTable :issues="issues" />
    </section>
</template>

<script setup lang="ts">
import IssueForm from './IssueForm.vue'
import IssueTable from './IssueTable.vue'
import { useIssue } from './useIssue'

const { issues, addIssue } = useIssue()
</script>
