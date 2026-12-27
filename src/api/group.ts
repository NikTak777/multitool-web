import { get } from './client'

export async function getGroups(signal: AbortSignal) {
  const result = await get<{ data: string[] }>('group/', signal)
  return result.data
}
