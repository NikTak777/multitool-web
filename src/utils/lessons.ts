import type { Lesson } from '../types/schedule.ts'

export function mergeLessons(lessons: Lesson[]) {
  const rows = new Map<string, Lesson>()
  for (const lesson of lessons) {
    const { time, title, type, classroom, subgroup, lecturer, group } = lesson
    const key = JSON.stringify([time.start, time.end, title, type, classroom, subgroup, lecturer])
    const found = rows.get(key)
    if (!found) rows.set(key, { ...lesson })
    else if (group && !found.group?.split(', ').includes(group)) {
      found.group = [found.group, group].filter(Boolean).join(', ')
    }
  }
  return Array.from(rows.values())
}
