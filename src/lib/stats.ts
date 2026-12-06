import type { ActivityId, Entry } from '../types'
import { ACTIVITY_MAP } from '../data'
import { diffDays, keyPlusDays, lastNDays, weekdayLong } from './dates'

export interface ActivitySlice {
  id: ActivityId
  minutes: number
  sessions: number
}

export interface WeekStats {
  last7: string[]
  minutesByDay: Record<string, number>
  total: number
  activeDays: number
  sessions: number
  byActivity: ActivitySlice[]
  prevTotal: number
  delta: number
}

function groupByActivity(entries: Entry[]): ActivitySlice[] {
  const map = new Map<ActivityId, ActivitySlice>()
  for (const entry of entries) {
    const slice = map.get(entry.activity) ?? {
      id: entry.activity,
      minutes: 0,
      sessions: 0,
    }
    slice.minutes += entry.minutes
    slice.sessions += 1
    map.set(entry.activity, slice)
  }
  return [...map.values()].sort((a, b) => b.minutes - a.minutes || b.sessions - a.sessions)
}

export function getWeekStats(entries: Entry[], today: string): WeekStats {
  const last7 = lastNDays(7, today)
  const window = new Set(last7)
  const weekEntries = entries.filter((e) => window.has(e.date))

  const minutesByDay: Record<string, number> = {}
  for (const key of last7) minutesByDay[key] = 0
  let total = 0
  const activeDaySet = new Set<string>()
  for (const entry of weekEntries) {
    minutesByDay[entry.date] += entry.minutes
    total += entry.minutes
    activeDaySet.add(entry.date)
  }

  const prevWindow = new Set(lastNDays(7, keyPlusDays(today, -7)))
  const prevTotal = entries
    .filter((e) => prevWindow.has(e.date))
    .reduce((sum, e) => sum + e.minutes, 0)

  return {
    last7,
    minutesByDay,
    total,
    activeDays: activeDaySet.size,
    sessions: weekEntries.length,
    byActivity: groupByActivity(weekEntries),
    prevTotal,
    delta: total - prevTotal,
  }
}

export function getActivityTotals(entries: Entry[]): ActivitySlice[] {
  return groupByActivity(entries)
}

export function getStreak(entries: Entry[], today: string): number {
  const dates = new Set(entries.map((e) => e.date))
  let cursor = dates.has(today) ? today : keyPlusDays(today, -1)
  if (!dates.has(cursor)) return 0
  let streak = 0
  while (dates.has(cursor)) {
    streak += 1
    cursor = keyPlusDays(cursor, -1)
  }
  return streak
}

export function getLatestEntry(entries: Entry[]): Entry | null {
  if (entries.length === 0) return null
  return entries.reduce((latest, entry) => {
    if (entry.date > latest.date) return entry
    if (entry.date === latest.date && entry.createdAt > latest.createdAt) return entry
    return latest
  }, entries[0])
}

export function getDaysSinceLast(entries: Entry[], today: string): number | null {
  const latest = getLatestEntry(entries)
  if (!latest) return null
  return Math.max(0, diffDays(latest.date, today))
}

export function getAverageEnergy(entries: Entry[]): number | null {
  if (entries.length === 0) return null
  return entries.reduce((sum, e) => sum + e.energy, 0) / entries.length
}

export function getMostActiveWeekday(entries: Entry[]): { day: string; minutes: number } | null {
  if (entries.length === 0) return null
  const totals = new Map<string, number>()
  for (const entry of entries) {
    const day = weekdayLong(entry.date)
    totals.set(day, (totals.get(day) ?? 0) + entry.minutes)
  }
  let best: { day: string; minutes: number } | null = null
  for (const [day, minutes] of totals) {
    if (!best || minutes > best.minutes) best = { day, minutes }
  }
  return best
}

export function activityLabel(id: ActivityId): string {
  return ACTIVITY_MAP[id].label
}
