import { useId, useRef, useState } from 'react'
import type { ActivityId, Energy, NewEntry } from '../types'
import { ACTIVITIES, ACTIVITY_MAP, ENERGY_LEVELS } from '../data'
import { todayKey } from '../lib/dates'
import { validateDraft, type DraftErrors } from '../lib/validation'
import { Icon } from './Icon'

interface EntryFormProps {
  initial?: {
    date?: string
    activity?: ActivityId | ''
    minutes?: string
    energy?: Energy
    note?: string
  }
  submitLabel: string
  onSubmit: (entry: NewEntry) => void
  compact?: boolean
}

export function EntryForm({ initial, submitLabel, onSubmit, compact = false }: EntryFormProps) {
  const idPrefix = useId()
  const [date, setDate] = useState(initial?.date ?? todayKey())
  const [activity, setActivity] = useState<ActivityId | ''>(initial?.activity ?? '')
  const [minutes, setMinutes] = useState(initial?.minutes ?? '')
  const [energy, setEnergy] = useState<number>(initial?.energy ?? 3)
  const [note, setNote] = useState(initial?.note ?? '')
  const [errors, setErrors] = useState<DraftErrors>({})
  const [shaking, setShaking] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const today = todayKey()

  const clearError = (field: keyof DraftErrors) => {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const adjustMinutes = (delta: number) => {
    const current = Number.parseInt(minutes, 10)
    const base = Number.isFinite(current) ? current : 0
    const next = Math.max(0, base + delta)
    setMinutes(next === 0 ? '' : String(next))
    clearError('minutes')
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const { errors: found, data } = validateDraft({
      date,
      activity,
      minutes,
      energy,
      note,
    })
    if (!data) {
      setErrors(found)
      setShaking(true)
      window.setTimeout(() => setShaking(false), 400)
      const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
      firstInvalid?.focus()
      return
    }
    onSubmit(data)
    if (!compact) {
      setDate(todayKey())
      setActivity('')
      setMinutes('')
      setEnergy(3)
      setNote('')
      setErrors({})
    }
  }

  return (
    <form
      ref={formRef}
      className={`entry-form ${shaking ? 'shake' : ''} ${compact ? 'is-compact' : ''}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-row">
        <div className="field">
          <label htmlFor={`${idPrefix}-date`}>
            Date <span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-date`}
            className="input"
            type="date"
            value={date}
            min="2000-01-01"
            max={today}
            onChange={(e) => {
              setDate(e.target.value)
              clearError('date')
            }}
            aria-invalid={errors.date ? 'true' : undefined}
            aria-describedby={errors.date ? `${idPrefix}-date-error` : undefined}
          />
          {errors.date && (
            <p className="field-error" id={`${idPrefix}-date-error`} role="alert">
              {errors.date}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor={`${idPrefix}-minutes`}>
            Minutes <span className="req" aria-hidden="true">*</span>
          </label>
          <div className="stepper">
            <button
              type="button"
              className="step-btn"
              aria-label="Decrease minutes by 5"
              onClick={() => adjustMinutes(-5)}
            >
              <Icon name="minus" size={15} />
            </button>
            <input
              id={`${idPrefix}-minutes`}
              className="input step-input"
              type="number"
              inputMode="numeric"
              min={1}
              max={1440}
              step={1}
              placeholder="30"
              value={minutes}
              onChange={(e) => {
                setMinutes(e.target.value)
                clearError('minutes')
              }}
              aria-invalid={errors.minutes ? 'true' : undefined}
              aria-describedby={errors.minutes ? `${idPrefix}-minutes-error` : undefined}
            />
            <span className="step-unit" aria-hidden="true">min</span>
            <button
              type="button"
              className="step-btn"
              aria-label="Increase minutes by 5"
              onClick={() => adjustMinutes(5)}
            >
              <Icon name="plus" size={15} />
            </button>
          </div>
          <div className="quick-row" aria-label="Quick minute amounts">
            {[10, 20, 30, 45].map((value) => (
              <button
                key={value}
                type="button"
                className={`quick-chip ${minutes === String(value) ? 'on' : ''}`}
                onClick={() => {
                  setMinutes(String(value))
                  clearError('minutes')
                }}
              >
                {value}
              </button>
            ))}
            <span className="quick-label">quick set</span>
          </div>
          {errors.minutes && (
            <p className="field-error" id={`${idPrefix}-minutes-error`} role="alert">
              {errors.minutes}
            </p>
          )}
        </div>
      </div>

      <fieldset className="field fieldset">
        <legend>
          Activity <span className="req" aria-hidden="true">*</span>
        </legend>
        <div className="activity-grid">
          {ACTIVITIES.map((item) => (
            <label
              key={item.id}
              className={`activity-chip ${activity === item.id ? 'on' : ''}`}
              style={{ '--ac': item.color } as React.CSSProperties}
            >
              <input
                type="radio"
                name={`${idPrefix}-activity`}
                value={item.id}
                checked={activity === item.id}
                onChange={() => {
                  setActivity(item.id)
                  clearError('activity')
                }}
                className="sr-only"
                aria-invalid={errors.activity ? 'true' : undefined}
                aria-describedby={errors.activity ? `${idPrefix}-activity-error` : undefined}
              />
              <span className="activity-icon">
                <Icon name={item.icon} size={19} />
              </span>
              <span className="activity-name">{item.label}</span>
              {activity === item.id && (
                <span className="chip-check" aria-hidden="true">
                  <Icon name="check" size={10} />
                </span>
              )}
            </label>
          ))}
        </div>
        {errors.activity && (
          <p className="field-error" id={`${idPrefix}-activity-error`} role="alert">
            {errors.activity}
          </p>
        )}
      </fieldset>

      <fieldset className="field fieldset">
        <legend>
          Energy after
          <span className="legend-hint">how did it feel?</span>
        </legend>
        <div className="energy-scale" role="radiogroup" aria-label="Energy after activity">
          {ENERGY_LEVELS.map((level) => (
            <button
              key={level.value}
              type="button"
              role="radio"
              aria-checked={energy === level.value}
              aria-label={`${level.value} — ${level.label}`}
              className={`energy-btn ${energy >= level.value ? 'lit' : ''} ${
                energy === level.value ? 'selected' : ''
              }`}
              onClick={() => {
                setEnergy(level.value)
                clearError('energy')
              }}
            >
              <Icon name="bolt" size={18} filled={energy >= level.value} />
              <span>{level.value}</span>
            </button>
          ))}
        </div>
        <p className="energy-hint">
          <Icon name="sparkle" size={13} />
          {ENERGY_LEVELS.find((level) => level.value === energy)?.label ?? 'Pick a level'}
        </p>
        {errors.energy && (
          <p className="field-error" role="alert">
            {errors.energy}
          </p>
        )}
      </fieldset>

      <div className="field">
        <label htmlFor={`${idPrefix}-note`}>
          Note <span className="optional">(optional)</span>
        </label>
        <input
          id={`${idPrefix}-note`}
          className="input"
          type="text"
          placeholder="Evening walk with a friend…"
          maxLength={120}
          value={note}
          onChange={(e) => {
            setNote(e.target.value)
            clearError('note')
          }}
          aria-invalid={errors.note ? 'true' : undefined}
        />
        {errors.note && (
          <p className="field-error" role="alert">
            {errors.note}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn-primary stamp-btn">
        <Icon name="stamp" size={19} />
        {submitLabel}
      </button>
      <p className="form-foot">
        <Icon name="lock" size={12} />
        Saved in this browser only — no account, no server.
        {activity && minutes && (
          <span className="form-preview">
            {ACTIVITY_MAP[activity].label} · {minutes} min
          </span>
        )}
      </p>
    </form>
  )
}
