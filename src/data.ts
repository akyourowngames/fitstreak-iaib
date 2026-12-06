import type { ActivityId, Energy } from './types'
import type { IconName } from './components/Icon'

export interface ActivityMeta {
  id: ActivityId
  label: string
  color: string
  icon: IconName
}

export const ACTIVITIES: ActivityMeta[] = [
  { id: 'walk', label: 'Walk', color: '#E8B23E', icon: 'walk' },
  { id: 'run', label: 'Run', color: '#E0603A', icon: 'run' },
  { id: 'cycle', label: 'Cycle', color: '#6E93BC', icon: 'cycle' },
  { id: 'sports', label: 'Sports', color: '#4A7B5C', icon: 'sports' },
  { id: 'yoga', label: 'Yoga', color: '#AE7A9C', icon: 'yoga' },
  { id: 'swim', label: 'Swim', color: '#4C9DA0', icon: 'swim' },
  { id: 'strength', label: 'Strength', color: '#6C6151', icon: 'strength' },
  { id: 'dance', label: 'Dance', color: '#D48CA0', icon: 'dance' },
]

export const ACTIVITY_MAP: Record<ActivityId, ActivityMeta> = Object.fromEntries(
  ACTIVITIES.map((a) => [a.id, a]),
) as Record<ActivityId, ActivityMeta>

export const ENERGY_LEVELS: { value: Energy; label: string }[] = [
  { value: 1, label: 'Drained' },
  { value: 2, label: 'Low' },
  { value: 3, label: 'Steady' },
  { value: 4, label: 'Good' },
  { value: 5, label: 'Electric' },
]

export const DEFAULT_GOAL = 300
export const GOAL_PRESETS = [150, 200, 300, 400, 500]
export const MIN_GOAL = 30
export const MAX_GOAL = 3000
