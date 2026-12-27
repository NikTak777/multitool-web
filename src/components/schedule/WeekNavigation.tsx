import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { dayLabel, monthLabel, shift, week, weekdays } from '../../utils/date'
import type { Dates } from './Calendar'

export default function WeekNavigation({ day, dates, today, select, open }: Dates & { open: () => void }) {
  return <section aria-label="Выбор дня">
    <div className="week-controls">
      <button className="month" onClick={open} aria-label={'Открыть календарь, ' + monthLabel(day)}>
        <CalendarDays />{monthLabel(day)}<ChevronDown />
      </button>
      <div className="week-buttons">
        <button className="btn" onClick={() => select(today)}>Сегодня</button>
        <button className="btn arrow" aria-label="Предыдущая неделя" onClick={() => select(shift(day, -7))}><ChevronLeft /></button>
        <button className="btn arrow" aria-label="Следующая неделя" onClick={() => select(shift(day, 7))}><ChevronRight /></button>
      </div>
    </div>
    <div className="week">
      {week(day).map((date, index) =>
        <button key={date} aria-label={dayLabel(date)} aria-pressed={date === day}
          aria-current={date === today ? 'date' : undefined}
          onClick={() => select(date)}>
          <span>{weekdays[index]}</span>
          <strong>{Number(date.slice(-2))}</strong>
          {dates.includes(date) && <i className="marker" />}
        </button>)}
    </div>
  </section>
}
