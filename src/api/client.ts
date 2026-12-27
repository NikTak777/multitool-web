export class ApiError extends Error {
  constructor(public status: number) {
    super(status === 404 ? 'Расписание не найдено' : 'Не удалось загрузить данные')
  }
}

export async function get<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch('/api/v1/' + path, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
  })
  if (!response.ok) throw new ApiError(response.status)
  return response.json()
}
