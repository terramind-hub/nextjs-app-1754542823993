'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { Workout } from '@/types/fitness'
import { formatDistanceToNow } from 'date-fns'

export function RecentWorkouts() {
  const [workouts] = useLocalStorage<Workout[]>('workouts', [])
  
  const recentWorkouts = workouts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Workouts</CardTitle>
        <CardDescription>
          Your latest training sessions
        </CardDescription>
      </CardHeader>
      <CardContent>
        {recentWorkouts.length === 0 ? (
          <p className="text-sm text-muted-foreground">No workouts recorded yet.</p>
        ) : (
          <div className="space-y-4">
            {recentWorkouts.map((workout) => (
              <div key={workout.id} className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {workout.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatDistanceToNow(new Date(workout.date), { addSuffix: true })}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">
                    {workout.exercises.length} exercises
                  </Badge>
                  {workout.duration && (
                    <Badge variant="outline">
                      {workout.duration}m
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}