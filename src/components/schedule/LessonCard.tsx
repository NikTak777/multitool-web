import { MapPin, UserRound, UsersRound } from 'lucide-react'
import type { Lesson } from '../../types/schedule'
import { labels } from '../../types/group'

const types: Record<string, string> = { Lecture: 'Лекция', Laboratory: 'Лабораторная', Seminar: 'Семинар' }

export default function LessonCard({ lesson, openProfessor }: {
  lesson: Lesson; openProfessor: (name: string) => void
}) {
  const { title, time, type, group, subgroup, lecturer, classroom } = lesson

  return <article className="lesson" data-kind={type}>
    <div className="times">
      <strong>{time.start.padStart(5, '0')}</strong>
      <span>{time.end.padStart(5, '0')}</span>
    </div>
    <div className="lesson-body">
      <h3>{title}</h3>
      <div className="details">
        {group ? <span><UsersRound />{group}</span>
          : lecturer && <button onClick={() => openProfessor(lecturer)}>
            <UserRound />{lecturer.replace(/\.?$/, '.')}
          </button>}
        {classroom && <span><MapPin />Ауд. {classroom}</span>}
      </div>
    </div>
    <div className="badges">
      <span className="kind">{types[type] ?? type}</span>
      {(subgroup === 'A' || subgroup === 'B') && <span className="sub">{labels[subgroup]}</span>}
    </div>
  </article>
}
