import type { Entry } from '../types'
import { ACTIVITY_MAP } from '../data'
import type { WeekStats } from './stats'
import { getAverageEnergy, getDaysSinceLast, getMostActiveWeekday } from './stats'
import { formatShort } from './dates'

export interface CoachTip {
  title: string
  body: string
}

export function getCoachTips(
  entries: Entry[],
  stats: WeekStats,
  goal: number,
  today: string,
): CoachTip[] {
  if (entries.length === 0) {
    return [
      {
        title: 'Start with ten',
        body: 'Pick a 10-minute walk after school or dinner. Small and repeatable beats big and skipped — stamp it when you get back.',
      },
      {
        title: 'Anchor it to a habit',
        body: 'Pair movement with something you already do daily: the walk to tuition, a stretch before homework, or one song of dancing.',
      },
    ]
  }

  const tips: CoachTip[] = []
  const daysSince = getDaysSinceLast(entries, today)
  const avgEnergy = getAverageEnergy(entries)
  const top = stats.byActivity[0]
  const remaining = Math.max(0, goal - stats.total)
  const mostActiveDay = getMostActiveWeekday(entries)

  if (daysSince !== null && daysSince >= 2) {
    tips.push({
      title: 'Break the pause',
      body: `Your last stamp was ${formatShort(entries.reduce((a, b) => (b.date > a.date ? b : a), entries[0]).date)}. Shoes on for 10 minutes before dinner — zero is the only bad number.`,
    })
  } else if (avgEnergy !== null && avgEnergy <= 2.4) {
    tips.push({
      title: 'Recover smarter',
      body: `Your average post-activity energy is ${avgEnergy.toFixed(1)}/5. Try a lighter yoga or walking session tomorrow, and keep sessions shorter than usual.`,
    })
  } else if (top && top.minutes / Math.max(stats.total, 1) >= 0.6) {
    tips.push({
      title: 'Mix it up',
      body: `${ACTIVITY_MAP[top.id].label} is ${Math.round((top.minutes / stats.total) * 100)}% of your week. Swap in one yoga or swim session to use different muscles and stay interested.`,
    })
  } else if (remaining > 0) {
    tips.push({
      title: 'Bookend the day',
      body: `You need ${remaining} more minutes this week. Two 20-minute walks — one before school, one after — would cover most of it.`,
    })
  } else {
    tips.push({
      title: 'Cash in the calm',
      body: 'You have already passed your weekly goal. Keep the remaining sessions easy — a stretch or an easy walk protects the streak without draining you.',
    })
  }

  if (remaining > 0) {
    const dailyNeed = Math.ceil(remaining / 7)
    tips.push({
      title: 'The gentle maths',
      body: `${remaining} minutes to go. Spread evenly, that's only ${dailyNeed} extra minutes a day — shorter than one episode of your favourite show.`,
    })
  } else if (mostActiveDay) {
    tips.push({
      title: 'Copy your best day',
      body: `${mostActiveDay.day}s are your superpower — ${mostActiveDay.minutes} minutes in total. Schedule your next session on a ${mostActiveDay.day} and repeat what worked.`,
    })
  }

  if (tips.length < 2) {
    tips.push({
      title: 'Protect the streak',
      body: 'Consistency beats intensity. A slow 10-minute evening walk still counts and keeps your stamp chain alive.',
    })
  }

  return tips.slice(0, 2)
}
