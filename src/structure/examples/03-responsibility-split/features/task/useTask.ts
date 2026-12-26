import { ref } from 'vue'
import type { Task, TaskInput } from './types'

export function useTask() {
    const tasks = ref<Task[]>([])
    let nextId = 1

    function addTask(input: TaskInput): void {
        tasks.value.push({
            id: nextId++,
            ...input,
        })
    }

    return { tasks, addTask }
}
