import { useState } from 'react'
import { GOAL_PRESETS, MAX_GOAL, MIN_GOAL } from '../data'
import { Icon } from './Icon'
import { Modal } from './Modal'

interface GoalModalProps {
  open: boolean
  goal: number
  onClose: () => void
  onSave: (goal: number) => void
}

export function GoalModal({ open, goal, onClose, onSave }: GoalModalProps) {
  const [value, setValue] = useState(String(goal))
  const [error, setError] = useState('')

  const handleSave = () => {
    const parsed = Number(value)
    if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
      setError('Use a whole number of minutes.')
      return
    }
    if (parsed < MIN_GOAL) {
      setError(`Give yourself at least ${MIN_GOAL} minutes a week.`)
      return
    }
    if (parsed > MAX_GOAL) {
      setError(`Keep it under ${MAX_GOAL.toLocaleString()} minutes — this is a school week, not a Tour de France.`)
      return
    }
    onSave(parsed)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Set your weekly goal">
      <p className="modal-lead">
        A good weekly goal is reachable, not heroic. 300 minutes a week is about 45 minutes a day —
        walking to school counts.
      </p>

      <div className="goal-presets" role="group" aria-label="Goal presets">
        {GOAL_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            className={`goal-preset ${value === String(preset) ? 'on' : ''}`}
            onClick={() => {
              setValue(String(preset))
              setError('')
            }}
          >
            {preset}
            <span>min</span>
          </button>
        ))}
      </div>

      <div className="field">
        <label htmlFor="goal-input">Custom weekly goal (active minutes)</label>
        <div className="goal-input-row">
          <input
            id="goal-input"
            className="input"
            type="number"
            inputMode="numeric"
            min={MIN_GOAL}
            max={MAX_GOAL}
            step={5}
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              setError('')
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                handleSave()
              }
            }}
            aria-invalid={error ? 'true' : undefined}
          />
          <span className="goal-unit">min / week</span>
        </div>
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="modal-actions">
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="btn btn-primary" onClick={handleSave}>
          <Icon name="check" size={16} /> Save goal
        </button>
      </div>
    </Modal>
  )
}
