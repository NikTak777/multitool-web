import type { Lesson } from '../../types/schedule'
import LessonCard from './LessonCard'
import Notice from '../common/Notice'
import { dayLabel, formatDate, lessonCount } from '../../utils/date'

export default function LessonList({ day, dates, lessons, error, reload, select, openProfessor }: {
  day: string; dates: string[]; lessons?: Lesson[]; error?: boolean
  reload: () => void; select: (date: string) => void; openProfessor: (name: string) => void
}) {
  const last = dates.at(-1)
  const next = dates.find(date => date > day)
  const nearest = next ?? last
  return <section aria-live="polite">
    <div className="day-title">
      <h2>{dayLabel(day)}</h2>
      {!!lessons?.length && <span>{lessonCount(lessons.length)}</span>}
    </div>
    {error ? <Notice title="Не удалось загрузить расписание" retry={reload} />
      : !lessons ? <div className="loader" role="status">Загружаем расписание…</div>
      : !lessons.length ? <Notice title="На этот день занятий нет">
        {nearest && <button className="btn" onClick={() => select(nearest)}>
          {next ? 'Следующие пары' : 'Последние пары'} · {formatDate(nearest, { day: 'numeric', month: 'long', year: 'numeric' })}
        </button>}
      </Notice>
      : <div className="lessons">
        {lessons.map((lesson, i) => <LessonCard key={i} lesson={lesson} openProfessor={openProfessor} />)}
      </div>}
  </section>
}
