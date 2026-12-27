import { Bookmark, Check, Users } from 'lucide-react'
import { labels, type Group, type Subgroup } from '../../types/group'

export function SubgroupSelector({ value, select }: {
  value: Subgroup; select: (subgroup: Subgroup) => void
}) {
  return <div className="segments" role="group" aria-label="Подгруппа">
    {(Object.keys(labels) as Subgroup[]).map(id =>
      <button key={id} aria-pressed={value === id} onClick={() => select(id)}>{labels[id]}</button>)}
  </div>
}

export default function GroupSelector({ groups, query, current, home, select }: {
  groups: string[]; query: string; current: string; home: Group | null; select: (name: string) => void
}) {
  const clean = (text: string) => text.toUpperCase().replace(/[-\s]/g, '')
  const matches = groups.filter(name => clean(name).includes(clean(query)))
  if (!matches.length) return <p className="no-match">Группа не найдена</p>
  return <>{matches.sort((a, b) => Number(b === home?.name) - Number(a === home?.name)).map(name =>
    <button className="result" onClick={() => select(name)} key={name}>
      {name === home?.name ? <Bookmark fill="currentColor" /> : <Users />}
      {name}
      {name === home?.name && <small>Домашняя</small>}
      {name === current && <Check className="tick" />}
    </button>)}</>
}
