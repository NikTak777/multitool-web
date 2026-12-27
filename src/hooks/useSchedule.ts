import { useEffect, useRef, useState } from 'react'
import { getSchedule } from '../api/schedule'
import type { Lesson } from '../types/schedule'
import type { Subgroup } from '../types/group'
import { openingDay } from '../utils/date'
import { mergeLessons } from '../utils/lessons'

interface Result {
  key: string
  lessons?: Lesson[]
  error?: boolean
}

export function useSchedule(name: string, subgroup: Subgroup, professor: boolean,
                            date: string | null, today: string, setDate: (day: string) => void) {
  const subject = JSON.stringify([name, subgroup, professor])
  const day = date ?? today
  const key = subject + day
  const [result, setResult] = useState<Result>()
  const [revision, retry] = useState(0)
  const calendar = useRef<{ subject: string; dates: string[] } | null>(null)

  useEffect(() => {
    if (!name) return
    const controller = new AbortController()
    const { signal } = controller
    const includeDates = calendar.current?.subject !== subject
    getSchedule(name, subgroup, professor, day, includeDates, signal).then(data => {
      if (signal.aborted) return
      if (includeDates) calendar.current = { subject, dates: data.available_dates ?? [] }
      if (!date) {
        const first = openingDay(day, calendar.current?.dates ?? [])
        if (first !== day) {
          setDate(first)
          return
        }
      }
      setResult({ key, lessons: mergeLessons(data.lessons) })
    }).catch(() => {
      if (!signal.aborted) setResult({ key, error: true })
    })
    return () => controller.abort()
  }, [name, subgroup, professor, day, date, subject, key, revision, setDate])

  return {
    day,
    dates: calendar.current?.subject === subject ? calendar.current.dates : [],
    lessons: result?.key === key ? result.lessons : undefined,
    error: result?.key === key && result.error,
    reload() {
      calendar.current = null
      setResult(undefined)
      retry(n => n + 1)
    },
  }
}
