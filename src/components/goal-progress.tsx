'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { Goal } from '@/types/fitness'

export function GoalProgress() {
  const [goals] = useLocalStorage<Goal[]>('goals', [])
  
  const activeGoals = goals.filter(goal => goal.progress < goal.target).slice(0, 3)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Goal Progress</CardTitle>
        <CardDescription>
          Track your fitness objectives
        </CardDescription>
      </CardHeader>
      <CardContent>
        {activeGoals.length === 0 ? (
          <p className="text-sm text-muted-foreground">No active goals. Set some goals to track your progress!</p>
        ) : (
          <div className="space-y-4">
            {activeGoals.map((goal) => {
              const progressPercentage = Math.min((goal.progress / goal.target) * 100, 100)
              return (
                <div key={goal.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{goal.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {goal.progress}/{goal.target} {goal.unit}
                    </p>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}