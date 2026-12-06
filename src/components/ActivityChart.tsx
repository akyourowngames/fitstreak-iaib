import { useState, type CSSProperties } from 'react'
import type { Entry } from '../types'
import { ACTIVITY_MAP } from '../data'
import type { WeekStats } from '../lib/stats'
import { getActivityTotals } from '../lib/stats'
import { Icon } from './Icon'

interface ActivityChartProps {
  entries: Entry[]
  stats: WeekStats
}

export function ActivityChart({ entries, stats }: ActivityChartProps) {
  const [scope, setScope] = useState<'week' | 'all'>('week')
  const rows = scope === 'week' ? stats.byActivity : getActivityTotals(entries)
  const max = Math.max(...rows.map((row) => row.minutes), 1)
  const totalShown = rows.reduce((sum, row) => sum + row.minutes, 0)

  return (
    <section className="card chart-card" aria-labelledby="chart-title">
      <div className="card-pad">
        <div className="card-head">
          <div>
            <p className="micro">Minutes by activity</p>
            <h2 id="chart-title">Where the sweat went</h2>
          </div>
          <div className="segmented" role="group" aria-label="Chart time range">
            <button
              type="button"
              className={scope === 'week' ? 'on' : ''}
              aria-pressed={scope === 'week'}
              onClick={() => setScope('week')}
            >
              7 days
            </button>
            <button
              type="button"
              className={scope === 'all' ? 'on' : ''}
              aria-pressed={scope === 'all'}
              onClick={() => setScope('all')}
            >
              All time
            </button>
          </div>
        </div>

        {rows.length === 0 ? (
          <div className="empty chart-empty">
            <span className="empty-doodle" aria-hidden="true">
              <Icon name="run" size={34} />
            </span>
            <p className="empty-title">No moves in this window yet</p>
            <p className="empty-copy">
              {scope === 'week'
                ? 'Log a walk, a cycle, a tiny stretch — the bars will fill in as you go.'
                : 'Your all-time activity bars appear here after your first entry.'}
            </p>
            <a className="btn btn-sm" href="#log">
              <Icon name="plus" size={15} /> Log your first move
            </a>
          </div>
        ) : (
          <>
            <ul className="bar-list">
              {rows.map((row, index) => {
                const meta = ACTIVITY_MAP[row.id]
                return (
                  <li
                    className="bar-row"
                    key={row.id}
                    style={{ '--ac': meta.color, '--i': index } as CSSProperties}
                  >
                    <span className="bar-icon">
                      <Icon name={meta.icon} size={18} />
                    </span>
                    <div className="bar-body">
                      <div className="bar-label">
                        <span className="bar-name">{meta.label}</span>
                        <span className="bar-value">
                          {row.minutes} min
                          <small>
                            {' '}
                            · {row.sessions} session{row.sessions === 1 ? '' : 's'}
                          </small>
                        </span>
                      </div>
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{ width: `${Math.max((row.minutes / max) * 100, 4)}%` }}
                        />
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
            <p className="chart-foot">
              <Icon name="stamp" size={13} /> {totalShown} minutes across {rows.length}{' '}
              {rows.length === 1 ? 'activity' : 'activities'}
              {scope === 'week' ? ' in the last 7 days' : ' all time'}. Sorted by minutes.
            </p>
          </>
        )}
      </div>
    </section>
  )
}
