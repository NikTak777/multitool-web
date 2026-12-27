import { get } from './client'
import type { Subgroup } from '../types/group'
import type { Schedule } from '../types/schedule'

export function getSchedule(name: string, subgroup: Subgroup, professor: boolean, date: string,
                            includeDates: boolean, signal: AbortSignal) {
  const [year, month, day] = date.split('-')
  const query = new URLSearchParams({ year, month, day })
  if (!professor) query.set('subgroup', subgroup)
  if (includeDates) query.set('include_dates', 'true')
  const path = professor ? 'schedule/professor/' : 'schedule/'
  return get<Schedule>(path + encodeURIComponent(name) + '?' + query, signal)
}
