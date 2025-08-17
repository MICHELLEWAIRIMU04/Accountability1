export interface Goal {
  id: string
  title: string
  description: string
  progress: number
  dueDate: string
  category: 'fitness' | 'career' | 'personal' | 'education'
  status: 'active' | 'completed' | 'paused'
}

export interface StatsCardProps {
  title: string
  value: string
  change: string
}

export interface GoalCardProps {
  goal: Goal
}