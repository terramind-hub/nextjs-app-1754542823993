'use client'

import { ProfileForm } from '@/components/profile-form'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>
              Update your personal details and fitness preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProfileForm />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
            <CardDescription>
              Your fitness journey at a glance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Total Workouts</span>
              <span className="text-sm text-muted-foreground">42</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">Days Active</span>
              <span className="text-sm text-muted-foreground">28</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">Goals Achieved</span>
              <span className="text-sm text-muted-foreground">3</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}