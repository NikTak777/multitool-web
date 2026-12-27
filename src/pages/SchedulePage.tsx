import { Bookmark, BookmarkCheck, ChevronDown, GraduationCap } from 'lucide-react'
import { SubgroupSelector } from '../components/group/GroupSelector'
import WeekNavigation from '../components/schedule/WeekNavigation'
import LessonList from '../components/schedule/LessonList'
import Calendar from '../components/schedule/Calendar'
import { useSchedule } from '../hooks/useSchedule'
import type { Group, Subgroup } from '../types/group'

interface ScheduleProps {
  group: Group
  home: Group | null
  professor: string | null
  today: string
  date: string | null
  setDate: (date: string) => void
  saveHome: (group: Group | null) => void
  changeSubgroup: (value: Subgroup) => void
  openProfessor: (name: string) => void
  search: () => void
  calendarOpen: boolean
  toggleCalendar: (open: boolean) => void
}

export default function SchedulePage({
  group, home, professor, today, date, setDate, saveHome, changeSubgroup,
  openProfessor, search, calendarOpen, toggleCalendar,
}: ScheduleProps) {
  const { day, dates, lessons, error, reload } = useSchedule(
    professor ?? group.name, professor ? 'Common' : group.subgroup, !!professor, date, today, setDate)
  const calendar = { day, dates, today, select: setDate }
  const saved = home?.name === group.name && home.subgroup === group.subgroup
  const hint = saved ? 'Убрать из домашних' : 'Сделать домашней группой'

  return <>
    <section className="hero">
      <div className="hero-art" aria-hidden="true" />
      {professor && <div className="profile-label"><GraduationCap />Преподаватель</div>}
      <div className="identity">
        <h1>
          <button className="group-name" onClick={search} aria-label={professor ? 'Выбрать преподавателя' : 'Выбрать группу'}>
            {professor ? professor + '.' : group.name}<ChevronDown />
          </button>
        </h1>
        {!professor &&
          <button className="pin icon-btn" title={hint} aria-label={hint} aria-pressed={saved}
            onClick={() => saveHome(saved ? null : group)}>
            {saved ? <BookmarkCheck /> : <Bookmark />}
          </button>}
      </div>
      {!professor && <SubgroupSelector value={group.subgroup} select={changeSubgroup} />}
    </section>
    <WeekNavigation {...calendar} open={() => toggleCalendar(true)} />
    <LessonList day={day} dates={dates} lessons={lessons} error={error}
      reload={reload} select={setDate} openProfessor={openProfessor} />
    {calendarOpen && <Calendar {...calendar} close={() => toggleCalendar(false)} />}
  </>
}
