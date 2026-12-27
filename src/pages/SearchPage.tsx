import { useState } from 'react'
import { Search } from 'lucide-react'
import type { Group } from '../types/group'
import GroupSelector from '../components/group/GroupSelector'
import Dialog from '../components/common/Dialog'
import ProfessorPage from './ProfessorPage'

export default function SearchPage({ professor, close, groups, current, home, select }: {
  professor: boolean; close: () => void; groups: string[]; current: string
  home: Group | null; select: (name: string) => void
}) {
  const [query, setQuery] = useState('')
  const prompt = professor ? 'Фамилия преподавателя' : 'Номер группы'
  return <Dialog title={professor ? 'Преподаватели' : 'Выбрать группу'} close={close}>
    <label className="search-field">
      <Search />
      <input type="search" aria-label={prompt} placeholder={professor ? prompt : 'Например, ИДБ-23-10'}
        value={query} onChange={event => setQuery(event.target.value)} />
    </label>
    <div className="results" key={query} aria-live="polite">
      {professor
        ? <ProfessorPage query={query} current={current} select={select} />
        : <GroupSelector groups={groups} current={current} query={query} home={home} select={select} />}
    </div>
  </Dialog>
}
