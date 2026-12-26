import { ref } from 'vue'
import type { Member, MemberInput } from './types'

export function useMember() {
    const members = ref<Member[]>([])
    let nextId = 1

    function addMember(input: MemberInput): void {
        members.value.push({
            id: nextId++,
            ...input,
        })
    }

    return { members, addMember }
}
