import { useEffect, useRef, useState } from 'react'
import type { ActivityId } from '../types'
import { ACTIVITIES } from '../data'
import { Icon } from './Icon'

const TIMER_KEY = 'fitstreak.timer.v1'

interface StoredTimer {
  activity: ActivityId
  startedAt: number | null
  accumulated: number
  running: boolean
}

const defaultTimer: StoredTimer = {
  activity: 'walk',
  startedAt: null,
  accumulated: 0,
  running: false,
}

function loadTimer(): StoredTimer {
  try {
    const raw = localStorage.getItem(TIMER_KEY)
    if (!raw) return defaultTimer
    const parsed = JSON.parse(raw) as Partial<StoredTimer>
    const activity = ACTIVITIES.some((item) => item.id === parsed.activity)
      ? (parsed.activity as ActivityId)
      : 'walk'
    return {
      activity,
      startedAt: typeof parsed.startedAt === 'number' ? parsed.startedAt : null,
      accumulated:
        typeof parsed.accumulated === 'number' && parsed.accumulated >= 0
          ? parsed.accumulated
          : 0,
      running: parsed.running === true,
    }
  } catch {
    return defaultTimer
  }
}

function formatElapsed(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`
}

interface TimerCardProps {
  onFinish: (activity: ActivityId, minutes: number) => void
}

export function TimerCard({ onFinish }: TimerCardProps) {
  const [timer, setTimer] = useState<StoredTimer>(loadTimer)
  const [now, setNow] = useState(() => Date.now())
  const saveRef = useRef(timer)

  useEffect(() => {
    saveRef.current = timer
    try {
      localStorage.setItem(TIMER_KEY, JSON.stringify(timer))
    } catch {
      // Timer continues in memory if storage is unavailable.
    }
  }, [timer])

  useEffect(() => {
    if (!timer.running) return
    const interval = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(interval)
  }, [timer.running])

  const elapsed =
    timer.accumulated + (timer.running && timer.startedAt ? now - timer.startedAt : 0)

  const toggle = () => {
    if (timer.running) {
      setTimer((current) => ({
        ...current,
        running: false,
        accumulated:
          current.accumulated + (current.startedAt ? Date.now() - current.startedAt : 0),
        startedAt: null,
      }))
      setNow(Date.now())
    } else {
      setTimer((current) => ({ ...current, running: true, startedAt: Date.now() }))
      setNow(Date.now())
    }
  }

  const reset = () => {
    setTimer({ ...defaultTimer, activity: timer.activity })
    setNow(Date.now())
  }

  const finish = () => {
    if (elapsed < 1000) return
    const minutes = Math.min(1440, Math.max(1, Math.ceil(elapsed / 60_000)))
    onFinish(timer.activity, minutes)
    setTimer({ ...defaultTimer, activity: timer.activity })
    setNow(Date.now())
  }

  return (
    <section className="card timer-card" aria-labelledby="timer-title">
      <div className="card-pad">
        <div className="card-head">
          <div>
            <p className="micro">Bonus · movement timer</p>
            <h2 id="timer-title">Press start, move</h2>
          </div>
          <span className={`timer-live ${timer.running ? 'on' : ''}`} aria-hidden="true">
            <span className="timer-live-dot" />
            {timer.running ? 'live' : 'ready'}
          </span>
        </div>

        <div className="timer-display" aria-label={`Timer at ${formatElapsed(elapsed)}`}>
          {formatElapsed(elapsed)}
        </div>

        <div className="timer-chips" role="group" aria-label="Timer activity">
          {ACTIVITIES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`timer-chip ${timer.activity === item.id ? 'on' : ''}`}
              style={{ '--ac': item.color } as React.CSSProperties}
              onClick={() => setTimer((current) => ({ ...current, activity: item.id }))}
              aria-pressed={timer.activity === item.id}
              title={item.label}
            >
              <Icon name={item.icon} size={15} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="timer-actions">
          <button type="button" className="btn btn-primary" onClick={toggle}>
            <Icon name={timer.running ? 'pause' : 'play'} size={16} filled={!timer.running} />
            {timer.running ? 'Pause' : elapsed > 0 ? 'Resume' : 'Start'}
          </button>
          <button
            type="button"
            className="btn btn-sage"
            onClick={finish}
            disabled={elapsed < 1000}
          >
            <Icon name="flag" size={16} /> Finish &amp; log
          </button>
          <button
            type="button"
            className="icon-btn timer-reset"
            onClick={reset}
            aria-label="Reset timer"
            disabled={elapsed === 0 && !timer.running}
          >
            <Icon name="reset" size={16} />
          </button>
        </div>
        <p className="timer-hint">
          <Icon name="sparkle" size={13} />
          {timer.running
            ? 'Timer is running — even a lap around the corridor counts.'
            : elapsed > 0
              ? 'Paused. Finish when you are done and we will pre-fill the log form.'
              : 'Finish a session and we’ll pre-fill the log form — you decide whether to stamp it.'}
        </p>
      </div>
    </section>
  )
}
