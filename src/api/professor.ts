import { ApiError, get } from './client'

export async function getProfessors(query: string, signal: AbortSignal) {
  try {
    const result = await get<{ data: string[] }>('professor/?last_name=' + encodeURIComponent(query), signal)
    // The search endpoint appends a period to the actual filename.
    return result.data.map(name => name.replace(/\.$/, ''))
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return []
    throw error
  }
}
