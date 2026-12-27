export interface Lesson {
  title: string
  lecturer: string
  type: string
  classroom: string
  time: { start: string; end: string }
  subgroup: string
  group?: string
}

export interface Schedule {
  lessons: Lesson[]
  available_dates?: string[]
}
