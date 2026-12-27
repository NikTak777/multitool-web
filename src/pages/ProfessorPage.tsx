import { useEffect, useState } from 'react'
import { Check, GraduationCap } from 'lucide-react'
import { getProfessors } from '../api/professor'
import Notice from '../components/common/Notice'

export default function ProfessorPage({ query, current, select }: {
  query: string; current: string; select: (name: string) => void
}) {
  const [names, setNames] = useState<string[]>()
  const [error, setError] = useState(false)
  const [revision, retry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    setNames(undefined)
    setError(false)
    const timer = setTimeout(() => {
      getProfessors(query.trim(), controller.signal)
        .then(data => { if (!controller.signal.aborted) setNames(data) })
        .catch(() => { if (!controller.signal.aborted) setError(true) })
    }, 180)
    return () => { clearTimeout(timer); controller.abort() }
  }, [query, revision])

  if (error) return <Notice title="Не удалось загрузить список" retry={() => retry(n => n + 1)} />
  if (!names) return <p className="no-match">Поиск…</p>
  if (!names.length) return <p className="no-match">Преподаватель не найден</p>
  return <>{names.map(name =>
    <button className="result" onClick={() => select(name)} key={name}>
      <GraduationCap />{name}.
      {name === current && <Check className="tick" />}
    </button>)}</>
}
