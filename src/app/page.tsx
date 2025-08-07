'use client'

import { DashboardStats } from '@/components/dashboard-stats'
import { RecentWorkouts } from '@/components/recent-workouts'
import { ProgressChart } from '@/components/progress-chart'
import { GoalProgress } from '@/components/goal-progress'
import { QuickActions } from '@/components/quick-actions'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>
      
      <DashboardStats />
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProgressChart />
        </div>
        <div className="space-y-6">
          <QuickActions />
          <GoalProgress />
        </div>
      </div>
      
      <RecentWorkouts />
    </div>
  )
}