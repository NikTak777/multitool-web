import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { dayLabel, monthLabel, monthStart, shift, week, weekdays } from '../../utils/date'
import Dialog from '../common/Dialog'

export interface Dates {
  day: string
  dates: string[]
  today: string
  select: (day: string) => void
}

export default function Calendar({ day, dates, today, select, close }: Dates & { close: () => void }) {
  const [month, setMonth] = useState(() => monthStart(day))
  const first = week(month)[0]
  const last = week(shift(monthStart(month, 1), -1))[6]
  const cells = Array.from({ length: 42 }, (_, i) => shift(first, i)).filter(date => date <= last)
  const pick = (date: string) => { select(date); close() }
  return <Dialog title="Выбрать дату" close={close}>
    <div className="calendar-controls">
      <button className="icon-btn" aria-label="Предыдущий месяц" onClick={() => setMonth(monthStart(month, -1))}><ChevronLeft /></button>
      <strong aria-live="polite">{monthLabel(month)}</strong>
      <button className="icon-btn" aria-label="Следующий месяц" onClick={() => setMonth(monthStart(month, 1))}><ChevronRight /></button>
    </div>
    <div className="calendar-grid">
      {weekdays.map(label => <span key={label}>{label}</span>)}
      {cells.map(date =>
        <button key={date} aria-label={dayLabel(date)} aria-pressed={day === date}
          aria-current={date === today ? 'date' : undefined}
          className={date.slice(0, 7) === month.slice(0, 7) ? '' : 'outside'}
          onClick={() => pick(date)}>
          {Number(date.slice(-2))}
          {dates.includes(date) && <i className="marker" />}
        </button>)}
    </div>
    <button className="btn wide" onClick={() => pick(today)}>Сегодня</button>
  </Dialog>
}
