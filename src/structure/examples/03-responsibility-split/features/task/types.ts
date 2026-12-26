export interface Task {
    id: number
    name: string
    deadline: string
}

export type TaskInput = Omit<Task, 'id'>
