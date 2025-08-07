export interface Exercise {
  id: string
  name: string
  sets: Set[]
  notes?: string
}

export interface Set {
  reps: number
  weight?: number
  duration?: number
}

export interface Workout {
  id: string
  name: string
  date: string
  exercises: Exercise[]
  duration?: number
  calories?: number
  notes?: string
}

export interface Goal {
  id: string
  title: string
  description?: string
  type: 'weight_loss' | 'muscle_gain' | 'strength' | 'endurance' | 'custom'
  target: number
  progress: number
  unit: string
  deadline?: string
  createdAt: string
}

export interface UserProfile {
  name: string
  age?: number
  weight?: number
  height?: number
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
  goals: string[]
}

export interface Activity {
  id: string
  date: string
  type: 'workout' | 'cardio' | 'rest'
  duration?: number
  calories?: number
  notes?: string
}