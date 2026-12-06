import { useCallback, useEffect, useMemo, useState } from 'react'
import type { AppState, Entry, NewEntry } from './types'
import { ACTIVITIES, ACTIVITY_MAP } from './data'
import { Header, Ticker } from './components/Header'
import { ProgressCard } from './components/ProgressCard'
import { ActivityChart } from './components/ActivityChart'
import { AlertsPanel } from './components/AlertsPanel'
import { EntryForm } from './components/EntryForm'
import { History } from './components/History'
import { TimerCard } from './components/TimerCard'
import { BadgesCard } from './components/BadgesCard'
import { CoachCard } from './components/CoachCard'
import { Footer } from './components/Footer'
import { GoalModal } from './components/GoalModal'
import { EditModal } from './components/EditModal'
import { ConfirmDialog } from './components/ConfirmDialog'
import { Toast, type ToastData } from './components/Toast'
import { Confetti } from './components/Confetti'
import { Icon } from './components/Icon'
import {
  emptyState,
  loadState,
  makeDemoEntries,
  saveState,
  uid,
} from './lib/storage'
import { getDaysSinceLast, getStreak, getWeekStats } from './lib/stats'
import { getAlerts } from './lib/alerts'
import { getBadges } from './lib/badges'
import { getCoachTips } from './lib/coach'
import { formatShort, todayKey } from './lib/dates'

interface ConfirmConfig {
  title: string
  message: string
  confirmLabel: string
  danger?: boolean
  action: () => void
}

function useToday(): string {
  const [today, setToday] = useState(todayKey)
  useEffect(() => {
    const check = () => setToday(todayKey())
    const interval = window.setInterval(check, 45_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return today
}

export default function App() {
  const [state, setState] = useState<AppState>(loadState)
  const [goalOpen, setGoalOpen] = useState(false)
  const [editing, setEditing] = useState<Entry | null>(null)
  const [confirmConfig, setConfirmConfig] = useState<ConfirmConfig | null>(null)
  const [toast, setToast] = useState<ToastData | null>(null)
  const [confettiTrigger, setConfettiTrigger] = useState(0)
  const [prefill, setPrefill] = useState<{
    activity: (typeof ACTIVITIES)[number]['id']
    minutes: number
    nonce: number
  } | null>(null)
  const today = useToday()

  useEffect(() => {
    saveState(state)
  }, [state])

  const stats = useMemo(() => getWeekStats(state.entries, today), [state.entries, today])
  const streak = useMemo(() => getStreak(state.entries, today), [state.entries, today])
  const alerts = useMemo(
    () => getAlerts(state.entries, stats, state.weeklyGoal, today),
    [state.entries, stats, state.weeklyGoal, today],
  )
  const badges = useMemo(() => {
    const allTimeMinutes = state.entries.reduce((sum, entry) => sum + entry.minutes, 0)
    const activityKinds = new Set(state.entries.map((entry) => entry.activity)).size
    return getBadges({
      entries: state.entries,
      streak,
      allTimeMinutes,
      weekTotal: stats.total,
      goal: state.weeklyGoal,
      activityKinds,
    })
  }, [state.entries, streak, stats.total, state.weeklyGoal])
  const tips = useMemo(
    () => getCoachTips(state.entries, stats, state.weeklyGoal, today),
    [state.entries, stats, state.weeklyGoal, today],
  )

  const showToast = useCallback((message: string, action?: ToastData['action']) => {
    setToast({ id: Date.now(), message, action })
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])

  const celebrateIfGoalHit = useCallback(
    (nextEntries: Entry[]) => {
      const goal = state.weeklyGoal
      if (goal <= 0) return false
      const before = stats.total
      const after = getWeekStats(nextEntries, today).total
      if (before < goal && after >= goal) {
        setConfettiTrigger((count) => count + 1)
        showToast('Weekly goal smashed — go take a victory lap (hydrate first).')
        return true
      }
      return false
    },
    [state.weeklyGoal, stats.total, today, showToast],
  )

  const addEntry = (data: NewEntry) => {
    const entry: Entry = { ...data, id: uid(), createdAt: Date.now() }
    const nextEntries = [...state.entries, entry]
    const nextTotal = getWeekStats(nextEntries, today).total
    setState((current) => ({ ...current, entries: [...current.entries, entry] }))
    setPrefill(null)
    if (!celebrateIfGoalHit(nextEntries)) {
      const label = ACTIVITY_MAP[entry.activity].label
      showToast(
        `Stamped: ${entry.minutes} min of ${label}. Your week now holds ${nextTotal} minutes.`,
      )
    }
  }

  const saveEdit = (entry: Entry, data: NewEntry) => {
    const updated: Entry = { ...entry, ...data }
    const nextEntries = state.entries.map((item) => (item.id === entry.id ? updated : item))
    setState((current) => ({
      ...current,
      entries: current.entries.map((item) => (item.id === entry.id ? updated : item)),
    }))
    if (!celebrateIfGoalHit(nextEntries)) {
      showToast('Entry updated — totals, chart and notes refreshed.')
    }
  }

  const requestDelete = (entry: Entry) => {
    const meta = ACTIVITY_MAP[entry.activity]
    setConfirmConfig({
      title: 'Tear this page out?',
      message: `${meta.label} · ${entry.minutes} min on ${formatShort(entry.date)} will be removed. Totals, chart and alerts update instantly.`,
      confirmLabel: 'Tear it out',
      danger: true,
      action: () => {
        setState((current) => ({
          ...current,
          entries: current.entries.filter((item) => item.id !== entry.id),
        }))
        showToast('Entry torn out of the logbook.', {
          label: 'Undo',
          run: () =>
            setState((current) => ({
              ...current,
              entries: [...current.entries, entry],
            })),
        })
      },
    })
  }

  const saveGoal = (goal: number) => {
    setState((current) => ({ ...current, weeklyGoal: goal }))
    showToast(
      goal >= stats.total
        ? `Weekly goal set to ${goal} minutes. The bar is yours to fill.`
        : `Weekly goal set to ${goal} minutes — you are already ${stats.total - goal} past it. Show off.`,
    )
  }

  const requestDemo = () => {
    const demo = makeDemoEntries(today)
    const load = () => {
      setState((current) => ({ ...current, entries: [...current.entries, ...demo] }))
      showToast('Demo week loaded — 8 fictional entries you can edit or delete.')
    }
    if (state.entries.length === 0) {
      load()
      return
    }
    setConfirmConfig({
      title: 'Add a demo week?',
      message:
        'This adds 8 fictional entries from the last 10 days. Your own entries stay exactly as they are. Sample data only, no real people.',
      confirmLabel: 'Add demo week',
      action: load,
    })
  }

  const exportBackup = () => {
    const payload = {
      app: 'FitStreak',
      exportedAt: new Date().toISOString(),
      weeklyGoal: state.weeklyGoal,
      entries: state.entries,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `fitstreak-backup-${today}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    showToast('Backup downloaded — a paper trail for your paper trail.')
  }

  const requestReset = () => {
    setConfirmConfig({
      title: 'Start from a clean page?',
      message:
        'Every entry and your weekly goal will be erased from this browser. This cannot be undone, so export a backup first if you are unsure.',
      confirmLabel: 'Erase everything',
      danger: true,
      action: () => {
        setState(emptyState())
        showToast('Clean slate. The page is yours again.')
      },
    })
  }

  const handleTimerFinish = (activity: (typeof ACTIVITIES)[number]['id'], minutes: number) => {
    setPrefill({ activity, minutes, nonce: Date.now() })
    showToast(
      `Timer stopped at ~${minutes} min of ${ACTIVITY_MAP[activity].label} — check the form and stamp it in.`,
    )
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document
      .getElementById('log')
      ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })
  }

  const daysSince = getDaysSinceLast(state.entries, today)

  return (
    <div className="app" id="top">
      <a className="skip-link" href="#dashboard">
        Skip to dashboard
      </a>
      <Header goal={state.weeklyGoal} onGoalClick={() => setGoalOpen(true)} />
      <Ticker />

      <main className="page">
        <section className="hero-copy" aria-label="Introduction">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              FitStreak · a student movement journal
            </p>
            <h1>
              Move a little.{' '}
              <span className="h1-accent">
                <em>Every day.</em>
              </span>
            </h1>
            <p className="hero-sub">
              Log the walks, cycles and sweaty bits. We turn them into stamps, streaks and a weekly
              active-minutes goal you can actually hit.
            </p>
          </div>
          <p className="hero-hand" aria-hidden="true">
            ten minutes counts
            <span className="hand-arrow">↘</span>
          </p>
        </section>

        <div className="hero-grid">
          <ProgressCard
            stats={stats}
            goal={state.weeklyGoal}
            today={today}
            streakEntries={state.entries}
            onGoalClick={() => setGoalOpen(true)}
          />

          <section className="card log-card" id="log" aria-labelledby="log-title">
            <div className="card-pad">
              <div className="card-head">
                <div>
                  <p className="micro">New entry · 20 seconds</p>
                  <h2 id="log-title">Log a move</h2>
                </div>
                <span className="log-doodle" aria-hidden="true">
                  <Icon name="stamp" size={22} />
                </span>
              </div>
              <EntryForm
                key={prefill ? `prefill-${prefill.nonce}` : 'fresh'}
                initial={
                  prefill
                    ? {
                        activity: prefill.activity,
                        minutes: String(prefill.minutes),
                        date: today,
                      }
                    : undefined
                }
                submitLabel={prefill ? 'Stamp timer result' : 'Stamp it in'}
                onSubmit={addEntry}
              />
            </div>
          </section>
        </div>

        <div className="mid-grid">
          <ActivityChart entries={state.entries} stats={stats} />
          <AlertsPanel alerts={alerts} />
        </div>

        <History
          entries={state.entries}
          today={today}
          onEdit={(entry) => setEditing(entry)}
          onDelete={requestDelete}
        />

        <section className="extras" id="extras" aria-labelledby="extras-title">
          <div className="extras-head">
            <div>
              <p className="micro">Bonus bits</p>
              <h2 id="extras-title">Make movement a game</h2>
            </div>
            <p className="extras-sub">
              Three optional extras, all offline — a movement timer, milestone stickers and a
              pocket coach that reads only your own log.
              {daysSince !== null && daysSince >= 3
                ? ' Start with the timer today.'
                : ''}
            </p>
          </div>
          <div className="extras-grid">
            <TimerCard onFinish={handleTimerFinish} />
            <CoachCard tips={tips} />
            <BadgesCard badges={badges} />
          </div>
        </section>

        <p className="page-note">
          <Icon name="check" size={13} /> “This week” always means the last 7 days, including
          today — the same rolling window used for totals, chart, active days and alerts.
        </p>
      </main>

      <Footer
        onLoadDemo={requestDemo}
        onExport={exportBackup}
        onReset={requestReset}
        hasEntries={state.entries.length > 0}
      />

      {goalOpen && (
        <GoalModal
          open
          goal={state.weeklyGoal}
          onClose={() => setGoalOpen(false)}
          onSave={saveGoal}
        />
      )}

      {editing && (
        <EditModal entry={editing} onClose={() => setEditing(null)} onSave={saveEdit} />
      )}

      <ConfirmDialog
        open={confirmConfig !== null}
        title={confirmConfig?.title ?? ''}
        message={confirmConfig?.message ?? ''}
        confirmLabel={confirmConfig?.confirmLabel ?? 'Confirm'}
        danger={confirmConfig?.danger}
        onConfirm={() => confirmConfig?.action()}
        onClose={() => setConfirmConfig(null)}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
      <Confetti trigger={confettiTrigger} />
    </div>
  )
}
