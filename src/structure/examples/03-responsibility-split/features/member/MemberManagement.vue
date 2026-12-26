<template>
    <section class="management-section member-management">
        <h2>メンバー管理</h2>
        <MemberForm @add="addMember" />
        <MemberTable :members="members" />
    </section>
</template>

<script setup lang="ts">
import MemberForm from './MemberForm.vue'
import MemberTable from './MemberTable.vue'
import { useMember } from './useMember'

const { members, addMember } = useMember()
</script>
