import { Calendar, Clock, TrendingUp } from 'lucide-react'
import { clsx } from 'clsx'

interface Goal {
  id: string
  title: string
  description: string
  progress: number
  dueDate: string
  category: 'fitness' | 'career' | 'personal' | 'education'
  status: 'active' | 'completed' | 'paused'
}

interface GoalCardProps {
  goal: Goal
}

const categoryColors = {
  fitness: 'bg-green-100 text-green-800',
  career: 'bg-blue-100 text-blue-800',
  personal: 'bg-purple-100 text-purple-800',
  education: 'bg-yellow-100 text-yellow-800'
}

const statusColors = {
  active: 'bg-green-500',
  completed: 'bg-blue-500',
  paused: 'bg-gray-500'
}

export function GoalCard({ goal }: GoalCardProps) {
  const dueDate = new Date(goal.dueDate)
  const daysUntilDue = Math.ceil((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={clsx('w-3 h-3 rounded-full', statusColors[goal.status])} />
          <span className={clsx('px-2 py-1 rounded-full text-xs font-medium', categoryColors[goal.category])}>
            {goal.category}
          </span>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">{goal.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{goal.description}</p>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-semibold text-primary-600">{goal.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${goal.progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-1" />
          <span>{daysUntilDue} days left</span>
        </div>
        <div className="flex items-center">
          <TrendingUp className="w-4 h-4 mr-1" />
          <span>On track</span>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <button className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Update
        </button>
        <button className="flex-1 px-3 py-2 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
          Details
        </button>
      </div>
    </div>
  )
}
