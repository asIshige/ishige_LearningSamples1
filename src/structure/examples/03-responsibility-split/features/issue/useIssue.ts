import { ref } from 'vue'
import type { Issue, IssueInput } from './types'

export function useIssue() {
    const issues = ref<Issue[]>([])
    let nextId = 1

    function addIssue(input: IssueInput): void {
        issues.value.push({
            id: nextId++,
            ...input,
        })
    }

    return { issues, addIssue }
}
