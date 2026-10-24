export interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

export interface Task {
  id: string
  title: string
  description?: string
  status: 'TODO' | 'IN_PROGRESS' | 'DONE'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export interface TaskStats {
  total: number
  todo: number
  inProgress: number
  done: number
  byPriority: {
    low: number
    medium: number
    high: number
    urgent: number
  }
}