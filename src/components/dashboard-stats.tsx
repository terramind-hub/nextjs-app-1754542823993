'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity, Target, TrendingUp, Zap } from 'lucide-react'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { Workout, Goal } from '@/types/fitness'

export function DashboardStats() {
  const [workouts] = useLocalStorage<Workout[]>('workouts', [])
  const [goals] = useLocalStorage<Goal[]>('goals', [])

  const thisWeekWorkouts = workouts.filter(workout => {
    const workoutDate = new Date(workout.date)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return workoutDate >= weekAgo
  }).length

  const completedGoals = goals.filter(goal => goal.progress >= goal.target).length
  const totalCalories = workouts.reduce((sum, workout) => sum + (workout.calories || 0), 0)
  const avgWorkoutDuration = workouts.length > 0 
    ? Math.round(workouts.reduce((sum, workout) => sum + (workout.duration || 0), 0) / workouts.length)
    : 0

  const stats = [
    {
      title: 'Workouts This Week',
      value: thisWeekWorkouts,
      icon: Activity,
      description: 'Keep up the momentum!'
    },
    {
      title: 'Goals Completed',
      value: completedGoals,
      icon: Target,
      description: `${goals.length - completedGoals} remaining`
    },
    {
      title: 'Total Calories',
      value: totalCalories,
      icon: Zap,
      description: 'Calories burned'
    },
    {
      title: 'Avg Duration',
      value: `${avgWorkoutDuration}m`,
      icon: TrendingUp,
      description: 'Per workout'
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}