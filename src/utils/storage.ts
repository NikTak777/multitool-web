import { parseSubgroup, type Group } from '../types/group.ts'

export type Theme = 'auto' | 'light' | 'dark'

function read(key: string) {
  try { return localStorage.getItem('multitool.' + key) } catch { return null }
}

export function save(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem('multitool.' + key)
    else localStorage.setItem('multitool.' + key, value)
    return true
  } catch { return false }
}

export function getHome(): Group | null {
  try {
    const data = JSON.parse(read('home') ?? 'null')
    if (typeof data?.name === 'string') return { name: data.name, subgroup: parseSubgroup(data.subgroup) }
  } catch { /* Ignore legacy preferences. */ }
  return null
}

export function getTheme(): Theme {
  const value = read('theme')
  return value === 'dark' || value === 'light' ? value : 'auto'
}
