export interface Member {
    id: number
    name: string
    role: string
}

export type MemberInput = Omit<Member, 'id'>
