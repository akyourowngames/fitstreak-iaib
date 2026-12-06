import { useMemo, useState } from 'react'
import type { ActivityId, Entry } from '../types'
import { ACTIVITIES, ACTIVITY_MAP, ENERGY_LEVELS } from '../data'
import { formatShort, formatTime, relativeDay } from '../lib/dates'
import { Icon } from './Icon'

interface HistoryProps {
  entries: Entry[]
  today: string
  onEdit: (entry: Entry) => void
  onDelete: (entry: Entry) => void
}

export function History({ entries, today, onEdit, onDelete }: HistoryProps) {
  const [query, setQuery] = useState('')
  const [activity, setActivity] = useState<'all' | ActivityId>('all')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const filtersActive = query.trim() !== '' || activity !== 'all' || from !== '' || to !== ''

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return entries
      .filter((entry) => activity === 'all' || entry.activity === activity)
      .filter((entry) => !from || entry.date >= from)
      .filter((entry) => !to || entry.date <= to)
      .filter((entry) => {
        if (!needle) return true
        const meta = ACTIVITY_MAP[entry.activity]
        const energyLabel = ENERGY_LEVELS[entry.energy - 1]?.label ?? ''
        const haystack = [
          meta.label,
          entry.note ?? '',
          entry.date,
          formatShort(entry.date),
          energyLabel,
          String(entry.minutes),
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(needle)
      })
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt)
  }, [entries, activity, from, to, query])

  const groups = useMemo(() => {
    const map = new Map<string, Entry[]>()
    for (const entry of filtered) {
      const list = map.get(entry.date) ?? []
      list.push(entry)
      map.set(entry.date, list)
    }
    return [...map.entries()].map(([date, list]) => ({
      date,
      entries: list,
      total: list.reduce((sum, entry) => sum + entry.minutes, 0),
    }))
  }, [filtered])

  const invalidRange = from !== '' && to !== '' && from > to

  const clearFilters = () => {
    setQuery('')
    setActivity('all')
    setFrom('')
    setTo('')
  }

  return (
    <section className="card history-card" id="logbook" aria-labelledby="history-title">
      <div className="card-pad">
        <div className="card-head">
          <div>
            <p className="micro">The logbook</p>
            <h2 id="history-title">Every stamp, newest first</h2>
          </div>
          <span className="count-chip">
            {filtered.length} of {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        <div className="filters">
          <div className="search-wrap">
            <Icon name="search" size={17} />
            <input
              type="search"
              className="input search-input"
              placeholder="Search activity, note or minutes…"
              aria-label="Search your logbook"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="select-wrap">
            <label className="sr-only" htmlFor="history-activity-filter">
              Filter by activity
            </label>
            <select
              id="history-activity-filter"
              className="input select"
              value={activity}
              onChange={(event) => setActivity(event.target.value as 'all' | ActivityId)}
            >
              <option value="all">All activities</option>
              {ACTIVITIES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" size={14} className="select-caret" />
          </div>

          <div className="date-range" aria-label="Filter by date range">
            <label className="range-field">
              <span>From</span>
              <input
                type="date"
                className="input"
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                aria-label="From date"
              />
            </label>
            <span className="range-dash" aria-hidden="true">–</span>
            <label className="range-field">
              <span>To</span>
              <input
                type="date"
                className="input"
                value={to}
                onChange={(event) => setTo(event.target.value)}
                aria-label="To date"
              />
            </label>
          </div>

          {filtersActive && (
            <button type="button" className="btn btn-sm btn-ghost clear-btn" onClick={clearFilters}>
              <Icon name="x" size={14} /> Clear
            </button>
          )}
        </div>
        {invalidRange && (
          <p className="filter-hint" role="status">
            <Icon name="alert" size={13} /> The “from” date is after the “to” date — swap them to
            see results.
          </p>
        )}

        {entries.length === 0 ? (
          <div className="empty big-empty">
            <span className="empty-doodle" aria-hidden="true">
              <Icon name="note" size={38} />
            </span>
            <p className="empty-title">Your logbook is empty</p>
            <p className="empty-copy">
              Stamp your first move above and it will land here — newest first, saved in this
              browser forever (or until you tidy up).
            </p>
            <a className="btn btn-sm btn-primary" href="#log">
              <Icon name="plus" size={15} /> Jump to the form
            </a>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            <span className="empty-doodle" aria-hidden="true">
              <Icon name="search" size={32} />
            </span>
            <p className="empty-title">Nothing matches those filters</p>
            <p className="empty-copy">Try a wider date range, a different activity, or clear it all.</p>
            <button type="button" className="btn btn-sm" onClick={clearFilters}>
              <Icon name="reset" size={15} /> Clear filters
            </button>
          </div>
        ) : (
          <div className="log-groups">
            {groups.map((group) => (
              <div className="log-group" key={group.date}>
                <div className="group-head">
                  <span className="group-date">
                    {relativeDay(group.date, today)}
                    {relativeDay(group.date, today) !== formatShort(group.date) && (
                      <small>{formatShort(group.date)}</small>
                    )}
                  </span>
                  <span className="group-total">{group.total} min</span>
                </div>
                {group.entries.map((entry) => {
                  const meta = ACTIVITY_MAP[entry.activity]
                  const energyLabel = ENERGY_LEVELS[entry.energy - 1]?.label
                  return (
                    <article className="log-item" key={entry.id}>
                      <span
                        className="log-icon"
                        style={{ '--ac': meta.color } as React.CSSProperties}
                        aria-hidden="true"
                      >
                        <Icon name={meta.icon} size={20} />
                      </span>
                      <div className="log-main">
                        <div className="log-title">
                          <strong>{meta.label}</strong>
                          <span className="log-minutes">{entry.minutes} min</span>
                        </div>
                        <div className="log-sub">
                          <span
                            className="energy-mini"
                            aria-label={`Energy after: ${energyLabel} (${entry.energy} of 5)`}
                          >
                            {[1, 2, 3, 4, 5].map((level) => (
                              <Icon
                                key={level}
                                name="bolt"
                                size={10}
                                filled={level <= entry.energy}
                              />
                            ))}
                          </span>
                          <span className="dot-sep" aria-hidden="true">·</span>
                          <span>{energyLabel}</span>
                          {entry.note && (
                            <>
                              <span className="dot-sep" aria-hidden="true">·</span>
                              <span className="log-note">“{entry.note}”</span>
                            </>
                          )}
                          <span className="dot-sep log-time-sep" aria-hidden="true">·</span>
                          <span className="log-time">{formatTime(entry.createdAt)}</span>
                        </div>
                      </div>
                      <div className="log-actions">
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label={`Edit ${meta.label} entry from ${formatShort(entry.date)}`}
                          onClick={() => onEdit(entry)}
                        >
                          <Icon name="pencil" size={16} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn danger"
                          aria-label={`Delete ${meta.label} entry from ${formatShort(entry.date)}`}
                          onClick={() => onDelete(entry)}
                        >
                          <Icon name="trash" size={16} />
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
