import { ACTIVITY_IDS, type ActivityId, type Energy, type NewEntry } from '../types'
import { isDateKey, todayKey } from './dates'

export interface EntryDraft {
  date: string
  activity: string
  minutes: string
  energy: number
  note: string
}

export type DraftField = 'date' | 'activity' | 'minutes' | 'energy' | 'note'
export type DraftErrors = Partial<Record<DraftField, string>>

const MAX_MINUTES_PER_DAY = 1440
const MAX_NOTE = 120

export function validateDraft(
  draft: EntryDraft,
): { errors: DraftErrors; data?: NewEntry } {
  const errors: DraftErrors = {}
  const today = todayKey()

  if (!draft.date.trim()) {
    errors.date = 'Pick a date for this move.'
  } else if (!isDateKey(draft.date)) {
    errors.date = 'That date does not exist. Try again.'
  } else if (draft.date > today) {
    errors.date = 'That date hasn’t happened yet — pick today or earlier.'
  } else if (draft.date < '2000-01-01') {
    errors.date = 'That looks like a typo. Pick a date after 2000.'
  }

  if (!draft.activity) {
    errors.activity = 'Choose the activity you did.'
  } else if (!ACTIVITY_IDS.includes(draft.activity as ActivityId)) {
    errors.activity = 'That activity is not on the menu.'
  }

  const minutesRaw = draft.minutes.trim()
  const minutes = Number(minutesRaw)
  if (!minutesRaw) {
    errors.minutes = 'Add how many minutes you moved.'
  } else if (!Number.isFinite(minutes) || !Number.isInteger(minutes)) {
    errors.minutes = 'Use a whole number of minutes.'
  } else if (minutes <= 0) {
    errors.minutes = 'Minutes must be more than zero.'
  } else if (minutes > MAX_MINUTES_PER_DAY) {
    errors.minutes = 'Sweat math: a day only has 1,440 minutes.'
  }

  const energy = Number(draft.energy)
  if (!Number.isInteger(energy) || energy < 1 || energy > 5) {
    errors.energy = 'Rate your energy from 1 to 5.'
  }

  const note = draft.note.trim()
  if (note.length > MAX_NOTE) {
    errors.note = `Keep notes under ${MAX_NOTE} characters.`
  }

  if (Object.keys(errors).length > 0) return { errors }

  return {
    errors,
    data: {
      date: draft.date,
      activity: draft.activity as ActivityId,
      minutes,
      energy: energy as Energy,
      ...(note ? { note } : {}),
    },
  }
}
