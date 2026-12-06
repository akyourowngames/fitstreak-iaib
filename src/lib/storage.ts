import { ACTIVITY_IDS, type ActivityId, type AppState, type Energy, type Entry } from '../types'
import { DEFAULT_GOAL, MAX_GOAL, MIN_GOAL } from '../data'
import { isDateKey, keyPlusDays } from './dates'

export const STATE_KEY = 'fitstreak.state.v1'

export function uid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `e-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function sanitizeEntry(raw: unknown): Entry | null {
  if (!raw || typeof raw !== 'object') return null
  const value = raw as Record<string, unknown>
  const activity = value.activity as ActivityId
  if (!ACTIVITY_IDS.includes(activity)) return null
  if (typeof value.date !== 'string' || !isDateKey(value.date)) return null
  if (typeof value.minutes !== 'number' || !Number.isInteger(value.minutes)) return null
  if (value.minutes <= 0 || value.minutes > 1440) return null
  if (typeof value.energy !== 'number' || value.energy < 1 || value.energy > 5) return null
  if (typeof value.id !== 'string' || !value.id) return null
  const note = typeof value.note === 'string' ? value.note.slice(0, 120) : undefined
  return {
    id: value.id,
    date: value.date,
    activity,
    minutes: value.minutes,
    energy: value.energy as Energy,
    ...(note ? { note } : {}),
    createdAt:
      typeof value.createdAt === 'number' && Number.isFinite(value.createdAt)
        ? value.createdAt
        : Date.now(),
  }
}

export function emptyState(): AppState {
  return { version: 1, weeklyGoal: DEFAULT_GOAL, entries: [] }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STATE_KEY)
    if (!raw) return emptyState()
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const goalNum = Number(parsed.weeklyGoal)
    const weeklyGoal = Number.isFinite(goalNum)
      ? Math.min(MAX_GOAL, Math.max(MIN_GOAL, Math.round(goalNum)))
      : DEFAULT_GOAL
    const entries = Array.isArray(parsed.entries)
      ? parsed.entries.map(sanitizeEntry).filter((e): e is Entry => e !== null)
      : []
    return { version: 1, weeklyGoal, entries }
  } catch {
    return emptyState()
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state))
  } catch {
    // Storage can be unavailable in private modes; the app still works for the session.
  }
}

export function makeDemoEntries(today: string): Entry[] {
  const rows: [number, ActivityId, number, Energy, string][] = [
    [0, 'walk', 25, 4, 'Morning loop around the park'],
    [0, 'strength', 10, 3, 'Desk-break squats'],
    [-1, 'cycle', 35, 4, 'Cycled to tuition'],
    [-2, 'yoga', 15, 3, 'Evening stretch'],
    [-4, 'sports', 45, 5, 'Football with cousins'],
    [-6, 'walk', 20, 3, 'Walked home from school'],
    [-8, 'swim', 30, 4, 'Pool session'],
    [-10, 'run', 18, 3, 'Slow jog with music'],
  ]
  const now = Date.now()
  return rows.map(([offset, activity, minutes, energy, note], index) => ({
    id: uid(),
    date: keyPlusDays(today, offset),
    activity,
    minutes,
    energy,
    note,
    createdAt: now - index * 60_000,
  }))
}
