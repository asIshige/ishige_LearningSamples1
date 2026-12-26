export type IssueStatus = '未対応' | '対応中' | '完了'

export interface Issue {
    id: number
    name: string
    status: IssueStatus
}

export type IssueInput = Omit<Issue, 'id'>
