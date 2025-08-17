'use client'

import { useState } from 'react'
import { Plus, Filter, Search } from 'lucide-react'
import { GoalCard } from './GoalCard'
import { StatsCard } from './StatsCard'

interface Goal {
  id: string
  title: string
  description: string
  progress: number
  dueDate: string
  category: 'fitness' | 'career' | 'personal' | 'education'
  status: 'active' | 'completed' | 'paused'
}

const mockGoals: Goal[] = [
  {
    id: '1',
    title: 'Run 5K Daily',
    description: 'Complete a 5-kilometer run every morning to improve cardiovascular health',
    progress: 75,
    dueDate: '2025-09-01',
    category: 'fitness',
    status: 'active'
  },
  {
    id: '2',
    title: 'Learn React Development',
    description: 'Master React.js by building 3 complete projects',
    progress: 45,
    dueDate: '2025-10-15',
    category: 'education',
    status: 'active'
  },
  {
    id: '3',
    title: 'Read 24 Books',
    description: 'Read 2 books per month to expand knowledge and vocabulary',
    progress: 60,
    dueDate: '2025-12-31',
    category: 'personal',
    status: 'active'
  }
]

export function Dashboard() {
  const [goals] = useState<Goal[]>(mockGoals)
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  const filteredGoals = goals.filter(goal => 
    filter === 'all' || goal.status === filter
  )

  return (
    <section id="dashboard" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Dashboard</h2>
          <p className="text-gray-600">Track your progress and stay accountable to your goals</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatsCard title="Active Goals" value="3" change="+1" />
          <StatsCard title="Completed Goals" value="12" change="+2" />
          <StatsCard title="Success Rate" value="85%" change="+5%" />
          <StatsCard title="Streak Days" value="23" change="+1" />
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search your goals..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Goals</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-5 w-5 mr-2" />
              Filter
            </button>
            <button className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600">
              <Plus className="h-5 w-5 mr-2" />
              Add Goal
            </button>
          </div>
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </div>
    </section>
  )
}