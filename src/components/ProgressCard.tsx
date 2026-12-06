import type { WeekStats } from '../lib/stats'
import type { Entry } from '../types'
import { getStreak } from '../lib/stats'
import { dayNumber, weekdayShort, formatLong } from '../lib/dates'
import { Icon } from './Icon'

interface ProgressCardProps {
  stats: WeekStats
  goal: number
  today: string
  streakEntries: Entry[]
  onGoalClick: () => void
}

export function ProgressCard({ stats, goal, today, streakEntries, onGoalClick }: ProgressCardProps) {
  const pct = goal > 0 ? Math.round((stats.total / goal) * 100) : 0
  const barPct = Math.min(pct, 100)
  const remaining = Math.max(0, goal - stats.total)
  const complete = goal > 0 && stats.total >= goal
  const streak = getStreak(streakEntries, today)
  const avgPerActiveDay = stats.activeDays > 0 ? Math.round(stats.total / stats.activeDays) : 0

  return (
    <section className="card progress-card" id="dashboard" aria-labelledby="week-title">
      <div className="card-pad">
        <div className="progress-head">
          <div>
            <p className="micro">
              <span className="micro-dot" aria-hidden="true" />
              Last 7 days · rolling window
            </p>
            <h2 className="week-title" id="week-title">
              <span className="week-number">{stats.total}</span>
              <span className="week-goal">
                {' '}
                / {goal} <small>active min goal</small>
              </span>
            </h2>
            <div className="week-subrow">
              <span className="week-caption">
                {complete
                  ? 'Weekly goal complete. Take a bow.'
                  : remaining === goal
                    ? 'A fresh week is waiting for its first stamp.'
                    : `${remaining} min left to hit this week's goal.`}
              </span>
              {stats.prevTotal > 0 && stats.delta !== 0 && (
                <span className={`trend-chip ${stats.delta > 0 ? 'up' : 'down'}`}>
                  <Icon name="trend" size={13} />
                  {stats.delta > 0 ? '+' : '−'}
                  {Math.abs(stats.delta)} vs prev 7d
                </span>
              )}
            </div>
          </div>
          <button type="button" className="btn btn-sm btn-paper" onClick={onGoalClick}>
            <Icon name="target" size={15} />
            Edit goal
          </button>
        </div>

        <div
          className={`goalbar ${complete ? 'is-complete' : ''}`}
          role="progressbar"
          aria-label="Progress towards your weekly active-minutes goal"
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={Math.min(stats.total, goal)}
          aria-valuetext={`${Math.min(stats.total, goal)} of ${goal} minutes`}
        >
          <div className="goalbar-fill" style={{ width: `${barPct}%` }}>
            <span className="goalbar-shine" aria-hidden="true" />
          </div>
        </div>
        <div className="goalbar-meta">
          <span>
            <b>{pct}%</b> of weekly goal
          </span>
          <span>
            {complete ? (
              <span className="goal-done-stamp" aria-hidden="true">
                <Icon name="check" size={12} /> done
              </span>
            ) : (
              `${Math.min(stats.total, goal)} of ${goal} min`
            )}
          </span>
        </div>

        <div className="week-strip" aria-label="Your last seven days, oldest to today">
          {stats.last7.map((key) => {
            const minutes = stats.minutesByDay[key] ?? 0
            const isToday = key === today
            return (
              <div
                key={key}
                className={`day-tile ${minutes > 0 ? 'has-move' : ''} ${isToday ? 'is-today' : ''}`}
                title={`${formatLong(key)} — ${minutes} minute${minutes === 1 ? '' : 's'}`}
              >
                <span className="day-name">{weekdayShort(key)}</span>
                <span className="day-num">{dayNumber(key)}</span>
                <span className="day-mins">{minutes > 0 ? `${minutes}m` : '·'}</span>
                {minutes > 0 && (
                  <span className="stamp-mark" aria-hidden="true">
                    <Icon name="check" size={11} />
                  </span>
                )}
                {isToday && <span className="today-tag">today</span>}
              </div>
            )
          })}
        </div>

        <div className="stat-grid">
          <StatTile
            icon="flame"
            tone="tomato"
            value={`${streak} day${streak === 1 ? '' : 's'}`}
            label={streak > 0 ? 'current streak — keep it lit' : 'current streak — light it up'}
          />
          <StatTile
            icon="calendar"
            tone="sage"
            value={`${stats.activeDays}/7`}
            label="active days this week"
          />
          <StatTile
            icon="clock"
            tone="mustard"
            value={avgPerActiveDay > 0 ? `${avgPerActiveDay} min` : '—'}
            label="average on active days"
          />
        </div>
      </div>
    </section>
  )
}

function StatTile({
  icon,
  tone,
  value,
  label,
}: {
  icon: 'flame' | 'calendar' | 'clock'
  tone: 'tomato' | 'sage' | 'mustard'
  value: string
  label: string
}) {
  return (
    <div className={`stat-tile tone-${tone}`}>
      <span className="stat-icon">
        <Icon name={icon} size={17} />
      </span>
      <div>
        <strong className="stat-value">{value}</strong>
        <span className="stat-label">{label}</span>
      </div>
    </div>
  )
}
