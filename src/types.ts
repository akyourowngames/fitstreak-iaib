export const ACTIVITY_IDS = [
  'walk',
  'run',
  'cycle',
  'sports',
  'yoga',
  'swim',
  'strength',
  'dance',
] as const

export type ActivityId = (typeof ACTIVITY_IDS)[number]

export type Energy = 1 | 2 | 3 | 4 | 5

export interface Entry {
  id: string
  date: string
  activity: ActivityId
  minutes: number
  energy: Energy
  note?: string
  createdAt: number
}

export type NewEntry = Omit<Entry, 'id' | 'createdAt'>

export interface AppState {
  version: 1
  weeklyGoal: number
  entries: Entry[]
}
