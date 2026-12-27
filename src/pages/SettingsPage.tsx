import { Bookmark, Monitor, Moon, Sun } from 'lucide-react'
import Dialog from '../components/common/Dialog'
import type { Theme } from '../utils/storage'
import { labels, type Group } from '../types/group'

export default function SettingsPage({ home, group, theme, changeTheme, saveHome, close, openHome }: {
  home: Group | null; group: Group | null; theme: Theme; changeTheme: (theme: Theme) => void
  saveHome: (group: Group | null) => void; close: () => void; openHome: () => void
}) {
  const choices = [
    { id: 'auto', title: 'Авто', Icon: Monitor },
    { id: 'light', title: 'Светлая', Icon: Sun },
    { id: 'dark', title: 'Тёмная', Icon: Moon },
  ] as const
  const saved = home && group?.name === home.name && group.subgroup === home.subgroup
  return <Dialog title="Настройки" close={close}>
    <h3>Тема оформления</h3>
    <div className="segments" role="group" aria-label="Тема оформления">
      {choices.map(({ id, title, Icon }) =>
        <button key={id} aria-pressed={theme === id} onClick={() => changeTheme(id)}><Icon />{title}</button>)}
    </div>
    <h3>Домашняя группа</h3>
    {home
      ? <button className="result" onClick={openHome}><Bookmark />{home.name} · {labels[home.subgroup]}</button>
      : <p>Сохрани группу и подгруппу, чтобы открывать их при следующем запуске.</p>}
    {group && <button className="btn wide" onClick={() => saveHome(saved ? null : group)}>
      {saved ? 'Убрать из домашних' : 'Сохранить ' + group.name + ' · ' + labels[group.subgroup]}
    </button>}
  </Dialog>
}
