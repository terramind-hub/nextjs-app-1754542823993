'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { Workout } from '@/types/fitness'
import { format, subDays, eachDayOfInterval } from 'date-fns'

export function ProgressChart() {
  const [workouts] = useLocalStorage<Workout[]>('workouts', [])

  // Generate data for the last 30 days
  const endDate = new Date()
  const startDate = subDays(endDate, 29)
  const dateRange = eachDayOfInterval({ start: startDate, end: endDate })

  const chartData = dateRange.map(date => {
    const dayWorkouts = workouts.filter(workout => {
      const workoutDate = new Date(workout.date)
      return format(workoutDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    })

    const totalCalories = dayWorkouts.reduce((sum, workout) => sum + (workout.calories || 0), 0)
    const totalDuration = dayWorkouts.reduce((sum, workout) => sum + (workout.duration || 0), 0)

    return {
      date: format(date, 'MMM dd'),
      calories: totalCalories,
      duration: totalDuration,
      workouts: dayWorkouts.length
    }
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Progress Overview</CardTitle>
        <CardDescription>
          Your fitness activity over the last 30 days
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="calories" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2}
              name="Calories"
            />
            <Line 
              type="monotone" 
              dataKey="duration" 
              stroke="hsl(var(--destructive))" 
              strokeWidth={2}
              name="Duration (min)"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}