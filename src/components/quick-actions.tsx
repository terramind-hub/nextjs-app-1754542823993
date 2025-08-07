'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Target, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>
          Jump into your fitness routine
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Link href="/workouts">
          <Button className="w-full justify-start" variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            Start Workout
          </Button>
        </Link>
        <Link href="/goals">
          <Button className="w-full justify-start" variant="outline">
            <Target className="mr-2 h-4 w-4" />
            Set Goal
          </Button>
        </Link>
        <Link href="/progress">
          <Button className="w-full justify-start" variant="outline">
            <TrendingUp className="mr-2 h-4 w-4" />
            View Progress
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}