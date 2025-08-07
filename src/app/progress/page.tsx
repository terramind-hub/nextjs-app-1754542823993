'use client'

import { ProgressChart } from '@/components/progress-chart'
import { ProgressStats } from '@/components/progress-stats'
import { WeightChart } from '@/components/weight-chart'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function ProgressPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Progress</h1>
      </div>
      
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="weight">Weight</TabsTrigger>
          <TabsTrigger value="strength">Strength</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          <ProgressStats />
          <ProgressChart />
        </TabsContent>
        
        <TabsContent value="weight" className="space-y-6">
          <WeightChart />
        </TabsContent>
        
        <TabsContent value="strength" className="space-y-6">
          <ProgressChart />
        </TabsContent>
      </Tabs>
    </div>
  )
}