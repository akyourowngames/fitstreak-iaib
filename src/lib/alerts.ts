import type { Entry } from '../types'
import type { IconName } from '../components/Icon'
import type { WeekStats } from './stats'
import { diffDays, formatShort, keyPlusDays } from './dates'

export type AlertTone = 'warning' | 'info' | 'success' | 'danger'

export interface SmartAlert {
  id: string
  tone: AlertTone
  icon: IconName
  title: string
  message: string
}

export function getAlerts(
  entries: Entry[],
  stats: WeekStats,
  goal: number,
  today: string,
): SmartAlert[] {
  const alerts: SmartAlert[] = []
  const latest = entries.length
    ? entries.reduce((a, b) => (b.date > a.date ? b : a), entries[0])
    : null
  const daysSince = latest ? Math.max(0, diffDays(latest.date, today)) : null
  const remaining = goal - stats.total

  if (entries.length === 0) {
    alerts.push({
      id: 'fresh',
      tone: 'info',
      icon: 'sparkle',
      title: 'Fresh page, fresh start',
      message:
        'Nothing stamped yet. A 10-minute walk counts — log it and put the first mark on the page.',
    })
  }

  if (daysSince !== null && daysSince >= 3) {
    alerts.push({
      id: 'inactive',
      tone: 'danger',
      icon: 'alert',
      title: 'Time to move',
      message:
        daysSince === 3
          ? 'No activity logged for 3 days. Time to move!'
          : `No activity logged for ${daysSince} days. Time to move! Last stamp was ${formatShort(latest!.date)}.`,
    })
  }

  if (goal > 0 && remaining > 0) {
    alerts.push({
      id: 'shortfall',
      tone: remaining <= Math.max(30, Math.round(goal * 0.15)) ? 'info' : 'warning',
      icon: 'target',
      title: remaining <= Math.max(30, Math.round(goal * 0.15)) ? 'So close!' : 'Goal in sight',
      message: `You're ${remaining} minute${remaining === 1 ? '' : 's'} short of this week's goal.`,
    })
  } else if (goal > 0 && stats.total >= goal) {
    alerts.push({
      id: 'goal-hit',
      tone: 'success',
      icon: 'trophy',
      title: 'Weekly goal complete',
      message: `${stats.total} active minutes in the last 7 days — ${stats.total - goal} over your ${goal}-minute goal. Beautifully consistent.`,
    })
  }

  if (daysSince !== null && (daysSince === 1 || daysSince === 2)) {
    alerts.push({
      id: 'rest',
      tone: 'info',
      icon: 'bolt',
      title: daysSince === 1 ? 'Rest day, huh?' : 'Two days quiet',
      message: `Last activity was ${daysSince} day${daysSince === 1 ? '' : 's'} ago (${formatShort(latest!.date)}). A short walk today keeps the rhythm warm.`,
    })
  }

  if (daysSince !== null && daysSince > 0 && daysSince < 3) {
    alerts.push({
      id: 'today-blank',
      tone: 'info',
      icon: 'calendar',
      title: 'Today is a blank page',
      message: `No move stamped for ${formatShort(today)} yet. Even 15 minutes keeps your week ticking.`,
    })
  }

  if (stats.sessions > 0) {
    const perDay = Math.round(stats.total / stats.activeDays)
    alerts.push({
      id: 'glance',
      tone: 'info',
      icon: 'note',
      title: 'This week at a glance',
      message: `${stats.sessions} session${stats.sessions === 1 ? '' : 's'} across ${stats.activeDays} active day${stats.activeDays === 1 ? '' : 's'} — about ${perDay} min on the days you moved.`,
    })
  }

  if (stats.activeDays > 0 && stats.activeDays < 4) {
    alerts.push({
      id: 'spread',
      tone: 'info',
      icon: 'calendar',
      title: 'Spread the sweat',
      message: `You moved on ${stats.activeDays} of the last 7 days. Aim for 4+ active days — short sessions count just as much.`,
    })
  }

  if (stats.prevTotal > 0 && stats.delta !== 0) {
    alerts.push({
      id: 'trend',
      tone: stats.delta > 0 ? 'success' : 'info',
      icon: 'trend',
      title: stats.delta > 0 ? 'Trending up' : 'Slight dip',
      message:
        stats.delta > 0
          ? `You're ${stats.delta} minutes ahead of the previous 7 days. Keep that line going up.`
          : `That's ${Math.abs(stats.delta)} minutes below the 7 days before. One solid session flips it.`,
    })
  }

  const expiringDay = keyPlusDays(today, -6)
  const expiringMinutes = stats.minutesByDay[expiringDay] ?? 0
  if (expiringMinutes > 0) {
    alerts.push({
      id: 'expiry',
      tone: 'info',
      icon: 'clock',
      title: 'Rolling window',
      message: `Tomorrow, ${expiringMinutes} min from ${formatShort(expiringDay)} rolls out of your 7-day window. Another walk keeps the total steady.`,
    })
  }

  return alerts.slice(0, 4)
}
