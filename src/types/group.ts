export type Subgroup = 'Common' | 'A' | 'B'
export interface Group {
  name: string
  subgroup: Subgroup
}

export const labels = { Common: 'Вся группа', A: 'Подгруппа А', B: 'Подгруппа Б' }
export function parseSubgroup(input: string | null): Subgroup {
  const value = input?.toUpperCase()
  if (value === 'A' || value === 'А') return 'A'
  if (value === 'B' || value === 'Б') return 'B'
  return 'Common'
}
