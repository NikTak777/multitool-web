import { useCallback, useEffect, useState } from 'react'
import { CalendarDays, GraduationCap, Moon, Settings, Sun } from 'lucide-react'
import SchedulePage from './pages/SchedulePage'
import SettingsPage from './pages/SettingsPage'
import SearchPage from './pages/SearchPage'
import Notice from './components/common/Notice'
import { getGroups } from './api/group'
import { useTelegram } from './hooks/useTelegram'
import { getHome, getTheme, save, type Theme } from './utils/storage'
import { parseSubgroup, type Group, type Subgroup } from './types/group'
import { todayMoscow, validDate } from './utils/date'

type Panel = 'groups' | 'professors' | 'calendar' | 'settings'
const params = new URLSearchParams(location.search)
const initialDate = params.get('date')
const initialHome = getHome()

export default function App() {
  const [groups, setGroups] = useState<string[]>()
  const [group, setGroup] = useState<Group | null>(null)
  const [home, setHome] = useState(initialHome)
  const [professor, setProfessor] = useState<string | null>(null)
  const [date, setDate] = useState(validDate(initialDate) ? initialDate : null)
  const [today, setToday] = useState(todayMoscow)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [theme, setTheme] = useState(getTheme)
  const [message, setMessage] = useState('')
  const [revision, retry] = useState(0)
  const close = useCallback(() => setPanel(null), [])
  const showGroup = useCallback(() => setProfessor(null), [])
  const currentTheme = useTelegram(theme, panel ? close : professor ? showGroup : undefined)

  useEffect(() => {
    const timer = setInterval(() => setToday(todayMoscow()), 30000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 3000)
    return () => clearTimeout(timer)
  }, [message])

  useEffect(() => {
    const controller = new AbortController()
    setGroups(undefined)
    getGroups(controller.signal).then(names => {
      if (controller.signal.aborted) return
      setGroups(names)
      const name = params.get('group')?.trim().toUpperCase()
      if (name && names.includes(name)) {
        setGroup({ name, subgroup: parseSubgroup(params.get('subgroup')) })
      } else {
        if (name) setMessage('Группа из ссылки не найдена. Выбери другую группу.')
        if (initialHome && names.includes(initialHome.name)) setGroup(initialHome)
        else if (names.length) setGroup({
          name: names.includes('ИДБ-23-10') ? 'ИДБ-23-10' : names[0], subgroup: 'Common',
        })
      }
    }).catch(() => { if (!controller.signal.aborted) setGroups([]) })
    return () => controller.abort()
  }, [revision])

  function changeTheme(value: Theme) {
    setTheme(value)
    save('theme', value)
  }
  function saveHome(value: Group | null) {
    setHome(value)
    const saved = save('home', value && JSON.stringify(value))
    setMessage(saved ? value ? 'Домашняя группа сохранена' : 'Домашняя группа удалена' : 'Настройки доступны только до закрытия страницы')
  }
  function changeSubgroup(subgroup: Subgroup) {
    if (!group || group.subgroup === subgroup) return
    const next = { ...group, subgroup }
    setGroup(next)
    if (home?.name === group.name) saveHome(next)
  }
  function selectGroup(name: string) {
    const value = home?.name === name ? home : { name, subgroup: 'Common' as const }
    setGroup(value)
    if (!home) saveHome(value)
    showGroup()
    close()
  }
  function selectProfessor(name: string) {
    setProfessor(name)
    close()
  }

  return <>
    <header>
      <div className="wrap header-inner">
        <div className="brand"><img alt="" src="/mark.svg" />MultiTool<span>СТАНКИН</span></div>
        <nav aria-label="Разделы">
          <button aria-pressed={!professor} onClick={() => professor ? showGroup() : group && setPanel('groups')}>
            <CalendarDays />Расписание
          </button>
          <button aria-pressed={!!professor} disabled={!group} onClick={() => setPanel('professors')}>
            <GraduationCap />Преподаватели
          </button>
        </nav>
        <div className="actions">
          <button className="icon-btn" aria-label={currentTheme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
            onClick={() => changeTheme(currentTheme === 'light' ? 'dark' : 'light')}>
            {currentTheme === 'light' ? <Moon /> : <Sun />}
          </button>
          <button className="icon-btn" aria-label="Настройки" onClick={() => setPanel('settings')}><Settings /></button>
        </div>
      </div>
    </header>
    <main className="wrap">
      {group ? <SchedulePage group={group} home={home} professor={professor} today={today} date={date}
        setDate={setDate} saveHome={saveHome} changeSubgroup={changeSubgroup} openProfessor={selectProfessor}
        calendarOpen={panel === 'calendar'} toggleCalendar={open => setPanel(open ? 'calendar' : null)}
        search={() => setPanel(professor ? 'professors' : 'groups')} />
        : groups ? <Notice title="Не удалось загрузить группы" retry={() => retry(n => n + 1)}>
          Проверь подключение к API расписания.
        </Notice> : <div role="status" className="loader">Загружаем группы…</div>}
    </main>
    {(panel === 'groups' || panel === 'professors') && groups && group &&
      <SearchPage close={close} groups={groups} professor={panel === 'professors'} home={home}
        current={panel === 'professors' ? professor ?? '' : group.name}
        select={panel === 'professors' ? selectProfessor : selectGroup} />}
    {panel === 'settings' &&
      <SettingsPage close={close} home={home} group={group} theme={theme} changeTheme={changeTheme}
        saveHome={value => { saveHome(value); close() }} openHome={() => home && selectGroup(home.name)} />}
    {message && <div className="toast" role="status">{message}</div>}
  </>
}
