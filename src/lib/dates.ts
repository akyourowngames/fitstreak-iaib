const DAY_MS = 86_400_000
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAYS_LONG = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const pad = (n: number) => String(n).padStart(2, '0')

export function toKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function todayKey(): string {
  return toKey(new Date())
}

export function parseKey(key: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null
  const [year, month, day] = key.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null
  }
  return date
}

export function isDateKey(key: string): boolean {
  return parseKey(key) !== null
}

export function keyPlusDays(key: string, days: number): string {
  const date = parseKey(key)
  if (!date) return key
  date.setDate(date.getDate() + days)
  return toKey(date)
}

export function diffDays(fromKey: string, toDateKey: string): number {
  const from = parseKey(fromKey)
  const to = parseKey(toDateKey)
  if (!from || !to) return Number.NaN
  const a = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())
  const b = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate())
  return Math.round((b - a) / DAY_MS)
}

export function lastNDays(n: number, endKey = todayKey()): string[] {
  return Array.from({ length: n }, (_, i) => keyPlusDays(endKey, i - (n - 1)))
}

export function formatShort(key: string): string {
  const date = parseKey(key)
  if (!date) return key
  return `${WEEKDAYS[date.getDay()]} ${date.getDate()} ${MONTHS[date.getMonth()]}`
}

export function formatLong(key: string): string {
  const date = parseKey(key)
  if (!date) return key
  return `${WEEKDAYS_LONG[date.getDay()]}, ${date.getDate()} ${MONTHS_LONG[date.getMonth()]} ${date.getFullYear()}`
}

export function weekdayShort(key: string): string {
  const date = parseKey(key)
  return date ? WEEKDAYS[date.getDay()] : ''
}

export function weekdayLong(key: string): string {
  const date = parseKey(key)
  return date ? WEEKDAYS_LONG[date.getDay()] : ''
}

export function dayNumber(key: string): string {
  const date = parseKey(key)
  return date ? String(date.getDate()) : ''
}

export function relativeDay(key: string, today = todayKey()): string {
  if (key === today) return 'Today'
  if (key === keyPlusDays(today, -1)) return 'Yesterday'
  return formatShort(key)
}

export function formatTime(timestamp: number): string {
  const date = new Date(timestamp)
  let hours = date.getHours()
  const minutes = pad(date.getMinutes())
  const suffix = hours >= 12 ? 'pm' : 'am'
  hours = hours % 12 || 12
  return `${hours}:${minutes} ${suffix}`
}
