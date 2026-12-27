import { CalendarOff, RefreshCw, WifiOff } from 'lucide-react'

export default function Notice({ title, retry, children }: {
  title: string; retry?: () => void; children?: React.ReactNode
}) {
  return <div className="notice" role="status">
    {retry ? <WifiOff /> : <CalendarOff />}
    <strong>{title}</strong>
    {retry && <button className="btn" onClick={retry}><RefreshCw />Повторить</button>}
    {children}
  </div>
}
