// Civil dates never go through the device's timezone, including on DST boundaries.
export const iso = (date: Date) => date.toISOString().slice(0, 10)
export const asDate = (key: string) => new Date(key + 'T00:00:00Z')
export const validDate = (key: string | null): key is string => !!key &&
  /^\d{4}-\d{2}-\d{2}$/.test(key) && Number.isFinite(+asDate(key)) &&
  iso(asDate(key)) === key && key >= '1000-01-01' && key <= '9998-12-31'

export function todayMoscow() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' }).format(new Date())
}

export function shift(key: string, days: number) {
  const date = asDate(key)
  date.setUTCDate(date.getUTCDate() + days)
  return iso(date)
}

export function monthStart(key: string, offset = 0) {
  const date = asDate(key)
  date.setUTCMonth(date.getUTCMonth() + offset, 1)
  return iso(date)
}

export function week(key: string) {
  const from = (asDate(key).getUTCDay() + 6) % 7
  return Array.from({ length: 7 }, (_, index) => shift(key, index - from))
}

export const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

export function formatDate(key: string, options: Intl.DateTimeFormatOptions) {
  const label = asDate(key).toLocaleDateString('ru-RU', { timeZone: 'UTC', ...options })
  return label[0].toUpperCase() + label.slice(1).replace(/ г\.$/, '')
}

export const monthLabel = (key: string) => formatDate(key, { month: 'long', year: 'numeric' })
export const dayLabel = (key: string) => formatDate(key, { weekday: 'long', day: 'numeric', month: 'long' })

export function openingDay(today: string, dates: string[]) {
  // For an archived timetable show the start of its last teaching week.
  const last = dates.at(-1)
  if (!last) return today
  if (today < dates[0]) return dates[0]
  if (today > last) return week(last).find(day => dates.includes(day))!
  return today
}

export function lessonCount(count: number) {
  const n = count % 10
  const word = count % 100 >= 11 && count % 100 <= 14 ? 'пар'
    : n === 1 ? 'пара' : n >= 2 && n <= 4 ? 'пары' : 'пар'
  return count + ' ' + word
}
